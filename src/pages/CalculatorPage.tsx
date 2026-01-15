import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, Package, Plane, Ship, Truck, Train, DollarSign, Clock, MapPin, ArrowRight, Info, Send } from 'lucide-react';
import { formatNumber, formatCurrency } from '../utils/formatNumber';
import { useLanguage } from '../context/LanguageContext';
import { transferCalculatorApi, TransferCalculatorResponse, CountryCalculation, TransferRequest } from '../utils/api';

interface ExchangeRates {
  [key: string]: {
    Value: number;
    Nominal: number;
  };
}

export const CalculatorPage: React.FC = () => {
  const location = useLocation();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'logistics' | 'transfer'>('logistics');
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>({});
  const [ratesLoading, setRatesLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Sync active tab with URL hash (#logistics or #transfer)
  useEffect(() => {
    if (location.hash === '#transfer') {
      setActiveTab('transfer');
    } else if (location.hash === '#logistics') {
      setActiveTab('logistics');
    }
  }, [location.hash]);

  const initialData = location.state as {
    weight?: string;
    length?: string;
    width?: string;
    height?: string;
  } | null;

  const [logisticsForm, setLogisticsForm] = useState({
    weight: initialData?.weight || '',
    length: initialData?.length || '',
    width: initialData?.width || '',
    height: initialData?.height || '',
    origin: '',
    destination: '',
    cargoType: '',
    transportType: ''
  });

  const [transferForm, setTransferForm] = useState({
    amount: '',
    fromCurrency: 'RUB',
    toCurrency: 'USD',
    country: '',
    purpose: '',
    email: ''
  });

  const [transferCalculation, setTransferCalculation] = useState<TransferCalculatorResponse | null>(null);
  const [calculationLoading, setCalculationLoading] = useState(false);
  const [calculationError, setCalculationError] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('');

  // Список назначений платежа
  const paymentPurposes = [
    'Оплата импортных товаров и сырья',
    'Оплата международных услуг',
    'Личные сбережения и инвестиции',
    'Корпоративные и финансовые переводы',
    'Образовательные платежи',
    'Туристические расходы',
    'ИТ и цифровые услуги',
    'Расчеты по ценным бумагам',
    'Государственные и институциональные переводы',
    'Благотворительные и гуманитарные переводы',
    'Платежи за использование интеллектуальной собственности',
  ];

  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        const response = await fetch('https://www.cbr-xml-daily.ru/daily_json.js');
        const data = await response.json();
        setExchangeRates(data.Valute);
        setRatesLoading(false);
      } catch (error) {
        console.error('Error fetching exchange rates:', error);
        setRatesLoading(false);
      }
    };

    fetchExchangeRates();
  }, []);

  // Функция для расчета перевода через API
  const calculateTransfer = useCallback(async () => {
    const amount = parseFloat(transferForm.amount);
    if (!amount || amount <= 0) {
      setTransferCalculation(null);
      return;
    }

    // Для расчета достаточно только суммы и валют
    if (!transferForm.fromCurrency || !transferForm.toCurrency) {
      setTransferCalculation(null);
      return;
    }

    setCalculationLoading(true);
    setCalculationError('');

    try {
      // Используем значения по умолчанию для необязательных полей
      const paymentPurpose = transferForm.purpose || 'Оплата международных услуг';

      const response = await transferCalculatorApi.calculate({
        amount: amount,
        from_currency: transferForm.fromCurrency,
        to_currency: transferForm.toCurrency,
        from_country: 'Россия',
        to_country: 'США', // Используем страну по умолчанию для получения списка всех стран
        payment_purpose: paymentPurpose,
        email: transferForm.email || 'user@example.com',
      });

      setTransferCalculation(response);
      // Сбрасываем выбранную страну при новом расчете
      setSelectedCountry('');
    } catch (error) {
      console.error('Error calculating transfer:', error);
      setCalculationError(error instanceof Error ? error.message : t('calculator.transfer.error'));
      setTransferCalculation(null);
    } finally {
      setCalculationLoading(false);
    }
  }, [
    transferForm.amount,
    transferForm.fromCurrency,
    transferForm.toCurrency,
  ]);

  // Вызываем расчет при изменении полей формы
  useEffect(() => {
    if (activeTab === 'transfer') {
      const timeoutId = setTimeout(() => {
        calculateTransfer();
      }, 500); // Debounce 500ms

      return () => clearTimeout(timeoutId);
    }
  }, [activeTab, calculateTransfer]);

  // 

  const cargoTypes = [
    'Общие грузы', 'Электроника', 'Одежда и текстиль', 'Продукты питания',
    'Медицинское оборудование', 'Автозапчасти', 'Строительные материалы', 'Химические товары'
  ];

  const calculateVolume = () => {
    const { length, width, height } = logisticsForm;
    if (length && width && height) {
      return (parseFloat(length) * parseFloat(width) * parseFloat(height) / 1000000).toFixed(3);
    }
    return '0.000';
  };

  const calculateVolumeWeight = () => {
    const volume = parseFloat(calculateVolume());
    return (volume * 167).toFixed(1); // Объемный вес для авиа
  };

  const estimateLogisticsCost = () => {
    const volumeWeight = parseFloat(calculateVolumeWeight());
    const actualWeight = parseFloat(logisticsForm.weight) || 0;
    const chargeableWeight = Math.max(volumeWeight, actualWeight);
    
    let rate = 5.2; // USD per kg for air
    if (logisticsForm.transportType === 'sea') rate = 0.8;
    if (logisticsForm.transportType === 'rail') rate = 2.1;
    if (logisticsForm.transportType === 'truck') rate = 1.9;
    
    return Math.round(chargeableWeight * rate);
  };

  const getUSDEquivalent = () => {
    const amount = parseFloat(transferForm.amount) || 0;
    const { fromCurrency } = transferForm;

    if (fromCurrency === 'USD') return amount;

    if (fromCurrency === 'RUB') {
      const usdRate = exchangeRates['USD'];
      if (usdRate) {
        return amount / (usdRate.Value / usdRate.Nominal);
      }
    }

    const sourceRate = exchangeRates[fromCurrency];
    const usdRate = exchangeRates['USD'];
    if (sourceRate && usdRate) {
      const toRub = sourceRate.Value / sourceRate.Nominal;
      const rubToUsd = usdRate.Nominal / usdRate.Value;
      return amount * toRub * rubToUsd;
    }

    return amount;
  };

  const getCommissionRate = () => {
    const usdEquivalent = getUSDEquivalent();

    if (usdEquivalent < 30000) return 0.022;
    if (usdEquivalent < 100000) return 0.019;
    return 0.017;
  };

  const calculateTransferFee = () => {
    const amount = parseFloat(transferForm.amount) || 0;
    const commissionRate = getCommissionRate();
    const fee = amount * commissionRate;
    return Math.round(fee);
  };

  const getExchangeRate = () => {
    const { fromCurrency, toCurrency } = transferForm;

    if (fromCurrency === toCurrency) return 1;

    if (fromCurrency === 'RUB') {
      const targetRate = exchangeRates[toCurrency];
      if (targetRate) {
        return targetRate.Nominal / targetRate.Value;
      }
    }

    if (toCurrency === 'RUB') {
      const sourceRate = exchangeRates[fromCurrency];
      if (sourceRate) {
        return sourceRate.Value / sourceRate.Nominal;
      }
    }

    const sourceRate = exchangeRates[fromCurrency];
    const targetRate = exchangeRates[toCurrency];
    if (sourceRate && targetRate) {
      const fromToRub = sourceRate.Value / sourceRate.Nominal;
      const rubToTarget = targetRate.Nominal / targetRate.Value;
      return fromToRub * rubToTarget;
    }

    return 1;
  };

  const handleSubmitRequest = async () => {
    const amount = parseFloat(transferForm.amount);
    if (!transferForm.email || !amount || amount <= 0) {
      setSubmitError(t('calculator.transfer.validation'));
      return;
    }

    if (!selectedCountry) {
      setSubmitError(t('calculator.transfer.validation.country'));
      return;
    }

    if (!transferForm.purpose) {
      setSubmitError(t('calculator.transfer.validation.purpose'));
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      // Отправляем запрос на перевод
      const requestData: TransferRequest = {
        amount: amount,
        from_currency: transferForm.fromCurrency,
        to_currency: transferForm.toCurrency,
        from_country: 'Россия',
        to_country: selectedCountry,
        payment_purpose: transferForm.purpose,
        email: transferForm.email,
      };

      const response = await transferCalculatorApi.submitRequest(requestData);

      setSubmitSuccess(true);
      
      // Очищаем форму после успешной отправки
      setTransferForm({
        amount: '',
        fromCurrency: 'RUB',
        toCurrency: 'USD',
        country: '',
        purpose: '',
        email: ''
      });
      setSelectedCountry('');
      setTransferCalculation(null);

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting request:', error);
      setSubmitError(error instanceof Error ? error.message : t('calculator.transfer.error'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-20 bg-light min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calculator className="text-accent mx-auto mb-6" size={64} />
          <h1 className="text-4xl md:text-6xl font-raleway font-bold text-white mb-6 animate-fade-in">
            {t('calculator.title')}
          </h1>
          <p className="text-xl text-white/90 font-roboto max-w-3xl mx-auto animate-slide-up">
            {t('calculator.subtitle')}
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-xl p-2 shadow-lg">
              <button
                onClick={() => setActiveTab('logistics')}
                className={`px-8 py-4 rounded-lg font-roboto font-medium transition-all duration-300 ${
                  activeTab === 'logistics'
                    ? 'bg-accent text-white shadow-lg'
                    : 'text-primary hover:text-accent'
                }`}
              >
                <Package className="inline mr-2" size={20} />
                {t('calculator.tab.logistics')}
              </button>
              <button
                onClick={() => setActiveTab('transfer')}
                className={`px-8 py-4 rounded-lg font-roboto font-medium transition-all duration-300 ${
                  activeTab === 'transfer'
                    ? 'bg-accent text-white shadow-lg'
                    : 'text-primary hover:text-accent'
                }`}
              >
                <DollarSign className="inline mr-2" size={20} />
                {t('calculator.tab.transfer')}
              </button>
            </div>
          </div>

          {/* Logistics Calculator */}
          {activeTab === 'logistics' && (
            <div className="bg-white rounded-2xl p-8 shadow-xl animate-fade-in">
              <h2 className="text-3xl font-raleway font-bold text-primary mb-8 text-center">
                {t('calculator.logistics.title')}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('calculator.logistics.weight')}
                    </label>
                    <input
                      type="number"
                      value={logisticsForm.weight}
                      onChange={(e) => setLogisticsForm(prev => ({ ...prev, weight: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder={t('calculator.logistics.weightPlaceholder')}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        {t('calculator.logistics.length')}
                      </label>
                      <input
                        type="number"
                        value={logisticsForm.length}
                        onChange={(e) => setLogisticsForm(prev => ({ ...prev, length: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                        placeholder="L"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        {t('calculator.logistics.width')}
                      </label>
                      <input
                        type="number"
                        value={logisticsForm.width}
                        onChange={(e) => setLogisticsForm(prev => ({ ...prev, width: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                        placeholder="W"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        {t('calculator.logistics.height')}
                      </label>
                      <input
                        type="number"
                        value={logisticsForm.height}
                        onChange={(e) => setLogisticsForm(prev => ({ ...prev, height: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                        placeholder="H"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        {t('calculator.logistics.from')}
                      </label>
                      <input
                        type="text"
                        value={logisticsForm.origin}
                        onChange={(e) => setLogisticsForm(prev => ({ ...prev, origin: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                        placeholder={t('calculator.logistics.fromPlaceholder')}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        {t('calculator.logistics.to')}
                      </label>
                      <input
                        type="text"
                        value={logisticsForm.destination}
                        onChange={(e) => setLogisticsForm(prev => ({ ...prev, destination: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                        placeholder={t('calculator.logistics.toPlaceholder')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('calculator.logistics.cargoType')}
                    </label>
                    <select
                      value={logisticsForm.cargoType}
                      onChange={(e) => setLogisticsForm(prev => ({ ...prev, cargoType: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                    >
                      <option value="">{t('calculator.logistics.cargoTypeSelect')}</option>
                      {cargoTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('calculator.logistics.deliveryMethod')}
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { value: 'air', label: t('calculator.transport.air'), icon: <Plane size={20} /> },
                        { value: 'sea', label: t('calculator.transport.sea'), icon: <Ship size={20} /> },
                        { value: 'truck', label: t('calculator.transport.truck'), icon: <Truck size={20} /> },
                        { value: 'rail', label: t('calculator.transport.rail'), icon: <Train size={20} /> }
                      ].map(transport => (
                        <button
                          key={transport.value}
                          onClick={() => setLogisticsForm(prev => ({ ...prev, transportType: transport.value }))}
                          className={`p-4 rounded-lg border-2 transition-all duration-300 flex items-center justify-center space-x-2 ${
                            logisticsForm.transportType === transport.value
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-gray-300 hover:border-accent/50 text-primary'
                          }`}
                        >
                          {transport.icon}
                          <span className="font-roboto font-medium">{transport.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="bg-primary/5 rounded-xl p-6 space-y-4">
                  <h3 className="text-2xl font-raleway font-bold text-primary mb-4">
                    {t('calculator.logistics.preliminary')}
                  </h3>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">{t('calculator.logistics.volume')}</span>
                      <span className="font-raleway font-bold text-primary number-display">{calculateVolume()} м³</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">{t('calculator.logistics.volumeWeight')}</span>
                      <span className="font-raleway font-bold text-primary number-display">{formatNumber(calculateVolumeWeight())} кг</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">{t('calculator.logistics.chargeableWeight')}</span>
                      <span className="font-raleway font-bold text-primary number-display">
                        {formatNumber(Math.max(parseFloat(calculateVolumeWeight()), parseFloat(logisticsForm.weight) || 0).toFixed(1))} кг
                      </span>
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center">
                      <span className="font-roboto text-primary font-medium">{t('calculator.logistics.estimatedCost')}</span>
                      <span className="font-raleway font-bold text-accent text-2xl number-display">{formatCurrency(estimateLogisticsCost())}</span>
                    </div>
                  </div>

                  <div className="bg-accent/10 rounded-lg p-4 mt-6">
                    <div className="flex items-start space-x-2">
                      <Info className="text-accent mt-1" size={16} />
                      <p className="text-primary/80 font-roboto text-sm">
                        {t('calculator.logistics.note')}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/contacts"
                    className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-lg font-roboto font-medium transition-colors duration-300 flex items-center justify-center space-x-2 mt-6"
                  >
                    <span>{t('calculator.logistics.contactManager')}</span>
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Transfer Calculator */}
          {activeTab === 'transfer' && (
            <div className="bg-white rounded-2xl p-8 shadow-xl animate-fade-in">
              <h2 className="text-3xl font-raleway font-bold text-primary mb-8 text-center">
                {t('calculator.transfer.title')}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('calculator.transfer.amount')}
                    </label>
                    <input
                      type="number"
                      value={transferForm.amount}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, amount: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder={t('calculator.transfer.amountPlaceholder')}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        {t('calculator.transfer.from')}
                      </label>
                      <select
                        value={transferForm.fromCurrency}
                        onChange={(e) => setTransferForm(prev => ({ ...prev, fromCurrency: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      >
                        <option value="RUB">{t('calculator.transfer.currency.rub')}</option>
                        <option value="USD">{t('calculator.transfer.currency.usd')}</option>
                        <option value="EUR">{t('calculator.transfer.currency.eur')}</option>
                        <option value="CNY">{t('calculator.transfer.currency.cny')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        {t('calculator.transfer.to')}
                      </label>
                      <select
                        value={transferForm.toCurrency}
                        onChange={(e) => setTransferForm(prev => ({ ...prev, toCurrency: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      >
                        <option value="USD">{t('calculator.transfer.currency.usd')}</option>
                        <option value="EUR">{t('calculator.transfer.currency.eur')}</option>
                        <option value="RUB">{t('calculator.transfer.currency.rub')}</option>
                        <option value="CNY">{t('calculator.transfer.currency.cny')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('calculator.transfer.purpose')}
                    </label>
                    <select
                      value={transferForm.purpose}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, purpose: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                    >
                      <option value="">{t('calculator.transfer.purposeSelect')}</option>
                      {paymentPurposes.map((purpose) => (
                        <option key={purpose} value={purpose}>
                          {purpose}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('calculator.transfer.email')}
                    </label>
                    <input
                      type="email"
                      value={transferForm.email}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder={t('calculator.transfer.emailPlaceholder')}
                    />
                  </div>
                </div>

                {/* Transfer Results */}
                <div className="bg-primary/5 rounded-xl p-6 space-y-4">
                  <h3 className="text-2xl font-raleway font-bold text-primary mb-4">
                    {t('calculator.transfer.result.title')}
                  </h3>

                  <div className="space-y-3">
                    {calculationLoading ? (
                      <div className="flex justify-center items-center py-4">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
                      </div>
                    ) : calculationError ? (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                        {calculationError}
                      </div>
                    ) : transferCalculation && transferCalculation.data.all_countries?.length > 0 ? (
                      <div className="space-y-4 max-h-[500px] overflow-y-auto">
                        {transferCalculation.data.all_countries.map((countryCalc: CountryCalculation, index: number) => {
                          // Извлекаем процент комиссии из строки "549888.25 RUB (2.0%)"
                          const commissionMatch = countryCalc.commission.match(/\(([\d.]+)%\)/);
                          const commissionPercentage = commissionMatch ? commissionMatch[1] : '0';
                          const isSelected = transferCalculation.data.selected_country === countryCalc.country;
                          
                          return (
                            <div
                              key={index}
                              onClick={() => setSelectedCountry(countryCalc.country)}
                              className={`bg-white rounded-lg p-4 border-2 transition-all cursor-pointer ${
                                selectedCountry === countryCalc.country
                                  ? 'border-accent shadow-lg'
                                  : 'border-gray-200 hover:border-accent/50'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="font-raleway font-bold text-lg text-primary">
                                  {countryCalc.country}
                                </h4>
                                {selectedCountry === countryCalc.country && (
                                  <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-roboto">
                                    {t('calculator.transfer.result.selected')}
                                  </span>
                                )}
                              </div>
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="font-roboto text-sm text-primary/70">{t('calculator.transfer.result.rate')}:</span>
                                  <span className="font-raleway font-bold text-primary text-sm number-display">
                                    {countryCalc.exchange_rate}
                                  </span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="font-roboto text-sm text-primary/70">{t('calculator.transfer.result.receive')}:</span>
                                  <span className="font-raleway font-bold text-primary text-sm number-display">
                                    {countryCalc.amount_to_receive}
                                  </span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="font-roboto text-sm text-primary/70">
                                    {t('calculator.transfer.result.fee')} ({commissionPercentage}%):
                                  </span>
                                  <span className="font-raleway font-bold text-primary text-sm number-display">
                                    {countryCalc.commission}
                                  </span>
                                </div>
                                <div className="border-t pt-2 mt-2 flex justify-between items-center">
                                  <span className="font-roboto text-sm text-primary font-medium">{t('calculator.transfer.result.total')}:</span>
                                  <span className="font-raleway font-bold text-accent text-lg number-display">
                                    {countryCalc.total_to_pay}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-primary/60 font-roboto text-sm text-center py-4">
                        {t('calculator.transfer.result.fillForm')}
                      </div>
                    )}
                  </div>

                  <div className="bg-accent rounded-lg p-4 text-white mt-6">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign size={20} />
                      <span className="font-raleway font-bold">{t('calculator.transfer.result.contract')}</span>
                    </div>
                    <p className="font-roboto text-sm">
                      {t('calculator.transfer.result.contractNote')}
                    </p>
                  </div>

                  <button
                    onClick={handleSubmitRequest}
                    disabled={submitting || !transferForm.email || !transferForm.amount || !selectedCountry || !transferForm.purpose}
                    className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-lg font-roboto font-medium transition-all duration-300 flex items-center justify-center space-x-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>{t('calculator.transfer.submitting')}</span>
                      </>
                    ) : submitSuccess ? (
                      <>
                        <span>{t('calculator.transfer.submitted')}</span>
                      </>
                    ) : (
                      <>
                        <span>{t('calculator.transfer.submit')}</span>
                        <Send size={20} />
                      </>
                    )}
                  </button>

                  {submitError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                      {submitError}
                    </div>
                  )}

                  {submitSuccess && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                      {t('calculator.transfer.success')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <Clock className="text-accent mx-auto mb-4" size={40} />
              <h3 className="text-xl font-raleway font-bold text-primary mb-2">
                {t('calculator.info.speed.title')}
              </h3>
              <p className="text-primary/70 font-roboto">
                {t('calculator.info.speed.air')}<br />
                {t('calculator.info.speed.rail')}<br />
                {t('calculator.info.speed.sea')}
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <MapPin className="text-accent mx-auto mb-4" size={40} />
              <h3 className="text-xl font-raleway font-bold text-primary mb-2">
                {t('calculator.info.countries.title')}
              </h3>
              <p className="text-primary/70 font-roboto">
                {t('calculator.info.countries.description')}
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <DollarSign className="text-accent mx-auto mb-4" size={40} />
              <h3 className="text-xl font-raleway font-bold text-primary mb-2">
                {t('calculator.info.rates.title')}
              </h3>
              <p className="text-primary/70 font-roboto">
                {t('calculator.info.rates.description')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
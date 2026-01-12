import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, Package, Plane, Ship, Truck, Train, DollarSign, Clock, MapPin, ArrowRight, Info, Send } from 'lucide-react';
import { formatNumber, formatCurrency } from '../utils/formatNumber';
import { useLanguage } from '../context/LanguageContext';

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
    senderCountry: '',
    country: '',
    purpose: '',
    customPurpose: '',
    email: ''
  });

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
    if (!transferForm.email || !transferForm.amount) {
      setSubmitError('Пожалуйста, заполните все обязательные поля');
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));

      setSubmitSuccess(true);
      setTransferForm({
        amount: '',
        fromCurrency: 'RUB',
        toCurrency: 'USD',
        senderCountry: '',
        country: '',
        purpose: '',
        customPurpose: '',
        email: ''
      });

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting request:', error);
      setSubmitError('Произошла ошибка при отправке заявки. Пожалуйста, попробуйте снова.');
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
                Расчёт логистики
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Вес груза (кг)
                    </label>
                    <input
                      type="number"
                      value={logisticsForm.weight}
                      onChange={(e) => setLogisticsForm(prev => ({ ...prev, weight: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="Введите вес в килограммах"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        Длина (см)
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
                        Ширина (см)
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
                        Высота (см)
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
                        Откуда
                      </label>
                      <input
                        type="text"
                        value={logisticsForm.origin}
                        onChange={(e) => setLogisticsForm(prev => ({ ...prev, origin: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                        placeholder="Введите страну отправления"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        Куда
                      </label>
                      <input
                        type="text"
                        value={logisticsForm.destination}
                        onChange={(e) => setLogisticsForm(prev => ({ ...prev, destination: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                        placeholder="Введите страну назначения"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Тип груза
                    </label>
                    <select
                      value={logisticsForm.cargoType}
                      onChange={(e) => setLogisticsForm(prev => ({ ...prev, cargoType: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                    >
                      <option value="">Выберите тип груза</option>
                      {cargoTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Способ доставки
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { value: 'air', label: 'Авиа', icon: <Plane size={20} /> },
                        { value: 'sea', label: 'Море', icon: <Ship size={20} /> },
                        { value: 'truck', label: 'Авто', icon: <Truck size={20} /> },
                        { value: 'rail', label: 'ЖД', icon: <Train size={20} /> }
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
                    Предварительный расчёт
                  </h3>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">Объём груза:</span>
                      <span className="font-raleway font-bold text-primary number-display">{calculateVolume()} м³</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">Объёмный вес:</span>
                      <span className="font-raleway font-bold text-primary number-display">{formatNumber(calculateVolumeWeight())} кг</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">Расчётный вес:</span>
                      <span className="font-raleway font-bold text-primary number-display">
                        {formatNumber(Math.max(parseFloat(calculateVolumeWeight()), parseFloat(logisticsForm.weight) || 0).toFixed(1))} кг
                      </span>
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center">
                      <span className="font-roboto text-primary font-medium">Примерная стоимость:</span>
                      <span className="font-raleway font-bold text-accent text-2xl number-display">{formatCurrency(estimateLogisticsCost())}</span>
                    </div>
                  </div>

                  <div className="bg-accent/10 rounded-lg p-4 mt-6">
                    <div className="flex items-start space-x-2">
                      <Info className="text-accent mt-1" size={16} />
                      <p className="text-primary/80 font-roboto text-sm">
                        Стоимость указана приблизительно. Точный расчёт зависит от многих факторов: 
                        маршрута, объёма груза, срочности, таможенных особенностей.
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/contacts"
                    className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-lg font-roboto font-medium transition-colors duration-300 flex items-center justify-center space-x-2 mt-6"
                  >
                    <span>Связаться с менеджером</span>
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
                Расчёт международного перевода
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Сумма перевода
                    </label>
                    <input
                      type="number"
                      value={transferForm.amount}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, amount: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="Введите сумму"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        Из валюты
                      </label>
                      <select
                        value={transferForm.fromCurrency}
                        onChange={(e) => setTransferForm(prev => ({ ...prev, fromCurrency: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      >
                        <option value="RUB">RUB (Рубли)</option>
                        <option value="USD">USD (Доллары)</option>
                        <option value="EUR">EUR (Евро)</option>
                        <option value="CNY">CNY (Юани)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        В валюту
                      </label>
                      <select
                        value={transferForm.toCurrency}
                        onChange={(e) => setTransferForm(prev => ({ ...prev, toCurrency: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      >
                        <option value="USD">USD (Доллары)</option>
                        <option value="EUR">EUR (Евро)</option>
                        <option value="RUB">RUB (Рубли)</option>
                        <option value="CNY">CNY (Юани)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Страна отправителя
                    </label>
                    <input
                      type="text"
                      value={transferForm.senderCountry}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, senderCountry: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="Введите страну отправителя"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Страна получателя
                    </label>
                    <input
                      type="text"
                      value={transferForm.country}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, country: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="Введите страну получателя"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Назначение платежа
                    </label>
                    <select
                      value={transferForm.purpose}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, purpose: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                    >
                      <option value="">Выберите назначение</option>
                      <option value="goods">Оплата за товары</option>
                      <option value="services">Оплата за услуги</option>
                      <option value="investment">Инвестиции</option>
                      <option value="salary">Заработная плата</option>
                      <option value="other">Другое</option>
                    </select>
                  </div>

                  {transferForm.purpose === 'other' && (
                    <div className="animate-slide-up">
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        Опишите назначение платежа
                      </label>
                      <textarea
                        value={transferForm.customPurpose || ''}
                        onChange={(e) => setTransferForm(prev => ({ ...prev, customPurpose: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors resize-none"
                        rows={3}
                        placeholder="Кратко опишите назначение платежа..."
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      Email для связи
                    </label>
                    <input
                      type="email"
                      value={transferForm.email}
                      onChange={(e) => setTransferForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="Введите ваш email"
                    />
                  </div>
                </div>

                {/* Transfer Results */}
                <div className="bg-primary/5 rounded-xl p-6 space-y-4">
                  <h3 className="text-2xl font-raleway font-bold text-primary mb-4">
                    Расчёт перевода
                  </h3>

                  <div className="space-y-3">
                    {ratesLoading ? (
                      <div className="flex justify-center items-center py-4">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
                      </div>
                    ) : (
                      <div className="flex justify-between items-center">
                        <span className="font-roboto text-primary/70">Курс обмена:</span>
                        <span className="font-raleway font-bold text-primary number-display">
                          1 {transferForm.fromCurrency} = {formatNumber(getExchangeRate().toFixed(4))} {transferForm.toCurrency}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">Сумма к получению:</span>
                      <span className="font-raleway font-bold text-primary number-display">
                        {formatNumber(((parseFloat(transferForm.amount) || 0) * getExchangeRate()).toFixed(2))} {transferForm.toCurrency}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">
                        Комиссия ({(getCommissionRate() * 100).toFixed(1)}%):
                      </span>
                      <span className="font-raleway font-bold text-primary number-display">
                        {formatNumber(calculateTransferFee().toFixed(2))} {transferForm.fromCurrency}
                      </span>
                    </div>
                    <div className="border-t pt-3 flex justify-between items-center">
                      <span className="font-roboto text-primary font-medium">Всего к оплате:</span>
                      <span className="font-raleway font-bold text-accent text-2xl number-display">
                        {formatNumber(((parseFloat(transferForm.amount) || 0) + calculateTransferFee()).toFixed(2))} {transferForm.fromCurrency}
                      </span>
                    </div>
                  </div>

                  <div className="bg-accent rounded-lg p-4 text-white mt-6">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign size={20} />
                      <span className="font-raleway font-bold">Только по контракту</span>
                    </div>
                    <p className="font-roboto text-sm">
                      Все переводы осуществляются исключительно на основании договора -
                      ваша гарантия безопасности и соответствия валютному законодательству
                    </p>
                  </div>

                  <button
                    onClick={handleSubmitRequest}
                    disabled={submitting || !transferForm.email || !transferForm.amount}
                    className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-lg font-roboto font-medium transition-all duration-300 flex items-center justify-center space-x-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Отправка...</span>
                      </>
                    ) : submitSuccess ? (
                      <>
                        <span>Заявка отправлена!</span>
                      </>
                    ) : (
                      <>
                        <span>Оставить заявку</span>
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
                      Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.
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
                Быстрые сроки
              </h3>
              <p className="text-primary/70 font-roboto">
                Авиа: 1–3 дня<br />
                ЖД: 18–25 дней<br />
                Море: 25–45 дней
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <MapPin className="text-accent mx-auto mb-4" size={40} />
              <h3 className="text-xl font-raleway font-bold text-primary mb-2">
                150+ стран
              </h3>
              <p className="text-primary/70 font-roboto">
                Глобальная сеть<br />
                партнёров и агентов<br />
                по всему миру
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <DollarSign className="text-accent mx-auto mb-4" size={40} />
              <h3 className="text-xl font-raleway font-bold text-primary mb-2">
                Лучшие тарифы
              </h3>
              <p className="text-primary/70 font-roboto">
                Прямые контракты<br />
                с перевозчиками<br />
                и банками
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
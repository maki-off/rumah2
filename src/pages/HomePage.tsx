import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Globe, Truck, Ship, Plane, Train, DollarSign, Calculator, Package, CheckCircle, Star, TrendingUp, Users, Award } from 'lucide-react';
import { formatNumber, formatCurrency } from '../utils/formatNumber';
import { useLanguage } from '../context/LanguageContext';

// Компонент анимированных валютных эмодзи
const AnimatedCurrencyIcon: React.FC = () => {
  const [currentCurrency, setCurrentCurrency] = useState(0);
  const currencies = ['$', '₽', '€']; // Доллар, Рубль, Евро
  
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCurrency((prev) => (prev + 1) % currencies.length);
    }, 2000); // Смена каждые 2 секунды
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="text-5xl font-bold text-accent transition-all duration-500 ease-in-out transform hover:scale-110">
      {currencies[currentCurrency]}
    </div>
  );
};

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [weight, setWeight] = useState('');
  const [dimensions, setDimensions] = useState({ length: '', width: '', height: '' });
  const [currencyRates, setCurrencyRates] = useState({
    USD: 83.61,
    EUR: 97.68,
    CNY: 11.68
  });

  // Загрузка актуальных курсов с ЦБ РФ
  React.useEffect(() => {
    const fetchRates = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const [year, month, day] = today.split('-');
        const formattedDate = `${day}/${month}/${year}`;
        
        const response = await fetch(`/api/cbr/scripts/XML_daily.asp?date_req=${formattedDate}`);
        const xmlText = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        
        const currencyMapping: { [key: string]: string } = {
          'R01235': 'USD',
          'R01239': 'EUR', 
          'R01375': 'CNY'
        };
        
        const newRates: { [key: string]: number } = {};
        const valuteElements = xmlDoc.querySelectorAll('Valute');
        
        valuteElements.forEach((valute) => {
          const id = valute.getAttribute('ID');
          if (id && currencyMapping[id]) {
            const nominal = parseInt(valute.querySelector('Nominal')?.textContent || '1');
            const value = parseFloat(valute.querySelector('Value')?.textContent?.replace(',', '.') || '0');
            newRates[currencyMapping[id]] = value / nominal;
          }
        });
        
        if (Object.keys(newRates).length > 0) {
          setCurrencyRates(prev => ({ ...prev, ...newRates }));
        }
      } catch (error) {
        console.log('Используются резервные курсы');
      }
    };
    
    fetchRates();
  }, []);

  const calculateVolume = () => {
    const { length, width, height } = dimensions;
    if (length && width && height) {
      return (parseFloat(length) * parseFloat(width) * parseFloat(height) / 1000000).toFixed(3);
    }
    return '0';
  };

  const estimateCost = () => {
    const volumeWeight = parseFloat(calculateVolume()) * 167;
    const actualWeight = parseFloat(weight) || 0;
    const chargeableWeight = Math.max(volumeWeight, actualWeight);
    return Math.round(chargeableWeight * 5.2);
  };

  const services = [
    {
      icon: <Package size={48} className="text-accent" />,
      title: t('services.logistics.title'),
      description: t('services.logistics.description'),
      features: [
        t('home.services.feature1'),
        t('home.services.feature2'),
        t('home.services.feature3'),
        t('home.services.feature4'),
        t('home.services.feature5'),
        t('home.services.feature6')
      ],
      link: '/services'
    },
    {
      icon: <AnimatedCurrencyIcon />,
      title: t('home.transfers.title'),
      description: t('home.transfers.description'),
      features: [
        t('home.transfers.feature1'),
        t('home.transfers.feature2'),
        t('home.transfers.feature3'),
        t('home.transfers.feature4'),
        t('home.transfers.feature5'),
        t('home.transfers.feature6')
      ],
      link: '/services/transfers'
    }
  ];

  const stats = [
    { icon: <TrendingUp size={40} className="text-accent" />, number: '300+', label: t('home.stats.deliveries') },
    { icon: <Users size={40} className="text-accent" />, number: '100+', label: t('home.stats.clients') },
    { icon: <Clock size={40} className="text-accent" />, number: '5', label: t('home.stats.years') }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary py-20">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-raleway font-bold text-white mb-6">
                {t('home.hero.title')}
                <span className="block text-accent">{t('home.hero.titleAccent')}</span>
              </h1>
              <p className="text-xl text-white/90 font-roboto mb-8 max-w-3xl mx-auto">
                {t('home.hero.subtitle')}
                <span className="text-accent font-medium">{t('home.hero.subtitleAccent')}</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacts"
                className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>{t('home.hero.consultation')}</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/calculator"
                className="border-2 border-white/30 hover:border-accent text-white hover:text-accent px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300"
              >
                {t('home.hero.calculate')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-raleway font-bold text-primary mb-4">
              {t('services.title')}
            </h2>
            <p className="text-lg text-primary/70 font-roboto max-w-3xl mx-auto mb-6">
              {t('home.services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-2xl font-raleway font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-primary/70 font-roboto mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-primary/80 font-roboto text-sm">
                      <CheckCircle size={16} className="text-accent mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={service.link}
                  className="text-accent font-roboto font-medium group-hover:text-accent-hover transition-colors flex items-center"
                >
                  {t('home.services.details')}
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

          {/* Contract Highlight */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-center">
              <Shield className="text-accent mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-raleway font-bold text-primary mb-4">
                {t('home.services.contract.title')}
              </h3>
              <p className="text-primary/70 font-roboto max-w-2xl mx-auto">
                {t('home.services.contract.description')}
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link
              to="/services"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-roboto font-medium transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2 shadow-xl"
            >
              <span>{t('home.services.allServices')}</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Company Info */}
            <div className="animate-slide-up">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-accent/10 rounded-full p-3">
                  <Globe className="text-accent" size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-raleway font-bold text-primary">
                  {t('home.about.title')}
                </h2>
              </div>
              
              <p className="text-lg text-primary/80 font-roboto mb-6 leading-relaxed">
                {t('home.about.description1')}
              </p>

              <p className="text-lg text-primary/80 font-roboto mb-8 leading-relaxed">
                {t('home.about.description2')}
              </p>

              {/* Key Values */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary/5 rounded-lg p-4">
                  <Shield className="text-accent mb-3" size={24} />
                  <h3 className="font-raleway font-bold text-primary mb-2">{t('home.about.security.title')}</h3>
                  <p className="text-primary/70 font-roboto text-sm">
                    {t('home.about.security.description')}
                  </p>
                </div>
                
                <div className="bg-primary/5 rounded-lg p-4">
                  <Clock className="text-accent mb-3" size={24} />
                  <h3 className="font-raleway font-bold text-primary mb-2">{t('home.about.speed.title')}</h3>
                  <p className="text-primary/70 font-roboto text-sm">
                    {t('home.about.speed.description')}
                  </p>
                </div>
                
                <div className="bg-primary/5 rounded-lg p-4">
                  <Globe className="text-accent mb-3" size={24} />
                  <h3 className="font-raleway font-bold text-primary mb-2">{t('home.about.global.title')}</h3>
                  <p className="text-primary/70 font-roboto text-sm">
                    {t('home.about.global.description')}
                  </p>
                </div>
                
                <div className="bg-primary/5 rounded-lg p-4">
                  <Star className="text-accent mb-3" size={24} />
                  <h3 className="font-raleway font-bold text-primary mb-2">{t('home.about.quality.title')}</h3>
                  <p className="text-primary/70 font-roboto text-sm">
                    {t('home.about.quality.description')}
                  </p>
                </div>
              </div>
            </div>

            {/* Brand Book Placeholder */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-32 h-32 border border-white/30 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-24 h-24 border border-accent/50 rounded-full"></div>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-raleway font-bold mb-4">
                    {t('home.brandbook.title')}
                  </h3>
                  <p className="font-roboto mb-6 opacity-90">
                    {t('home.brandbook.description')}
                  </p>
                  
                  {/* Placeholder Elements */}
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-lg p-4">
                      <h4 className="font-raleway font-bold mb-2">{t('home.brandbook.history.title')}</h4>
                      <p className="font-roboto text-sm opacity-80">
                        {t('home.brandbook.history.description')}
                      </p>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4">
                      <h4 className="font-raleway font-bold mb-2">{t('home.brandbook.team.title')}</h4>
                      <p className="font-roboto text-sm opacity-80">
                        {t('home.brandbook.team.description')}
                      </p>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-4">
                      <h4 className="font-raleway font-bold mb-2">{t('home.brandbook.values.title')}</h4>
                      <p className="font-roboto text-sm opacity-80">
                        {t('home.brandbook.values.description')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-accent rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 border-2 border-white rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl font-raleway font-bold text-white mb-4">
              {t('home.stats.title')}
            </h2>
            <p className="text-lg text-white/80 font-roboto">
              {t('home.stats.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 hover:bg-white/20 transition-colors">
                  {stat.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-raleway font-bold text-white mb-2 number-display">
                  {stat.number}
                </h3>
                <p className="text-white/80 font-roboto">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Preview */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-raleway font-bold text-primary mb-4">
              {t('home.calculator.title')}
            </h2>
            <p className="text-lg text-primary/70 font-roboto mb-6">
              {t('home.calculator.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Calculator Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl animate-slide-up">
              <div className="flex items-center space-x-3 mb-6">
                <Calculator className="text-accent" size={32} />
                <h3 className="text-xl font-raleway font-bold text-primary">
                  {t('home.calculator.delivery')}
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-roboto font-medium text-primary mb-2">
                    {t('home.calculator.weight')}
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                    placeholder={t('home.calculator.weightPlaceholder')}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('home.calculator.length')}
                    </label>
                    <input
                      type="number"
                      value={dimensions.length}
                      onChange={(e) => setDimensions(prev => ({ ...prev, length: e.target.value }))}
                      className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="L"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('home.calculator.width')}
                    </label>
                    <input
                      type="number"
                      value={dimensions.width}
                      onChange={(e) => setDimensions(prev => ({ ...prev, width: e.target.value }))}
                      className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="W"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-roboto font-medium text-primary mb-2">
                      {t('home.calculator.height')}
                    </label>
                    <input
                      type="number"
                      value={dimensions.height}
                      onChange={(e) => setDimensions(prev => ({ ...prev, height: e.target.value }))}
                      className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      placeholder="H"
                    />
                  </div>
                </div>

                <div className="bg-primary/5 rounded-lg p-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-roboto text-primary/70">{t('home.calculator.volume')}</span>
                    <span className="font-raleway font-bold text-primary number-display">{calculateVolume()} м³</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-roboto text-primary/70">{t('home.calculator.estimate')}</span>
                    <span className="font-raleway font-bold text-accent text-2xl number-display">{formatCurrency(estimateCost())}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    navigate('/calculator', {
                      state: {
                        weight,
                        length: dimensions.length,
                        width: dimensions.width,
                        height: dimensions.height
                      }
                    });
                  }}
                  className="w-full bg-accent hover:bg-accent-hover text-white py-3 rounded-lg font-roboto font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>{t('home.calculator.detailed')}</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center space-x-3 mb-4">
                  <Package className="text-accent" size={32} />
                  <div>
                    <h3 className="text-xl font-raleway font-bold text-primary">
                      {t('home.transport.title')}
                    </h3>
                    <p className="text-primary/70 font-roboto">
                      {t('home.transport.subtitle')}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-primary/5 rounded-lg p-3">
                    <h4 className="font-raleway font-bold text-accent mb-1">{t('home.transport.air')}</h4>
                    <p className="text-primary/70 font-roboto text-sm number-display">{t('home.transport.air.time')}</p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-3">
                    <h4 className="font-raleway font-bold text-accent mb-1">{t('home.transport.rail')}</h4>
                    <p className="text-primary/70 font-roboto text-sm number-display">{t('home.transport.rail.time')}</p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-3">
                    <h4 className="font-raleway font-bold text-accent mb-1">{t('home.transport.sea')}</h4>
                    <p className="text-primary/70 font-roboto text-sm number-display">{t('home.transport.sea.time')}</p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-3">
                    <h4 className="font-raleway font-bold text-accent mb-1">{t('home.transport.truck')}</h4>
                    <p className="text-primary/70 font-roboto text-sm number-display">{t('home.transport.truck.time')}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center space-x-3 mb-4">
                  <DollarSign className="text-accent" size={32} />
                  <div>
                    <h3 className="text-xl font-raleway font-bold text-primary">
                      {t('home.rates.title')}
                    </h3>
                    <p className="text-primary/70 font-roboto">
                      {t('home.rates.subtitle')}
                    </p>
                  </div>
                </div>
                <div className="bg-primary/5 rounded-lg p-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">USD/RUB:</span>
                      <span className="font-raleway font-bold text-primary number-display">{formatNumber(currencyRates.USD.toFixed(2))}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">EUR/RUB:</span>
                      <span className="font-raleway font-bold text-primary number-display">{formatNumber(currencyRates.EUR.toFixed(2))}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-roboto text-primary/70">CNY/RUB:</span>
                      <span className="font-raleway font-bold text-primary number-display">{formatNumber(currencyRates.CNY.toFixed(2))}</span>
                    </div>
                    <div className="text-center mt-3">
                      <p className="text-primary/60 font-roboto text-xs">
                        {t('home.rates.cbr')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-accent to-accent-hover rounded-xl p-6 text-white animate-slide-up" style={{ animationDelay: '0.6s' }}>
                <h3 className="text-xl font-raleway font-bold mb-3">
                  {t('home.consultation.title')}
                </h3>
                <p className="font-roboto mb-4 opacity-90">
                  {t('home.consultation.description')}
                </p>
                <Link
                  to="/contacts"
                  className="bg-white text-accent px-6 py-3 rounded-lg font-roboto font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2"
                >
                  <span>{t('home.consultation.button')}</span>
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl font-raleway font-bold text-white mb-6">
              {t('home.final.title')}
            </h2>
            <p className="text-xl text-white/90 font-roboto mb-8 max-w-3xl mx-auto">
              {t('home.final.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacts#consultation"
                className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>{t('home.final.offer')}</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/calculator#logistics"
                className="border-2 border-white/30 hover:border-accent text-white hover:text-accent px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300"
              >
                {t('home.final.calculate')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
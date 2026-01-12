import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Globe, DollarSign, Package, CheckCircle, Star, TrendingUp, Users } from 'lucide-react';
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
  const { t } = useLanguage();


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
    { icon: <Users size={40} className="text-accent" />, number: '200+', label: t('home.stats.clients') },
    { icon: <Clock size={40} className="text-accent" />, number: '5', label: t('home.stats.years') },
    { icon: <DollarSign size={40} className="text-accent" />, number: '$3\u00A0000\u00A0000+', label: 'Ежедневный оборот финансовых операций' }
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
          <div className="grid grid-cols-1 gap-16">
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
              
              <p
                className="text-lg text-primary/80 font-roboto mb-6 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: t('home.about.description1') }}
              />

              <p
                className="text-lg text-primary/80 font-roboto mb-8 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: t('home.about.description2') }}
              />

              {/* Key Values */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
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

      {/* Calculator Preview - Simplified Three Orange Cards */}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-accent rounded-2xl p-8 text-white shadow-xl animate-slide-up">
              <h3 className="text-xl font-raleway font-bold mb-3">Получите предварительный расчет доставки</h3>
              <p className="font-roboto opacity-90 mb-6">Быстрый черновой расчет по ключевым параметрам</p>
              <Link
                to="/calculator#logistics"
                className="bg-white text-accent hover:bg-gray-100 px-6 py-3 rounded-lg font-roboto font-medium transition-all duration-300 inline-flex items-center space-x-2"
              >
                <span>Рассчитать доставку</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-accent rounded-2xl p-8 text-white shadow-xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-xl font-raleway font-bold mb-3">Получите предварительный расчет перевода</h3>
              <p className="font-roboto opacity-90 mb-6">Черновой расчет комиссии и суммы к получению</p>
              <Link
                to="/calculator#transfer"
                className="bg-white text-accent hover:bg-gray-100 px-6 py-3 rounded-lg font-roboto font-medium transition-all duration-300 inline-flex items-center space-x-2"
              >
                <span>Рассчитать денежный перевод</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="bg-accent rounded-2xl p-8 text-white shadow-xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-xl font-raleway font-bold mb-3">{t('home.consultation.title')}</h3>
              <p className="font-roboto opacity-90 mb-6">{t('home.consultation.description')}</p>
              <Link
                to="/contacts#consultation"
                className="bg-white text-accent hover:bg-gray-100 px-6 py-3 rounded-lg font-roboto font-medium transition-all duration-300 inline-flex items-center space-x-2"
              >
                <span>{t('home.consultation.button')}</span>
                <ArrowRight size={18} />
              </Link>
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
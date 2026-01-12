import React from 'react';
import { Link } from 'react-router-dom';
import {
  Truck, Ship, Plane, Train, FileText, Shield,
  CreditCard, Globe, Calculator, CheckCircle, ArrowRight, Star
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const ServicesPage: React.FC = () => {
  const { t, language } = useLanguage();
  const logisticsServices = [
    {
      icon: <Truck size={40} className="text-accent" />,
      title: 'Автомобильные перевозки',
      description: 'По Европе, СНГ, последняя миля доставки',
      features: [
        'Европа и страны СНГ',
        'Экспресс-доставка',
        'Последняя миля в труднодоступные места',
        'Температурные режимы',
        'Негабаритные грузы'
      ]
    },
    {
      icon: <Ship size={40} className="text-accent" />,
      title: 'Морские перевозки',
      description: 'Контейнерные, сборные, негабаритные грузы',
      features: [
        'Контейнеры FCL/LCL',
        'Негабаритные и проектные грузы',
        'Консолидация сборных грузов',
        'Все основные порты мира',
        'Контроль температуры и влажности'
      ]
    },
    {
      icon: <Plane size={40} className="text-accent" />,
      title: 'Авиаперевозки',
      description: 'Срочные грузы, ценные товары',
      features: [
        'Экспресс-доставка 1-3 дня',
        'Ценные и хрупкие грузы',
        'Медицинские грузы',
        'Документы и образцы',
        'Приоритетная обработка'
      ]
    },
    {
      icon: <Train size={40} className="text-accent" />,
      title: 'ЖД перевозки',
      description: 'Китай-Европа, контейнерные поезда',
      features: [
        'Маршрут Китай-Европа за 18-20 дней',
        'Блок-поезда для крупных партий',
        'Оптимальное соотношение цены и скорости',
        'Регулярные отправки',
        'Отслеживание в реальном времени'
      ]
    }
  ];

  const financialServices = [
    {
      icon: <FileText size={40} className="text-accent" />,
      title: 'ВЭД сопровождение',
      description: 'Полное юридическое сопровождение',
      features: [
        'Валютный контроль и отчётность',
        'Подготовка всех документов',
        'Консультации по налогам',
        'Агентские договоры',
        'Юридическое сопровождение споров'
      ]
    },
    {
      icon: <CreditCard size={40} className="text-accent" />,
      title: 'Международные переводы',
      description: 'Валютные операции в любые страны',
      features: [
        'Переводы в любые валюты мира',
        'Только по контракту - гарантия безопасности',
        'Биржевые и специальные курсы',
        'Мультивалютные расчёты (USD, EUR, CNY)',
        'SWIFT-подтверждения и UETR-коды'
      ],
      highlight: true
    },
    {
      icon: <Shield size={40} className="text-accent" />,
      title: 'Безопасность операций',
      description: 'Максимальная защита ваших интересов',
      features: [
        'Работа только по контракту',
        'Конфиденциальность операций',
        'Страхование финансовых рисков',
        'Регулярные переводы по расписанию'
      ]
    }
  ];

  const additionalServices = [
    'Консалтинг по выходу на новые рынки',
    'Аутсорсинг ВЭД под ключ',
    'Оптимизация маршрутов и затрат',
    'Таможенное оформление в странах отправления и назначения',
    'Складские услуги и кросс-докинг',
    'Страхование грузов и финансовых операций'
  ];

  return (
    <div className="pt-20 bg-light min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 400">
            <path
              d="M0,200 Q300,100 600,200 T1200,200"
              stroke="rgba(232, 65, 24, 0.6)"
              strokeWidth="3"
              fill="none"
              className="animate-pulse-slow"
            />
          </svg>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-raleway font-bold text-white mb-6 animate-fade-in">
            {t('services.hero.title')}
            <span className="block text-accent">{t('services.hero.titleAccent')}</span>
          </h1>
          <p className="text-xl text-white/90 font-roboto max-w-3xl mx-auto mb-8 animate-slide-up">
            {t('services.hero.subtitle')}
          </p>
          <div className="bg-accent/20 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-white font-roboto font-medium text-lg">
              <Shield className="inline mr-2" size={24} />
              {t('services.hero.contract')}
            </p>
          </div>
        </div>
      </section>

      {/* Financial Services */}
      <section className="py-20 bg-[#F0F0F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-raleway font-bold text-primary mb-4">
              {t('services.page.financial.title')}
            </h2>
            <p className="text-xl text-primary/70 font-roboto">
              {t('services.page.financial.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {financialServices.map((service, index) => (
              <div
                key={index}
                className={`rounded-xl p-8 shadow-xl transition-all duration-300 hover:scale-105 animate-slide-up ${
                  service.highlight 
                    ? 'bg-gradient-to-br from-accent to-accent-hover text-white lg:col-start-2' 
                    : 'bg-white text-primary'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-center mb-6">
                  {service.highlight ? (
                    <div className="bg-white/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      {service.icon}
                    </div>
                  ) : (
                    <div className="bg-accent/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      {service.icon}
                    </div>
                  )}
                  
                  <h3 className="text-2xl font-raleway font-bold mb-2">
                    {service.title}
                  </h3>
                  <p className={`font-roboto ${service.highlight ? 'text-white/90' : 'text-primary/70'}`}>
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start font-roboto">
                      <Star size={16} className={`mr-3 mt-1 flex-shrink-0 ${
                        service.highlight ? 'text-white' : 'text-accent'
                      }`} />
                      <span className={service.highlight ? 'text-white/90' : 'text-primary/80'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {service.highlight && (
                  <Link
                    to="/services/transfers"
                    className="w-full bg-white text-accent hover:bg-gray-100 py-3 rounded-lg font-roboto font-medium transition-colors duration-300 inline-flex items-center justify-center space-x-2"
                  >
                    <span>{t('services.details')}</span>
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics Services */}
      <section className="py-20 bg-[#0C2461]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-raleway font-bold text-white mb-4">
              {t('services.page.logistics.title')}
            </h2>
            <p className="text-xl text-white/80 font-roboto">
              {t('services.page.logistics.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {logisticsServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  {service.icon}
                  <div>
                    <h3 className="text-2xl font-raleway font-bold text-primary">
                      {service.title}
                    </h3>
                    <p className="text-primary/70 font-roboto">
                      {service.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-primary/80 font-roboto">
                      <CheckCircle size={16} className="text-accent mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/services/${index === 0 ? 'trucking' : index === 1 ? 'sea-freight' : index === 2 ? 'air-freight' : 'rail-freight'}`}
                  className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-lg font-roboto font-medium transition-colors duration-300 inline-flex items-center space-x-2"
                >
                  <span>{t('services.details')}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-raleway font-bold text-primary mb-4">
              {t('services.additional.title')}
            </h2>
            <p className="text-xl text-primary/70 font-roboto">
              {t('services.additional.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-accent animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CheckCircle className="text-accent mb-3" size={24} />
                <p className="font-roboto text-primary font-medium">{service}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
              <h3 className="text-3xl font-raleway font-bold mb-4">
                {t('services.custom.title')}
              </h3>
              <p className="text-xl font-roboto mb-6">
                {t('services.custom.subtitle')}
              </p>
              <Link
                to="/contacts"
                className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-colors duration-300 inline-flex items-center space-x-2"
              >
                <span>{t('services.custom.button')}</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
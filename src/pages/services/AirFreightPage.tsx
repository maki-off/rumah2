import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Plane, MapPin, Clock, DollarSign, CheckCircle, ArrowRight, 
  Shield, Zap, Package, Globe, Phone
} from 'lucide-react';

export const AirFreightPage: React.FC = () => {
  const features = [
    {
      icon: <Zap size={24} className="text-accent" />,
      title: 'Экспресс-доставка',
      description: '1-3 дня в любую точку мира'
    },
    {
      icon: <Shield size={24} className="text-accent" />,
      title: 'Безопасность',
      description: 'Ценные и хрупкие грузы'
    },
    {
      icon: <Globe size={24} className="text-accent" />,
      title: 'Глобальная сеть',
      description: 'Все международные аэропорты'
    },
    {
      icon: <Package size={24} className="text-accent" />,
      title: 'Специальные грузы',
      description: 'Медицина, электроника, документы'
    }
  ];

  const cargoTypes = [
    {
      type: 'Общие грузы',
      description: 'Стандартная авиаперевозка',
      rate: 'от $4.5/кг',
      time: '1-3 дня'
    },
    {
      type: 'Ценные грузы',
      description: 'Повышенная безопасность',
      rate: 'от $6.2/кг',
      time: '1-2 дня'
    },
    {
      type: 'Медицинские',
      description: 'Температурный режим',
      rate: 'от $8.1/кг',
      time: '24-48 часов'
    },
    {
      type: 'Документы',
      description: 'Курьерская доставка',
      rate: 'от $25/кг',
      time: '24 часа'
    }
  ];

  const workStages = [
    { 
      step: '1', 
      title: 'Получение заявки', 
      desc: 'Анализируем параметры груза, маршрут и требования к срокам',
      time: '30 минут'
    },
    { 
      step: '2', 
      title: 'Подбор рейса', 
      desc: 'Выбираем оптимальный рейс и авиакомпанию',
      time: '1-2 часа'
    },
    { 
      step: '3', 
      title: 'Бронирование места', 
      desc: 'Резервируем место на борту, оформляем документы',
      time: '2-4 часа'
    },
    { 
      step: '4', 
      title: 'Подготовка к отправке', 
      desc: 'Доставка в аэропорт, досмотр, взвешивание',
      time: '4-6 часов'
    },
    { 
      step: '5', 
      title: 'Авиаперевозка', 
      desc: 'Отслеживание рейса, контроль прохождения',
      time: '1-3 дня'
    },
    { 
      step: '6', 
      title: 'Получение груза', 
      desc: 'Таможенная очистка, доставка получателю',
      time: '4-8 часов'
    }
  ];

  const qualityFeatures = [
    'Проверка упаковки перед отправкой',
    'Контроль веса и габаритов',
    'Отслеживание температурного режима',
    'Мониторинг безопасности ценных грузов',
    'Уведомления о каждом этапе',
    'Фото-отчёты о состоянии груза'
  ];

  const specialCargoTypes = [
    'Электроника и высокотехнологичные товары',
    'Медицинское оборудование и препараты',
    'Ювелирные изделия и драгоценности',
    'Документы и образцы',
    'Скоропортящиеся продукты',
    'Автозапчасти и комплектующие',
    'Модная одежда и аксессуары',
    'Промышленные образцы'
  ];

  return (
    <div className="pt-20 bg-light min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-accent/20 rounded-full p-4">
                  <Plane className="text-accent" size={48} />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-raleway font-bold text-white">
                    Авиаперевозки
                  </h1>
                  <p className="text-xl text-white/80 font-roboto">
                    Срочные грузы, ценные товары
                  </p>
                </div>
              </div>
              
              <p className="text-lg text-white/90 font-roboto mb-8 leading-relaxed">
                Самый быстрый способ доставки грузов по всему миру. 
                Специализируемся на срочных, ценных и требующих особых условий грузах. 
                Прямые контракты с авиакомпаниями обеспечивают лучшие тарифы.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/calculator"
                  className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-roboto font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>Рассчитать стоимость</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/contacts"
                  className="border-2 border-white/30 hover:border-accent text-white hover:text-accent px-8 py-4 rounded-lg font-roboto font-medium transition-all duration-300"
                >
                  Получить консультацию
                </Link>
              </div>
            </div>

            <div className="animate-slide-up">
              <img
                src="https://i.imgur.com/IZ44gEV.jpeg"
                alt="Авиаперевозки"
                className="w-full h-96 object-cover rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-primary mb-12 text-center">
            Преимущества авиадоставки
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-accent/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-raleway font-bold text-primary mb-2 text-center">
                  {feature.title}
                </h3>
                <p className="text-primary/70 font-roboto text-center text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cargo Types */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-white mb-12 text-center">
            Типы авиагрузов
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cargoTypes.map((cargo, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-lg font-raleway font-bold text-white mb-2">
                  {cargo.type}
                </h3>
                <p className="text-white/70 font-roboto text-sm mb-4">
                  {cargo.description}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-white/60 font-roboto text-sm">Тариф:</span>
                    <span className="font-raleway font-bold text-accent">{cargo.rate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60 font-roboto text-sm">Срок:</span>
                    <span className="font-raleway font-bold text-white">{cargo.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-primary mb-12 text-center">
            Этапы работы
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              {workStages.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-start space-x-4">
                    <div className="bg-accent text-white rounded-full w-10 h-10 flex items-center justify-center font-raleway font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-raleway font-bold text-primary">{item.title}</h3>
                        <span className="text-accent font-roboto text-sm font-medium">{item.time}</span>
                      </div>
                      <p className="text-primary/70 font-roboto text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white rounded-xl p-8 shadow-lg h-fit">
                <h3 className="text-2xl font-raleway font-bold text-primary mb-6">
                  Контроль качества
                </h3>
                
                <div className="space-y-4">
                  {qualityFeatures.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="text-accent" size={20} />
                      <span className="font-roboto text-primary">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-accent/10 rounded-lg p-4 mt-6">
                  <p className="text-accent font-roboto font-medium text-sm">
                    <Shield className="inline mr-2" size={16} />
                    Гарантируем сохранность и своевременную доставку
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Info */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <h2 className="text-3xl font-raleway font-bold text-white mb-6">
                Что мы перевозим
              </h2>
              
              <div className="space-y-4">
                {specialCargoTypes.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="text-accent" size={20} />
                    <span className="font-roboto text-white/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-3xl font-raleway font-bold text-white mb-6">
                Наши возможности
              </h2>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 space-y-6">
                <div>
                  <h3 className="font-raleway font-bold text-accent mb-3">Типы авиаперевозок</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Экспресс-доставка (24-48 часов)</li>
                    <li>• Стандартная авиадоставка (1-3 дня)</li>
                    <li>• Консолидированные грузы</li>
                    <li>• Чартерные рейсы для крупных партий</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-raleway font-bold text-accent mb-3">Дополнительные услуги</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Упаковка и маркировка</li>
                    <li>• Таможенное оформление</li>
                    <li>• Доставка от двери до двери</li>
                    <li>• Страхование ценных грузов</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-raleway font-bold text-white mb-6">
            Нужна срочная доставка?
          </h2>
          <p className="text-xl text-white/90 font-roboto mb-8">
            Организуем авиаперевозку в кратчайшие сроки
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contacts"
              className="bg-white text-accent hover:bg-gray-100 px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Phone size={20} />
              <span>Срочная заявка</span>
            </Link>
            <Link
              to="/calculator#logistics"
              className="border-2 border-white text-white hover:bg-white hover:text-accent px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300"
            >
              Рассчитать стоимость
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
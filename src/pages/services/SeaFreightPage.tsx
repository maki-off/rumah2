import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Ship, MapPin, Clock, DollarSign, CheckCircle, ArrowRight, 
  Shield, Container, Anchor, Globe, Phone
} from 'lucide-react';

export const SeaFreightPage: React.FC = () => {
  const features = [
    {
      icon: <Container size={24} className="text-accent" />,
      title: 'Контейнерные перевозки',
      description: 'FCL и LCL, все типы контейнеров'
    },
    {
      icon: <Anchor size={24} className="text-accent" />,
      title: 'Проектные грузы',
      description: 'Негабаритное оборудование, спецтехника'
    },
    {
      icon: <Globe size={24} className="text-accent" />,
      title: 'Все порты мира',
      description: 'Прямые контракты с линиями'
    },
    {
      icon: <Shield size={24} className="text-accent" />,
      title: 'Полное страхование',
      description: 'Морские риски, общая авария'
    }
  ];

  const containerTypes = [
    { type: '20\' DV', description: 'Стандартный контейнер', capacity: '28 м³, до 21.6 т' },
    { type: '40\' DV', description: 'Стандартный контейнер', capacity: '58 м³, до 26.5 т' },
    { type: '40\' HC', description: 'Высокий контейнер', capacity: '68 м³, до 26.5 т' },
    { type: '20\' RF', description: 'Рефрижератор', capacity: '25 м³, -25°C до +25°C' },
    { type: '40\' RF', description: 'Рефрижератор', capacity: '54 м³, -25°C до +25°C' },
    { type: 'Flat Rack', description: 'Для негабарита', capacity: 'До 45 тонн' }
  ];

  const workStages = [
    { 
      step: '1', 
      title: 'Получение заявки', 
      desc: 'Анализ груза, выбор типа контейнера и судоходной линии',
      time: '1-2 часа'
    },
    { 
      step: '2', 
      title: 'Расчёт и бронирование', 
      desc: 'Расчёт стоимости, бронирование места на судне',
      time: '2-4 часа'
    },
    { 
      step: '3', 
      title: 'Подготовка документов', 
      desc: 'Коносамент, инвойсы, сертификаты, экспортные декларации',
      time: '1-2 дня'
    },
    { 
      step: '4', 
      title: 'Погрузка в порту', 
      desc: 'Доставка в порт, погрузка в контейнер, отправка',
      time: '1-2 дня'
    },
    { 
      step: '5', 
      title: 'Морская перевозка', 
      desc: 'Отслеживание судна, информирование о прохождении портов',
      time: '25-45 дней'
    },
    { 
      step: '6', 
      title: 'Таможня и выдача', 
      desc: 'Таможенная очистка, выгрузка, доставка получателю',
      time: '2-3 дня'
    }
  ];

  const qualityFeatures = [
    'Инспекция груза перед погрузкой',
    'Контроль загрузки контейнера',
    'Отслеживание судна в реальном времени',
    'Мониторинг температуры (рефконтейнеры)',
    'Уведомления о прибытии в порты',
    'Контроль таможенного оформления'
  ];

  const cargoTypes = [
    'Промышленное оборудование',
    'Потребительские товары',
    'Автомобили и запчасти',
    'Продукты питания',
    'Химические товары',
    'Строительные материалы',
    'Текстиль и одежда',
    'Негабаритные грузы'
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
                  <Ship className="text-accent" size={48} />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-raleway font-bold text-white">
                    Морские перевозки
                  </h1>
                  <p className="text-xl text-white/80 font-roboto">
                    Контейнерные, сборные, негабаритные грузы
                  </p>
                </div>
              </div>
              
              <p className="text-lg text-white/90 font-roboto mb-8 leading-relaxed">
                Экономичные морские перевозки для крупных партий товаров. 
                Работаем с ведущими судоходными линиями, обеспечиваем консолидацию 
                сборных грузов и перевозку негабаритного оборудования.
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
                src="https://i.imgur.com/muZOOHN.jpeg"
                alt="Морские перевозки"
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
            Преимущества морских перевозок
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

      {/* Container Types */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-white mb-12 text-center">
            Типы контейнеров
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {containerTypes.map((container, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-raleway font-bold text-accent mb-2">
                  {container.type}
                </h3>
                <p className="text-white/70 font-roboto mb-3">
                  {container.description}
                </p>
                <p className="text-white font-roboto font-medium">
                  {container.capacity}
                </p>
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
                    Полное страхование морских рисков и контроль качества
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
                {cargoTypes.map((item, index) => (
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
                  <h3 className="font-raleway font-bold text-accent mb-3">Типы перевозок</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• FCL (полный контейнер)</li>
                    <li>• LCL (сборные грузы)</li>
                    <li>• Негабаритные грузы (Flat Rack, Open Top)</li>
                    <li>• Рефрижераторные контейнеры</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-raleway font-bold text-accent mb-3">Дополнительные услуги</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Консолидация на складах</li>
                    <li>• Портовое экспедирование</li>
                    <li>• Таможенное оформление</li>
                    <li>• Доставка до двери</li>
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
            Планируете морскую перевозку?
          </h2>
          <p className="text-xl text-white/90 font-roboto mb-8">
            Наши эксперты подберут оптимальное решение для вашего груза
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contacts"
              className="bg-white text-accent hover:bg-gray-100 px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Phone size={20} />
              <span>Связаться с экспертом</span>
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
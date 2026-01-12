import React from 'react';
import { Link } from 'react-router-dom';
import { Train, MapPin, Clock, DollarSign, CheckCircle, ArrowRight, Shield, Route, Container, TrendingUp, Phone } from 'lucide-react';

export const RailFreightPage: React.FC = () => {
  const features = [
    {
      icon: <Route size={24} className="text-accent" />,
      title: 'Китай-Европа',
      description: '18-25 дней, регулярные отправки'
    },
    {
      icon: <Container size={24} className="text-accent" />,
      title: 'Блок-поезда',
      description: 'Для крупных партий товаров'
    },
    {
      icon: <TrendingUp size={24} className="text-accent" />,
      title: 'Оптимальная цена',
      description: 'Дешевле авиа, быстрее моря'
    },
    {
      icon: <Shield size={24} className="text-accent" />,
      title: 'Надёжность',
      description: 'Регулярность и предсказуемость'
    }
  ];

  const routes = [
    {
      route: 'Шанхай → Москва',
      time: '18-20 дней',
      frequency: 'Ежедневно',
      price: 'от $2.1/кг'
    },
    {
      route: 'Гуанчжоу → Варшава',
      time: '20-22 дня',
      frequency: '3 раза в неделю',
      price: 'от $2.3/кг'
    },
    {
      route: 'Иу → Дуйсбург',
      time: '16-18 дней',
      frequency: 'Ежедневно',
      price: 'от $1.9/кг'
    },
    {
      route: 'Сиань → Малашевиче',
      time: '14-16 дней',
      frequency: '5 раз в неделю',
      price: 'от $2.0/кг'
    }
  ];

  const workStages = [
    { 
      step: '1', 
      title: 'Получение заявки', 
      desc: 'Анализируем груз, определяем оптимальный маршрут и график отправки блок-поезда',
      time: '1-2 часа'
    },
    { 
      step: '2', 
      title: 'Расчёт и планирование', 
      desc: 'Рассчитываем стоимость, выбираем подходящий состав, бронируем контейнер',
      time: '2-4 часа'
    },
    { 
      step: '3', 
      title: 'Оформление документов', 
      desc: 'Подготавливаем ЖД накладную, таможенные декларации, транзитные документы',
      time: '1-2 дня'
    },
    { 
      step: '4', 
      title: 'Погрузка товара', 
      desc: 'Доставка на ЖД терминал, загрузка контейнера, отправка поездом',
      time: '1-2 дня'
    },
    { 
      step: '5', 
      title: 'Транзит по маршруту', 
      desc: 'Отслеживание поезда, прохождение границ, информирование о статусе',
      time: '18-25 дней'
    },
    { 
      step: '6', 
      title: 'Прибытие и выдача', 
      desc: 'Таможенное оформление, выгрузка, доставка до склада получателя',
      time: '2-3 дня'
    }
  ];

  const qualityFeatures = [
    'Прямые договоры с ЖД операторами',
    'Гарантированные места в блок-поездах',
    'Отслеживание в режиме реального времени',
    'Консолидация грузов на терминалах',
    'Экспресс-таможенное оформление',
    'Страхование на весь маршрут'
  ];

  const cargoTypes = [
    'Потребительские товары из Китая',
    'Электроника и бытовая техника',
    'Автозапчасти и комплектующие',
    'Текстиль и одежда',
    'Промышленное оборудование',
    'Строительные материалы',
    'Химические товары',
    'Продукты питания'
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
                  <Train className="text-accent" size={48} />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-raleway font-bold text-white">
                    ЖД перевозки
                  </h1>
                  <p className="text-xl text-white/80 font-roboto">
                    Китай-Европа, контейнерные поезда
                  </p>
                </div>
              </div>
              
              <p className="text-lg text-white/90 font-roboto mb-8 leading-relaxed">
                Оптимальное соотношение цены и скорости для доставки из Китая в Европу. 
                Регулярные блок-поезда, отслеживание в реальном времени, 
                надёжная альтернатива морским перевозкам.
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
                src="https://i.imgur.com/pY77OXL.jpeg"
                alt="ЖД перевозки"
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
            Преимущества ЖД перевозок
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

      {/* Routes */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-white mb-12 text-center">
            Основные маршруты
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {routes.map((route, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <Train className="text-accent" size={24} />
                  <h3 className="text-xl font-raleway font-bold text-white">
                    {route.route}
                  </h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-white/60 font-roboto text-sm">Время в пути</p>
                    <p className="font-raleway font-bold text-white">{route.time}</p>
                  </div>
                  <div>
                    <p className="text-white/60 font-roboto text-sm">Частота</p>
                    <p className="font-raleway font-bold text-white">{route.frequency}</p>
                  </div>
                  <div>
                    <p className="text-white/60 font-roboto text-sm">Стоимость</p>
                    <p className="font-raleway font-bold text-accent">{route.price}</p>
                  </div>
                  <div>
                    <p className="text-white/60 font-roboto text-sm">Статус</p>
                    <p className="font-raleway font-bold text-green-400">Активен</p>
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
                  Преимущества нашего сервиса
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
                    <Train className="inline mr-2" size={16} />
                    Оптимальное решение для регулярных поставок из Китая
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
                  <h3 className="font-raleway font-bold text-accent mb-3">Типы составов</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Регулярные блок-поезда</li>
                    <li>• Ускоренные составы</li>
                    <li>• Рефрижераторные вагоны</li>
                    <li>• Специальные платформы</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-raleway font-bold text-accent mb-3">Дополнительные услуги</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Консолидация на терминалах</li>
                    <li>• Таможенное оформление</li>
                    <li>• Доставка до склада</li>
                    <li>• Складские услуги</li>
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
            Планируете поставки из Китая?
          </h2>
          <p className="text-xl text-white/90 font-roboto mb-8">
            ЖД перевозки — оптимальное решение по цене и срокам
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contacts"
              className="bg-white text-accent hover:bg-gray-100 px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Phone size={20} />
              <span>Обсудить маршрут</span>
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
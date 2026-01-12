import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Truck, MapPin, Clock, DollarSign, CheckCircle, ArrowRight, 
  Shield, Thermometer, Package, Route, Phone
} from 'lucide-react';

export const TruckingPage: React.FC = () => {
  const features = [
    {
      icon: <MapPin size={24} className="text-accent" />,
      title: 'География покрытия',
      description: 'Европа, СНГ, Центральная Азия'
    },
    {
      icon: <Clock size={24} className="text-accent" />,
      title: 'Сроки доставки',
      description: '3-7 дней по Европе, 5-12 дней в СНГ'
    },
    {
      icon: <Thermometer size={24} className="text-accent" />,
      title: 'Температурные режимы',
      description: 'Рефрижераторы от -25°C до +25°C'
    },
    {
      icon: <Package size={24} className="text-accent" />,
      title: 'Негабаритные грузы',
      description: 'До 40 тонн, специальные прицепы'
    }
  ];

  const routes = [
    { from: 'Москва', to: 'Берлин', time: '4-5 дней', price: 'от $1.8/кг' },
    { from: 'СПб', to: 'Варшава', time: '3-4 дня', price: 'от $1.6/кг' },
    { from: 'Екатеринбург', to: 'Алматы', time: '5-7 дней', price: 'от $2.1/кг' },
    { from: 'Новосибирск', to: 'Ташкент', time: '6-8 дней', price: 'от $2.3/кг' }
  ];

  const workStages = [
    { 
      step: '1', 
      title: 'Получение заявки', 
      desc: 'Анализируем параметры груза, маршрут и требования к срокам доставки',
      time: '30 минут'
    },
    { 
      step: '2', 
      title: 'Расчёт стоимости', 
      desc: 'Подбираем оптимальный маршрут и рассчитываем точную стоимость',
      time: '1-2 часа'
    },
    { 
      step: '3', 
      title: 'Заключение договора', 
      desc: 'Оформляем договор перевозки с фиксацией всех условий',
      time: '2-4 часа'
    },
    { 
      step: '4', 
      title: 'Организация перевозки', 
      desc: 'Подача транспорта, погрузка, оформление документов',
      time: '1 день'
    },
    { 
      step: '5', 
      title: 'Контроль в пути', 
      desc: 'Отслеживание груза, информирование о статусе доставки',
      time: '3-7 дней'
    },
    { 
      step: '6', 
      title: 'Доставка получателю', 
      desc: 'Выгрузка, передача документов, закрытие перевозки',
      time: '1 день'
    }
  ];

  const qualityFeatures = [
    'Страхование груза на полную стоимость',
    'Отслеживание в режиме реального времени',
    'Фото-отчёты о состоянии груза',
    'SMS/Email уведомления о статусе',
    'Компенсация при нарушении сроков',
    'Техподдержка 24/7 в пути'
  ];

  const cargoTypes = [
    'Промышленное оборудование и станки',
    'Автозапчасти и комплектующие',
    'Продукты питания (включая замороженные)',
    'Электроника и бытовая техника',
    'Строительные материалы',
    'Медицинское оборудование',
    'Текстиль и одежда',
    'Химические товары (ADR)'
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
                  <Truck className="text-accent" size={48} />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-raleway font-bold text-white">
                    Автомобильные перевозки
                  </h1>
                  <p className="text-xl text-white/80 font-roboto">
                    По Европе, СНГ, последняя миля доставки
                  </p>
                </div>
              </div>
              
              <p className="text-lg text-white/90 font-roboto mb-8 leading-relaxed">
                Надёжные автомобильные перевозки с полным контролем маршрута. 
                Специализируемся на доставке в труднодоступные места, экспресс-перевозках 
                и грузах, требующих особых условий транспортировки.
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
                src="https://i.imgur.com/JUQWik2.jpeg"
                alt="Автомобильные перевозки"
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
            Преимущества автоперевозок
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

      {/* Popular Routes */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-white mb-12 text-center">
            Популярные маршруты
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {routes.map((route, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <Route className="text-accent" size={24} />
                  <h3 className="font-raleway font-bold text-white">
                    {route.from} → {route.to}
                  </h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-white/60 font-roboto text-sm">Время в пути</p>
                    <p className="font-raleway font-bold text-white">{route.time}</p>
                  </div>
                  <div>
                    <p className="text-white/60 font-roboto text-sm">Стоимость</p>
                    <p className="font-raleway font-bold text-accent">{route.price}</p>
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
                  Гарантии качества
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
                    Все перевозки застрахованы и выполняются по контракту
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
                  <h3 className="font-raleway font-bold text-accent mb-3">Типы транспорта</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Тентованные полуприцепы (до 24 тонн)</li>
                    <li>• Рефрижераторы (-25°C до +25°C)</li>
                    <li>• Низкорамные трейлеры (негабарит)</li>
                    <li>• Изотермы для чувствительных грузов</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-raleway font-bold text-accent mb-3">Дополнительные услуги</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Экспедирование и сопровождение</li>
                    <li>• Погрузо-разгрузочные работы</li>
                    <li>• Упаковка и маркировка</li>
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
            Готовы организовать перевозку?
          </h2>
          <p className="text-xl text-white/90 font-roboto mb-8">
            Получите персональное предложение с учётом всех особенностей вашего груза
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
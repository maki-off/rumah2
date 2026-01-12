import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign, MapPin, Clock, Shield, CheckCircle, ArrowRight,
  CreditCard, Globe, FileText, AlertTriangle, Phone
} from 'lucide-react';
import { CurrencyRates } from '../../components/CurrencyRates';

// Компонент анимированных валютных символов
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

export const TransfersPage: React.FC = () => {
  const features = [
    {
      icon: <Shield size={24} className="text-accent" />,
      title: 'Только по контракту',
      description: 'Гарантия безопасности операций'
    },
    {
      icon: <Globe size={24} className="text-accent" />,
      title: '150+ стран',
      description: 'Переводы по всему миру'
    },
    {
      icon: <Clock size={24} className="text-accent" />,
      title: '1-3 дня',
      description: 'Стандартные сроки перевода'
    },
    {
      icon: <CreditCard size={24} className="text-accent" />,
      title: 'Все валюты',
      description: 'USD, EUR, CNY, GBP и другие'
    }
  ];

  const currencies = [
    { code: 'USD', name: 'Доллар США', rate: '91.50', countries: 'США, Канада, и др.' },
    { code: 'EUR', name: 'Евро', rate: '99.20', countries: 'Еврозона' },
    { code: 'CNY', name: 'Китайский юань', rate: '12.80', countries: 'Китай, Гонконг' },
    { code: 'GBP', name: 'Фунт стерлингов', rate: '115.30', countries: 'Великобритания' },
    { code: 'CHF', name: 'Швейцарский франк', rate: '102.40', countries: 'Швейцария' },
    { code: 'JPY', name: 'Японская иена', rate: '0.61', countries: 'Япония' }
  ];

  const workStages = [
    { 
      step: '1', 
      title: 'Первичная консультация', 
      desc: 'Анализируем вашу задачу, подбираем оптимальную схему - по агентскому договору, по дополнительному соглашению к основному контракту об осуществлении финансовой операции третьим лицом, по прямому контракту с нашей компанией. Создание рабочего чата в мессенджере.',
      time: '30 минут'
    },
    { 
      step: '2', 
      title: 'Знакомство онлайн', 
      desc: 'Если вы находитесь не в Москве - организовываем онлайн-встречу в любом удобном онлайн-сервисе. Согласование условий и объемов работы. Фиксация договоренностей в рабочем чате.',
      time: '30 минут'
    },
    { 
      step: '3', 
      title: 'Встреча в офисе', 
      desc: 'Мы понимаем, что финансовая безопасность превыше всего, поэтому для повышения доверия предлагаем каждому клиенту встречу в нашем офисе, арендованном на наше имя.',
      time: '30 минут - 1 час'
    },
    { 
      step: '4', 
      title: 'Подготовка договора', 
      desc: 'Подготавливаем и обмениваемся документами по электронной почте. Первично, для ускорения, можем обменяться и утвердить документацию в рабочем чате.',
      time: '30 минут - 1 день'
    },
    { 
      step: '5', 
      title: 'Пополнение обеспечения', 
      desc: 'Зависит от скорости постановки контракта на валютный контроль для сделок свыше 3 млн рублей. Принимаем денежные средства в рублях на расчетный счет нашей компании-нерезидента, открытый в российском банке',
      time: '1-2 дня'
    },
    { 
      step: '6', 
      title: 'Исполнение операции', 
      desc: 'Подаем заявку в банк, в соответствии с выбранной клиентом юрисдикции - из стран Азии - на следующий день (из-за разницы часовых поясов), из Европы или Америки - в день зачисления денежных средств.',
      time: '1 день'
    },
    { 
      step: '7', 
      title: 'Отчетность', 
      desc: 'Предоставляем полный пакет документов для валютной отчётности и учёта',
      time: '1 день'
    }
  ];

  const qualityFeatures = [
    'Соблюдение валютного законодательства',
    'SWIFT-подтверждения операций',
    'Конфиденциальность всех данных',
    'Прозрачные курсы валют',
    'Юридическое сопровождение',
    'Полная отчётность по операциям'
  ];

  const transferTypes = [
    'Оплата импортных товаров и сырья',
    'Расчеты за экспорт',
    'Оплата международных услуг',
    'Личные сбережения и инвестиции',
    'Корпоративные и финансовые переводы',
    'Образовательные платежи',
    'Туристические расходы',
    'ИТ и цифровые услуги',
    'Расчеты по ценным бумагам',
    'Государственные и институциональные переводы',
    'Благотворительные и гуманитарные переводы',
    'Платежи за использование интеллектуальной собственности'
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
                  <AnimatedCurrencyIcon />
                </div>
                <div>
                  <h1 className="text-4xl md:text-5xl font-raleway font-bold text-white">
                    Международные переводы
                  </h1>
                  <p className="text-xl text-white/80 font-roboto">
                    Валютные операции в любые страны
                  </p>
                </div>
              </div>
              
              <p className="text-lg text-white/90 font-roboto mb-8 leading-relaxed">
                Безопасные международные переводы с полным соблюдением валютного законодательства. Работаем по официальному контракту — это ваша защита от рисков и основа для абсолютной прозрачности
              </p>

              <div className="bg-accent/20 backdrop-blur-sm rounded-lg p-6 mb-8">
                <div className="flex items-center space-x-3">
                  <Shield className="text-accent" size={24} />
                  <p className="text-white font-roboto font-medium">
                    Работа по контракту — юридическая гарантия ваших интересов и прозрачности на всех этапах.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/calculator#transfer"
                  className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-roboto font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>Рассчитать перевод</span>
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
                src="https://i.imgur.com/pKMlI2F.jpeg"
                alt="Международные переводы"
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
            Преимущества наших переводов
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

      {/* Currency Rates */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-white mb-12 text-center">
            Актуальные курсы валют
          </h2>

          <CurrencyRates />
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
                  Гарантии безопасности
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
                    Работа по контракту — юридическая гарантия ваших интересов и прозрачности на всех этапах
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
                Типы переводов
              </h2>
              
              <div className="space-y-4">
                {transferTypes.map((item, index) => (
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
                  <h3 className="font-raleway font-bold text-accent mb-3">Валютные операции</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Переводы в любые валюты мира</li>
                    <li>• Биржевые и специальные курсы</li>
                    <li>• Мультивалютные расчёты</li>
                    <li>• Хеджирование валютных рисков</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-raleway font-bold text-accent mb-3">Документооборот</h3>
                  <ul className="space-y-2 text-white/80 font-roboto">
                    <li>• Агентские договоры</li>
                    <li>• Справки о валютных операциях</li>
                    <li>• SWIFT-подтверждения</li>
                    <li>• Отчёты для валютного контроля</li>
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
            Нужен международный перевод?
          </h2>
          <p className="text-xl text-white/90 font-roboto mb-8">
            Безопасно, быстро, с полным юридическим сопровождением
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contacts"
              className="bg-white text-accent hover:bg-gray-100 px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Phone size={20} />
              <span>Оформить перевод</span>
            </Link>
            <Link
              to="/calculator#transfer"
              className="border-2 border-white text-white hover:bg-white hover:text-accent px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300"
            >
              Рассчитать комиссию
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
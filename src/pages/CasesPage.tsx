import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, CheckCircle, Star, ArrowRight, Coins } from 'lucide-react';

export const CasesPage: React.FC = () => {
  const logisticsCases = [
    {
      title: 'Перевозка медицинского оборудования в ОАЭ с температурным режимом',
      image: 'https://i.imgur.com/yqBhNrT.jpeg',
      route: 'Москва → Дубай',
      type: 'Авиа (Emirates SkyCargo)',
      duration: '7 дней',
      weight: 'Диагностические тест-системы',
      challenges: [
        'Температурный режим +2°C до +8°C',
        'Строгий контроль холодовой цепи',
        'Сертификация для медицинских грузов',
        'Онлайн-мониторинг температуры'
      ],
      solution: 'Использованы фарма-контейнеры Envirotainer, сертифицированные для перевозки медицинских грузов. Доставка велась регулярным рейсом Emirates SkyCargo, сопровождалась онлайн-мониторингом температуры. На этапе наземной логистики в ОАЭ подключён локальный партнёр с лицензией на фармацевтические грузы.',
      result: 'Подготовка документов – 4 дня, перевозка – 3 дня, включая таможню. Общий срок – 7 дней. Температурный режим соблюдён на 100%, партия доставлена без потерь.'
    },
    {
      title: 'Морская перевозка химических материалов из Бельгии в Индию (IMO груз)',
      image: 'https://i.imgur.com/klCCzo9.jpeg',
      route: 'Антверпен → Мумбаи',
      type: 'Море (IMO class 3)',
      duration: '35 дней',
      weight: '500 тонн',
      challenges: [
        'Опасный груз IMO class 3',
        'Стандартные линии отказались',
        'Требования безопасности IMO',
        'Специальное страхование'
      ],
      solution: 'Заключён контракт с судоходной линией, имеющей лицензии для IMO-грузов. Использовались специальные контейнеры для опасных материалов с двойной защитой. Все сертификаты (MSDS, DG Declaration) были согласованы заранее. Груз застрахован по программе «Marine Cargo Insurance».',
      result: 'Согласование документов и букинг – 14 дней, перевозка морем – 21 день, итог – 35 дней. Груз доставлен без инцидентов, все требования IMO соблюдены.'
    },
    {
      title: 'Экспресс-доставка автозапчастей в Германию',
      image: 'https://i.imgur.com/yWddTwH.jpeg',
      route: 'Москва → Берлин',
      type: 'Авиа (Hand-carry)',
      duration: '48 часов',
      weight: '200 кг',
      challenges: [
        'Критические сроки - 48 часов',
        'Простой оборудования грозил убытками',
        'Авиадвигатели и электроника',
        'Упрощённое таможенное оформление'
      ],
      solution: 'Организован hand-carry сервис (курьер с грузом на борту). Запчасти доставлены до аэропорта в Москве, далее курьер лично сопровождал груз рейсом Lufthansa до Берлина. Таможня оформлена по упрощённой процедуре ATA Carnet.',
      result: 'Подготовка – 12 часов, перелёт и оформление – 36 часов. Общий срок – 48 часов. Оборудование запущено в срок, убытки предотвращены.'
    }
  ];

  const transferCases = [
    {
      title: 'Китай — 1 200 000 CNY в Bank of China',
      amount: '1 200 000 CNY',
      route: 'Россия → Китай',
      currency: 'CNY',
      duration: '2 рабочих дня',
      challenges: [
        'Ограничения на прямые переводы в CNY',
        'Требование оплаты в юанях на счёт в Bank of China',
        'Минимизация валютных потерь',
        'Согласование с китайским комплаенсом'
      ],
      solution: 'Использован маршрут через Гонконгский банк. Средства поступили от клиента в USD, внутри системы конвертированы в CNY и переведены в Bank of China. Согласование документов с китайским комплаенсом заняло 1 рабочий день.',
      result: 'Подготовка сделки – 1 день, зачисление средств поставщику – 2 рабочих дня. Перевод прошёл без задержек.'
    },
    {
      title: 'Бельгия — 650 000 EUR в KBC BANK NV',
      amount: '650 000 EUR',
      route: 'Россия → Бельгия',
      currency: 'EUR',
      duration: 'до 24 часов',
      challenges: [
        'Риск блокировки прямого SWIFT',
        'Требование оплаты на счёт в KBC BANK NV',
        'Сохранение прозрачности для контракта',
        'Закупка химических материалов в Европе'
      ],
      solution: 'Был задействован SEPA-перевод через европейский платёжный институт. Средства конвертированы в евро на промежуточном счёте в ЕС, после чего SEPA-платёж зачислил деньги на счёт в KBC BANK NV.',
      result: 'Оформление документов и проверка назначения – 1 день, перевод и зачисление – до 24 часов. Операция прошла успешно.'
    }
  ];

  return (
    <div className="pt-20 bg-light min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-raleway font-bold text-white mb-6 animate-fade-in">
            Кейсы и проекты
          </h1>
          <p className="text-xl text-white/90 font-roboto max-w-3xl mx-auto animate-slide-up">
            Реальные примеры сложных логистических и финансовых решений
          </p>
        </div>
      </section>

      {/* Logistics Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-raleway font-bold text-primary mb-16 text-center">
            Логистические проекты
          </h2>

          <div className="space-y-16">
            {logisticsCases.map((caseItem, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-slide-up ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="w-full h-80 object-cover rounded-xl shadow-lg"
                  />
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <h3 className="text-3xl font-raleway font-bold text-primary mb-4">
                    {caseItem.title}
                  </h3>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white rounded-lg p-4 shadow-md">
                      <MapPin className="text-accent mb-2" size={20} />
                      <p className="text-sm text-primary/70 font-roboto">Маршрут</p>
                      <p className="font-raleway font-semibold text-primary">{caseItem.route}</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-md">
                      <Clock className="text-accent mb-2" size={20} />
                      <p className="text-sm text-primary/70 font-roboto">Срок</p>
                      <p className="font-raleway font-semibold text-primary">{caseItem.duration}</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-raleway font-bold text-primary mb-2">Вызовы:</h4>
                      <ul className="space-y-1">
                        {caseItem.challenges.map((challenge, challengeIndex) => (
                          <li key={challengeIndex} className="flex items-center text-primary/80 font-roboto">
                            <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-raleway font-bold text-primary mb-2">Решение:</h4>
                      <p className="text-primary/80 font-roboto">{caseItem.solution}</p>
                    </div>

                    <div>
                      <h4 className="font-raleway font-bold text-primary mb-2">Результат:</h4>
                      <p className="text-accent font-roboto font-medium">{caseItem.result}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Cases */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-raleway font-bold text-white mb-16 text-center">
            Финансовые операции
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {transferCases.map((caseItem, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-xl animate-slide-up"
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-accent/10 rounded-full p-3 flex items-center justify-center w-14 h-14">
                    <span className="text-accent text-3xl font-bold">
                      {caseItem.currency === 'CNY' ? '¥' : '€'}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-raleway font-bold text-primary">
                      {caseItem.title}
                    </h3>
                    <p className="text-accent font-roboto font-bold text-xl">
                      {caseItem.amount}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-primary/70 font-roboto">Маршрут</p>
                    <p className="font-raleway font-semibold text-primary">{caseItem.route}</p>
                  </div>
                  <div>
                    <p className="text-sm text-primary/70 font-roboto">Время</p>
                    <p className="font-raleway font-semibold text-primary">{caseItem.duration}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-raleway font-bold text-primary mb-2">Сложности:</h4>
                    <ul className="space-y-1">
                      {caseItem.challenges.map((challenge, challengeIndex) => (
                        <li key={challengeIndex} className="flex items-center text-primary/80 font-roboto text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-raleway font-bold text-primary mb-2">Наше решение:</h4>
                    <p className="text-primary/80 font-roboto text-sm">{caseItem.solution}</p>
                  </div>

                  <div className="bg-accent/5 rounded-lg p-4">
                    <h4 className="font-raleway font-bold text-accent mb-2">Результат:</h4>
                    <p className="text-primary/80 font-roboto text-sm">{caseItem.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="bg-accent/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-3xl font-raleway font-bold text-white mb-4">
                У вас сложная задача?
              </h3>
              <p className="text-xl text-white/90 font-roboto mb-6">
                Расскажите о вашей ситуации — найдём решение
              </p>
              <Link
                to="/contacts"
                className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-roboto font-medium text-lg transition-colors duration-300 inline-flex items-center space-x-2"
              >
                <span>Обсудить проект</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Reviews */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-raleway font-bold text-primary mb-16 text-center">
            Отзывы клиентов
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Александр Петров',
                company: 'ООО "Техпромэкспорт"',
                text: 'Rumah Global спасли нашу срочную поставку в Казахстан. Организовали доставку медоборудования за 48 часов, включая все сертификаты и таможню.',
                rating: 5
              },
              {
                name: 'Мария Сидорова',
                company: 'АО "Стройинвест"',
                text: 'Доставили 45-тонное оборудование в Индию без единой царапины. Профессиональный подход на каждом этапе.',
                rating: 5
              },
              {
                name: 'Дмитрий Волков',
                company: 'ИТ-Глобал',
                text: 'Наладили схему регулярных переводов в США. Экономим на комиссиях 40%, полное соблюдение валютного законодательства.',
                rating: 5
              }
            ].map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="text-accent fill-current" size={20} />
                  ))}
                </div>
                <p className="text-primary/80 font-roboto mb-4 italic">
                  "{review.text}"
                </p>
                <div>
                  <p className="font-raleway font-bold text-primary">{review.name}</p>
                  <p className="text-primary/60 font-roboto text-sm">{review.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
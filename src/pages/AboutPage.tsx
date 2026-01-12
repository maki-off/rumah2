import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, Clock, Globe, Star, Award, Users, TrendingUp, DollarSign,
  Phone, MessageCircle
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const stats = [
    { icon: <TrendingUp size={40} className="text-accent" />, number: '500+', label: 'Успешных перевозок в месяц' },
    { icon: <Users size={40} className="text-accent" />, number: '200+', label: 'Постоянных клиентов' },
    { icon: <Clock size={40} className="text-accent" />, number: '5', label: 'Лет экспертизы' },
    { icon: <DollarSign size={40} className="text-accent" />, number: '$3 000 000+', label: 'Ежедневный оборот финансовых операций' }
  ];

  return (
    <div className="pt-20 bg-light min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Globe className="text-accent mx-auto mb-6" size={64} />
          <h1 className="text-4xl md:text-6xl font-raleway font-bold text-white mb-6 animate-fade-in">
            О нас
          </h1>
          <p className="text-xl text-white/90 font-roboto max-w-3xl mx-auto animate-slide-up">
            Команда экспертов международной логистики и финансов
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-accent/10 rounded-full p-3">
                  <Globe className="text-accent" size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-raleway font-bold text-primary">
                  История Rumah Global
                </h2>
              </div>
              
              <p className="text-lg text-primary/80 font-roboto mb-8 leading-relaxed">
                Компания Rumah Global была основана в 2020 году профессионалами с многолетним опытом в международной торговле и финансах. Мы увидели острую потребность российского бизнеса не просто в перевозчике, а в партнере, который возьмет на себя полный цикл сделки — от финансовых расчётов до логистики.
              </p>
              <p className="text-lg text-primary/80 font-roboto mb-8 leading-relaxed">
                Наш фундамент — это абсолютная надежность и прозрачность. Именно этот подход позволил нам за пять лет вырасти из небольшой команды в устойчивую компанию федерального уровня. Сегодня мы обеспечиваем бесперебойную работу для более 200 постоянных партнеров, ежемесячно проводя свыше 1000 успешных внешнеторговых операций.
              </p>

              <div className="bg-accent/10 rounded-lg p-6">
                <h4 className="font-raleway font-bold text-accent mb-3">Наша миссия</h4>
                <p className="text-primary/80 font-roboto">
                  Облегчить российскому бизнесу выход на международные рынки. Мы стремимся сделать внешнеэкономическую деятельность простой, безопасной и предсказуемой, обеспечивая клиентам полный юридический щит и сервис, соответствующий международным стандартам.
                </p>
              </div>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <img
                src="https://i.imgur.com/5TKSark.jpeg"
                alt="Офис Rumah Global"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
              <p className="text-primary/60 font-roboto text-sm mt-3 text-center">
        
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 border-2 border-accent rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 border-2 border-white rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-raleway font-bold text-white mb-4">
              Rumah Global в цифрах
            </h2>
            <p className="text-lg text-white/80 font-roboto mb-6">
              Доверие клиентов, подтверждённое результатами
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
                <h3 className="text-3xl md:text-4xl font-raleway font-bold text-white mb-2">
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


      {/* Company Values */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-white mb-12 text-center">
            Наши ценности
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-white animate-slide-up">
              <Shield className="text-accent mb-4" size={40} />
              <h4 className="text-xl font-raleway font-bold mb-3">Безопасность превыше всего</h4>
              <p className="font-roboto opacity-90">
                Работаем исключительно по контракту, обеспечиваем полную юридическую защиту 
                и соблюдение всех требований валютного законодательства
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-white animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <Clock className="text-accent mb-4" size={40} />
              <h4 className="text-xl font-raleway font-bold mb-3">Скорость и надёжность</h4>
              <p className="font-roboto opacity-90">
                Отвечаем в течение 30 минут, решаем задачи в кратчайшие сроки, 
                обеспечиваем 100% успешных операций
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-white animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Globe className="text-accent mb-4" size={40} />
              <h4 className="text-xl font-raleway font-bold mb-3">Глобальное присутствие</h4>
              <p className="font-roboto opacity-90">
                Работаем в 150+ странах мира, имеем прямые контракты с ведущими 
                перевозчиками и банками на всех континентах
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-white animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Star className="text-accent mb-4" size={40} />
              <h4 className="text-xl font-raleway font-bold mb-3">Премиальное качество</h4>
              <p className="font-roboto opacity-90">
                Индивидуальный подход к каждому клиенту, персональные менеджеры, 
                сервис мирового уровня для вашего бизнеса
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Office Photos */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-primary mb-12 text-center">
            Наш офис
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="animate-slide-up">
              <img
                src="https://i.imgur.com/XZoY5UA.png"
                alt="Переговорная комната"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
              <p className="text-primary/60 font-roboto text-sm mt-3 text-center">
                Переговорная комната для встреч с клиентами
              </p>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <img
                src="https://i.imgur.com/sXUeKKo.jpeg"
                alt="Рабочее пространство"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
              <p className="text-primary/60 font-roboto text-sm mt-3 text-center">
                Комфортная зона для неформального общения
              </p>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <img
                src="https://i.imgur.com/UdYzoLt.jpeg"
                alt="Зона отдыха"
                className="w-full h-48 object-cover rounded-xl shadow-lg"
              />
              <p className="text-primary/60 font-roboto text-sm mt-3 text-center">
                Современное рабочее пространство команды
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-raleway font-bold text-white mb-12 text-center">
            Наши достижения
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center animate-slide-up">
              <Award className="text-white mx-auto mb-3" size={40} />
              <h4 className="text-2xl font-raleway font-bold text-white mb-2">2020</h4>
              <p className="font-roboto text-sm text-white/90">Год основания компании</p>
            </div>
            
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <Users className="text-white mx-auto mb-3" size={40} />
              <h4 className="text-2xl font-raleway font-bold text-white mb-2">200+</h4>
              <p className="font-roboto text-sm text-white/90">Постоянных клиентов</p>
            </div>
            
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Globe className="text-white mx-auto mb-3" size={40} />
              <h4 className="text-2xl font-raleway font-bold text-white mb-2">150+</h4>
              <p className="font-roboto text-sm text-white/90">Стран обслуживания</p>
            </div>
            
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <TrendingUp className="text-white mx-auto mb-3" size={40} />
              <h4 className="text-2xl font-raleway font-bold text-white mb-2">5+</h4>
              <p className="font-roboto text-sm text-white/90">Лет опыта</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <h3 className="text-3xl font-raleway font-bold mb-4">
              Готовы к сотрудничеству?
            </h3>
            <p className="text-xl font-roboto mb-6">
              Свяжитесь с нами и получите персональное предложение
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contacts"
                className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-roboto font-medium transition-colors duration-300 inline-flex items-center justify-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>Связаться с нами</span>
              </Link>
              <a
                href="tel:+74951486197"
                className="border-2 border-white/30 hover:border-accent text-white hover:text-accent px-8 py-4 rounded-lg font-roboto font-medium transition-colors duration-300 inline-flex items-center justify-center space-x-2"
              >
                <Phone size={20} />
                <span>+7 (495) 148 61 97</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
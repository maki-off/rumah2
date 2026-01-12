import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, MessageCircle, Clock, Globe,
  Send, CheckCircle, Shield, Users, AlertCircle, Loader2
} from 'lucide-react';
import { consultationsApi } from '../utils/api';

export const ContactsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Прокрутка к форме при загрузке страницы с якорем #consultation
  React.useEffect(() => {
    if (window.location.hash === '#consultation') {
      const element = document.getElementById('consultation');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsLoading(true);

    try {
      // Маппинг значений услуг
      const serviceMapping: Record<string, string> = {
        'logistics': 'Международная логистика',
        'transfers': 'Международные переводы',
        'customs': 'Таможенное оформление',
        'consulting': 'Консультации по ВЭД',
        'complex': 'Комплексное решение'
      };

      const serviceValue = formData.service ? serviceMapping[formData.service] || formData.service : '';

      // Подготавливаем данные для отправки, убирая пустые значения
      const requestData: any = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: serviceValue || 'Не указано',
      };

      // Добавляем опциональные поля только если они заполнены
      if (formData.company && formData.company.trim()) {
        requestData.company = formData.company;
      }
      if (formData.message && formData.message.trim()) {
        requestData.description = formData.message;
      }

      console.log('Отправка заявки:', requestData);

      const response = await consultationsApi.create(requestData);

      console.log('Ответ от сервера:', response);

      // Проверяем успешность ответа (может быть success: true или просто наличие data)
      if (response.success === true || (response.data && !response.errors)) {
        setIsSubmitted(true);
        // Сброс формы
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          message: ''
        });
        // Автоматически скрыть сообщение об успехе через 5 секунд
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        // Обработка ошибок валидации
        if (response.errors) {
          const errors: Record<string, string> = {};
          Object.keys(response.errors).forEach(key => {
            errors[key] = response.errors![key].join(', ');
          });
          setFieldErrors(errors);
          setError('Пожалуйста, исправьте ошибки в форме');
        } else {
          setError(response.message || 'Произошла ошибка при отправке заявки');
        }
      }
    } catch (err) {
      console.error('Ошибка отправки заявки:', err);
      
      // Более детальная обработка ошибок
      let errorMessage = 'Не удалось отправить заявку. ';
      
      if (err instanceof Error) {
        if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
          errorMessage += 'Проверьте подключение к интернету и убедитесь, что бэкенд запущен на http://localhost:8000';
        } else if (err.message.includes('CORS')) {
          errorMessage += 'Ошибка CORS. Убедитесь, что бэкенд настроен для работы с фронтендом.';
        } else {
          errorMessage += err.message;
        }
      } else {
        errorMessage += 'Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.';
      }
      
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // 

  return (
    <div className="pt-20 bg-light min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Phone className="text-accent mx-auto mb-6" size={64} />
          <h1 className="text-4xl md:text-6xl font-raleway font-bold text-white mb-6 animate-fade-in">
            Контакты
          </h1>
          <p className="text-xl text-white/90 font-roboto max-w-3xl mx-auto animate-slide-up">
            Свяжитесь с нами любым удобным способом — ответим в течение 30 минут
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
            {/* Contact Form */}
            <div id="consultation" className="animate-slide-up h-full">
              <div className="bg-white rounded-2xl p-8 shadow-xl h-full">
                <h2 className="text-3xl font-raleway font-bold text-primary mb-2">
                  Получить консультацию
                </h2>
                <p className="text-primary/70 font-roboto mb-8">
                  Опишите вашу задачу — подготовим персональное предложение
                </p>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
                    <h3 className="text-2xl font-raleway font-bold text-primary mb-2">
                      Заявка отправлена!
                    </h3>
                    <p className="text-primary/70 font-roboto">
                      Мы свяжемся с вами в течение 30 минут
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Общая ошибка */}
                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
                        <AlertCircle className="text-red-500 mt-0.5" size={20} />
                        <div className="flex-1">
                          <p className="text-red-800 font-roboto text-sm font-medium">{error}</p>
                        </div>
                      </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-roboto font-medium text-primary mb-2">
                          Имя *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => {
                            setFormData(prev => ({ ...prev, name: e.target.value }));
                            if (fieldErrors.name) setFieldErrors(prev => ({ ...prev, name: '' }));
                          }}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors ${
                            fieldErrors.name ? 'border-red-300' : 'border-gray-300'
                          }`}
                          placeholder="Ваше имя"
                        />
                        {fieldErrors.name && (
                          <p className="text-red-500 text-xs mt-1 font-roboto">{fieldErrors.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-roboto font-medium text-primary mb-2">
                          Компания
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                          placeholder="Название компании"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-roboto font-medium text-primary mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => {
                            setFormData(prev => ({ ...prev, email: e.target.value }));
                            if (fieldErrors.email) setFieldErrors(prev => ({ ...prev, email: '' }));
                          }}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors ${
                            fieldErrors.email ? 'border-red-300' : 'border-gray-300'
                          }`}
                          placeholder="your@email.com"
                        />
                        {fieldErrors.email && (
                          <p className="text-red-500 text-xs mt-1 font-roboto">{fieldErrors.email}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-roboto font-medium text-primary mb-2">
                          Телефон *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData(prev => ({ ...prev, phone: e.target.value }));
                            if (fieldErrors.phone) setFieldErrors(prev => ({ ...prev, phone: '' }));
                          }}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors ${
                            fieldErrors.phone ? 'border-red-300' : 'border-gray-300'
                          }`}
                          placeholder="+7 (___) ___-__-__"
                        />
                        {fieldErrors.phone && (
                          <p className="text-red-500 text-xs mt-1 font-roboto">{fieldErrors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        Интересующая услуга
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
                      >
                        <option value="">Выберите услугу</option>
                        <option value="logistics">Международная логистика</option>
                        <option value="transfers">Международные переводы</option>
                        <option value="customs">Таможенное оформление</option>
                        <option value="consulting">Консультации по ВЭД</option>
                        <option value="complex">Комплексное решение</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-roboto font-medium text-primary mb-2">
                        Описание задачи *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent transition-colors resize-none"
                        placeholder="Опишите вашу задачу: что нужно перевезти/перевести, откуда и куда, в какие сроки..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-accent hover:bg-accent-hover disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-lg font-roboto font-medium text-lg transition-all duration-300 hover:scale-105 disabled:hover:scale-100 flex items-center justify-center space-x-2"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          <span>Отправка...</span>
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Отправить заявку</span>
                        </>
                      )}
                    </button>

                    <div className="bg-primary/5 rounded-lg p-4">
                      <div className="flex items-start space-x-2">
                        <Shield className="text-accent mt-1" size={16} />
                        <p className="text-primary/80 font-roboto text-sm">
                          Гарантируем конфиденциальность.
                        </p>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="animate-slide-up flex flex-col h-full gap-6" style={{ animationDelay: '0.2s' }}>
              {/* Quick Contact */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-raleway font-bold text-primary mb-6">
                  Быстрая связь
                </h3>
                
                <div className="space-y-2">
                  <a
                    href="tel:+74951486197"
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/5 transition-colors group"
                  >
                    <div className="bg-accent/10 group-hover:bg-accent group-hover:text-white rounded-full p-3 transition-colors">
                      <Phone size={24} className="text-accent group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-raleway font-bold text-primary">+7 (495) 148 61 97</p>
                      <p className="text-primary/70 font-roboto text-sm"></p>
                    </div>
                  </a>

                  <a
                    href="mailto:mail@rumah.global"
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/5 transition-colors group"
                  >
                    <div className="bg-accent/10 group-hover:bg-accent group-hover:text-white rounded-full p-3 transition-colors">
                      <Mail size={24} className="text-accent group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-raleway font-bold text-primary">mail@rumah.global</p>
                      <p className="text-primary/70 font-roboto text-sm"></p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/79099775665"
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/5 transition-colors group"
                  >
                    <div className="bg-accent/10 group-hover:bg-accent group-hover:text-white rounded-full p-3 transition-colors">
                      <MessageCircle size={24} className="text-accent group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-raleway font-bold text-primary">WhatsApp</p>
                      <p className="text-primary/70 font-roboto text-sm"></p>
                    </div>
                  </a>

                  <a
                    href="https://t.me/rumahglobal"
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-accent/5 transition-colors group"
                  >
                    <div className="bg-accent/10 group-hover:bg-accent group-hover:text-white rounded-full p-3 transition-colors">
                      <MessageCircle size={24} className="text-accent group-hover:text-white" />
                    </div>
                    <div>
                      <p className="font-raleway font-bold text-primary">Telegram</p>
                      <p className="text-primary/70 font-roboto text-sm"></p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="bg-white rounded-2xl p-8 shadow-xl mt-auto">
                <h3 className="text-2xl font-raleway font-bold text-primary mb-6">
                  Время работы
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Clock className="text-accent" size={20} />
                    <div>
                      <p className="font-raleway font-semibold text-primary">Офисы</p>
                      <p className="text-primary/70 font-roboto text-sm">Пн-Пт: 10:00-18:00, МСК</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Globe className="text-accent" size={20} />
                    <div>
                      <p className="font-raleway font-semibold text-primary">Поддержка грузов</p>
                      <p className="text-primary/70 font-roboto text-sm">24/7, без выходных</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="text-accent" size={20} />
                    <div>
                      <p className="font-raleway font-semibold text-primary">WhatsApp/Telegram</p>
                      <p className="text-primary/70 font-roboto text-sm">Круглосуточно</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Full Width under the grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-accent to-accent-hover rounded-2xl p-8 text-white animate-slide-up">
            <h3 className="text-2xl font-raleway font-bold mb-6">
              Почему выбирают нас?
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Shield size={20} />
                <span className="font-roboto">1. Безопасность и прозрачность. Четкий контракт — это фундамент нашего сотрудничества. Вы защищены юридически, а все финансовые потоки абсолютно прозрачны.</span>
              </div>
              <div className="flex items-start space-x-3">
                <Clock size={20} />
                <span className="font-roboto">2. Скорость. Не оставляем вас в неведении. Даем первый ответ на обращение в течение 30 минут.</span>
              </div>
              <div className="flex items-start space-x-3">
                <Globe size={20} />
                <span className="font-roboto">3. Масштаб. Мы строим логистические и финансовые мосты между 150+ странами, открывая для вашего бизнеса новые рынки и возможности.</span>
              </div>
              <div className="flex items-start space-x-3">
                <Users size={20} />
                <span className="font-roboto">4. Проверено бизнесом. К нашему опыту и надежности уже присоединились 200+ довольных клиентов.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-raleway font-bold text-white mb-16 text-center">
            Наш офис
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Office Info */}
            <div className="bg-white rounded-xl p-8 shadow-lg animate-slide-up">
              <h3 className="text-3xl font-raleway font-bold text-primary mb-6">
                Москва
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-accent mt-1" size={20} />
                  <div>
                    <p className="font-raleway font-semibold text-primary">Пресненская наб., 10, стр. 2</p>
                    <p className="text-primary/70 font-roboto text-sm">Центральный офис</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="text-accent" size={20} />
                  <div>
                    <a href="tel:+7-495-123-45-67" className="font-raleway font-semibold text-primary hover:text-accent transition-colors">
                      +7 (495) 148 61 97
                    </a>
                    <p className="text-primary/70 font-roboto text-sm">Прямая линия</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="text-accent" size={20} />
                  <div>
                    <a href="mailto:mail@rumah.global" className="font-raleway font-semibold text-primary hover:text-accent transition-colors">
                    mail@rumah.global
                    </a>
                    <p className="text-primary/70 font-roboto text-sm">Основная почта</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="text-accent" size={20} />
                  <div>
                    <p className="font-raleway font-semibold text-primary">Пн-Пт: 10:00-18:00</p>
                    <p className="text-primary/70 font-roboto text-sm">Московское время</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Moscow City Image */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <img
                src="https://i.imgur.com/NA12Tlu.jpeg"
                alt="Москва-Сити"
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
              <p className="text-white/70 font-roboto text-sm mt-3 text-center">
                Москва-Сити — центр международного бизнеса
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h2 className="text-3xl font-raleway font-bold text-primary mb-4">
              Экстренная связь 24/7
            </h2>
            <p className="text-xl text-primary/70 font-roboto mb-8">
              Если ваш груз в пути или возникла срочная ситуация
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href="tel:+74951486197"
                className="bg-accent hover:bg-accent-hover text-white p-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
              >
                <Phone size={24} />
                <div className="text-left">
                  <p className="font-raleway font-bold">Горячая линия</p>
                  <p className="font-roboto text-sm opacity-90">+7 (495) 148 61 97</p>
                </div>
              </a>

              <a
                href="https://wa.me/79099775665"
                className="bg-green-600 hover:bg-green-700 text-white p-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3"
              >
                <MessageCircle size={24} />
                <div className="text-left">
                  <p className="font-raleway font-bold">WhatsApp</p>
                  <p className="font-roboto text-sm opacity-90">Мгновенный ответ</p>
                </div>
              </a>
            </div>

            <div className="mt-6">
              <a
                href="https://t.me/rumahglobal"
                className="bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3 w-full"
              >
                <MessageCircle size={24} />
                <div className="text-left">
                  <p className="font-raleway font-bold">Telegram</p>
                  <p className="font-roboto text-sm opacity-90">Быстрые ответы в мессенджере</p>
                </div>
              </a>
            </div>

            <div className="bg-primary/5 rounded-lg p-6 mt-8">
              <p className="text-primary/80 font-roboto">
                <Shield className="inline mr-2" size={20} />
                Все консультации бесплатные. Работаем только по контракту — ваша гарантия безопасности.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
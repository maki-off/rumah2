import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Phone, Mail, MapPin, Clock } from 'lucide-react';

export const FAQPage = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqData = [
    {
      question: "Какие виды грузоперевозок вы предоставляете?",
      answer: "Мы предоставляем полный спектр логистических услуг: автомобильные перевозки, морские контейнерные перевозки, авиаперевозки, железнодорожные перевозки, складские услуги и таможенное оформление."
    },
    {
      question: "В какие страны вы осуществляете доставку?",
      answer: "Мы работаем по всему миру, включая страны Европы, Азии, Америки и СНГ. Основные направления: Китай, США, Германия, Польша, Казахстан, Беларусь и другие."
    },
    {
      question: "Как рассчитывается стоимость перевозки?",
      answer: "Стоимость зависит от типа груза, веса, объема, расстояния, срочности доставки и дополнительных услуг. Мы предоставляем бесплатный расчет стоимости в течение 30 минут."
    },
    {
      question: "Какие документы нужны для международной перевозки?",
      answer: "Основные документы: инвойс, упаковочный лист, сертификаты качества, разрешения (если требуются), транспортные документы. Мы поможем подготовить всю необходимую документацию."
    },
    {
      question: "Предоставляете ли вы страхование груза?",
      answer: "Да, мы предлагаем полное страхование грузов на всех этапах транспортировки. Страховое покрытие может составлять до 100% стоимости груза."
    },
    {
      question: "Как отследить местонахождение груза?",
      answer: "У нас есть система онлайн-трекинга, где вы можете отслеживать груз 24/7. Также мы предоставляем регулярные обновления по SMS и email."
    },
    {
      question: "Какие сроки доставки?",
      answer: "Сроки зависят от направления и типа транспорта: авиа 1-3 дня, автотранспорт 3-14 дней, морские перевозки 15-45 дней, железная дорога 10-25 дней."
    },
    {
      question: "Работаете ли вы с опасными грузами?",
      answer: "Да, у нас есть все необходимые лицензии и сертификаты для перевозки опасных грузов всех классов. Наши специалисты имеют соответствующую подготовку."
    },
    {
      question: "Предоставляете ли вы складские услуги?",
      answer: "Да, у нас есть собственные склады класса А с современным оборудованием, системами безопасности и климат-контролем. Предоставляем услуги хранения, комплектации и кросс-докинга."
    },
    {
      question: "Как происходит таможенное оформление?",
      answer: "Наши таможенные брокеры имеют многолетний опыт и все необходимые лицензии. Мы берем на себя полное таможенное оформление и взаимодействие с контролирующими органами."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary via-primary to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-12">
              Часто задаваемые вопросы
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Ответы на самые популярные вопросы о наших логистических услугах
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.question}
                </h3>
                {openItems.includes(index) ? (
                  <ChevronUp className="w-5 h-5 text-blue-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-blue-600" />
                )}
              </button>
              {openItems.includes(index) && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Не нашли ответ на свой вопрос?
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Свяжитесь с нами любым удобным способом, и наши специалисты ответят в течение 15 минут
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Телефон</h3>
              <p className="text-gray-600">+7 (495) 148 61 97</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
              <p className="text-gray-600">mail@rumah.global</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Офис</h3>
              <p className="text-gray-600">Москва, Пресненская наб., 10, стр. 2</p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Режим работы</h3>
              <p className="text-gray-600">Пн-Пт: 10:00 - 18:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User, Bot, Phone, Mail, AlertCircle, Loader2, Headphones } from 'lucide-react';
import { chatApi, chatStorage, ChatMessage } from '../utils/api';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  messageType: 'visitor' | 'operator' | 'system';
  senderName?: string;
  timestamp: Date;
  apiId?: number; // ID сообщения из API
}

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [lastMessageId, setLastMessageId] = useState<number | null>(null);
  const [showVisitorForm, setShowVisitorForm] = useState(false);
  const [visitorData, setVisitorData] = useState({
    phone: '',
    name: '',
    email: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Инициализация сессии при первом открытии
  useEffect(() => {
    if (isOpen && !sessionId) {
      checkExistingSession();
    }
  }, [isOpen]);

  // Периодическое обновление сообщений когда чат открыт
  useEffect(() => {
    if (isOpen && sessionId) {
      loadMessages();
      // Обновляем сообщения каждые 2 секунды для получения ответов от оператора
      refreshIntervalRef.current = setInterval(() => {
        loadMessages();
      }, 2000);
    }

    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [isOpen, sessionId]);

  const checkExistingSession = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Проверяем, есть ли сохраненная сессия
      const savedSessionId = chatStorage.getSessionId();
      
      if (savedSessionId) {
        // Проверяем, существует ли сессия
        try {
          const response = await chatApi.getSession(savedSessionId);
          if (response.success && response.data) {
            setSessionId(savedSessionId);
            loadMessagesFromSession(response.data);
            setIsLoading(false);
            return;
          }
        } catch (err) {
          // Сессия не найдена, создаем новую
          chatStorage.clearSessionId();
        }
      }

      // Если нет сохраненной сессии, показываем форму для ввода данных
      setIsLoading(false);
      setShowVisitorForm(true);
    } catch (err) {
      console.error('Ошибка проверки сессии:', err);
      setIsLoading(false);
      setShowVisitorForm(true);
    }
  };

  const handleSubmitVisitorForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Валидация: телефон обязателен
    if (!visitorData.phone.trim()) {
      setFormError('Пожалуйста, укажите номер телефона');
      return;
    }

    setIsLoading(true);
    setShowVisitorForm(false);

    try {
      // Создаем новую сессию с данными посетителя
      const response = await chatApi.createSession({
        visitor_phone: visitorData.phone.trim(),
        visitor_name: visitorData.name.trim() || undefined,
        visitor_email: visitorData.email.trim() || undefined,
      });

      if (response.success && response.data) {
        const newSessionId = response.data.session_id;
        setSessionId(newSessionId);
        chatStorage.setSessionId(newSessionId);
        
        // Добавляем приветственное сообщение
        const welcomeMessage: Message = {
          id: 'welcome',
          text: 'Здравствуйте! Напишите ваш вопрос, и наш оператор свяжется с вами в ближайшее время.',
          isUser: false,
          messageType: 'system',
          timestamp: new Date(),
        };
        setMessages([welcomeMessage]);
      } else {
        // Обработка ошибок валидации
        if (response.errors) {
          const errorMessages = Object.values(response.errors).flat();
          setFormError(errorMessages.join(', ') || 'Ошибка при создании сессии');
        } else {
          setFormError(response.message || 'Ошибка при создании сессии');
        }
        setShowVisitorForm(true);
      }
    } catch (err: any) {
      console.error('Ошибка создания сессии:', err);
      let errorMessage = 'Не удалось подключиться к чату. Пожалуйста, попробуйте позже.';
      
      // Обработка ошибок валидации из ответа
      if (err.message && err.message.includes('валидации')) {
        errorMessage = 'Пожалуйста, проверьте введенные данные';
      }
      
      setFormError(errorMessage);
      setShowVisitorForm(true);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMessagesFromSession = (session: any) => {
    if (session.messages && session.messages.length > 0) {
      const loadedMessages: Message[] = session.messages.map((msg: ChatMessage) => ({
        id: msg.id.toString(),
        text: msg.text,
        isUser: msg.message_type === 'visitor',
        messageType: msg.message_type,
        senderName: msg.sender_name,
        timestamp: new Date(msg.created_at),
        apiId: msg.id,
      }));

      // Обновляем только если есть новые сообщения
      const maxId = Math.max(...loadedMessages.map(m => m.apiId || 0));
      if (lastMessageId === null || maxId > lastMessageId) {
        setMessages(loadedMessages);
        setLastMessageId(maxId);
      }
    } else if (messages.length === 0) {
      // Если нет сообщений, добавляем приветственное
      const welcomeMessage: Message = {
        id: 'welcome',
        text: 'Здравствуйте! Напишите ваш вопрос, и наш оператор свяжется с вами в ближайшее время.',
        isUser: false,
        messageType: 'system',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  };

  const loadMessages = async () => {
    if (!sessionId) return;

    try {
      const response = await chatApi.getSession(sessionId);
      if (response.success && response.data) {
        loadMessagesFromSession(response.data);
      }
    } catch (err) {
      console.error('Ошибка загрузки сообщений:', err);
      // Не показываем ошибку пользователю при автоматическом обновлении
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !sessionId) return;

    const userMessageText = inputValue.trim();
    setInputValue('');
    setError(null);

    // Оптимистично добавляем сообщение пользователя
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      text: userMessageText,
      isUser: true,
      messageType: 'visitor',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      // Отправляем сообщение на сервер
      const response = await chatApi.sendMessage({
        session_id: sessionId,
        text: userMessageText,
        message_type: 'visitor',
        sender_name: visitorData.name.trim() || 'Посетитель',
      });

      if (response.success && response.data) {
        // Обновляем сообщение с реальным ID из API
        setMessages(prev => prev.map(msg => 
          msg.id === userMessage.id 
            ? { ...msg, id: response.data!.id.toString(), apiId: response.data!.id }
            : msg
        ));
        setLastMessageId(response.data.id);

        // Обновляем сообщения с сервера через небольшую задержку
        setTimeout(() => {
          loadMessages();
        }, 1000);
      } else {
        setError('Не удалось отправить сообщение. Попробуйте еще раз.');
        // Удаляем временное сообщение при ошибке
        setMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
      }
    } catch (err) {
      console.error('Ошибка отправки сообщения:', err);
      setError('Не удалось отправить сообщение. Попробуйте еще раз.');
      // Удаляем временное сообщение при ошибке
      setMessages(prev => prev.filter(msg => msg.id !== userMessage.id));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageIcon = (messageType: string, isUser: boolean) => {
    if (isUser) {
      return <User size={16} className="text-white" />;
    }
    if (messageType === 'operator') {
      return <Headphones size={16} className="text-white" />;
    }
    return <Bot size={16} className="text-white" />;
  };

  const getMessageBgColor = (messageType: string, isUser: boolean) => {
    if (isUser) {
      return 'bg-accent text-white';
    }
    if (messageType === 'operator') {
      return 'bg-blue-500 text-white';
    }
    if (messageType === 'system') {
      return 'bg-gray-200 text-gray-700';
    }
    return 'bg-gray-100 text-primary';
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-accent hover:bg-accent-hover text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${
          isOpen ? 'hidden' : 'flex'
        } items-center justify-center group`}
      >
        <MessageCircle size={24} />
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 bg-primary text-white px-3 py-2 rounded-lg text-sm font-roboto whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Написать оператору
          <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-primary rotate-45"></div>
        </div>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Headphones size={20} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h3 className="font-raleway font-bold">Поддержка Rumah Global</h3>
                <p className="text-xs text-white/80">
                  {isLoading ? 'Подключение...' : sessionId ? 'Онлайн • Оператор ответит скоро' : 'Онлайн'}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                // Сбрасываем форму, если сессия не была создана
                if (!sessionId) {
                  setShowVisitorForm(false);
                  setVisitorData({ phone: '', name: '', email: '' });
                  setFormError(null);
                }
              }}
              className="text-white/80 hover:text-white transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Visitor Form or Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {showVisitorForm ? (
              <div className="flex flex-col h-full justify-center">
                <div className="mb-6">
                  <h3 className="text-lg font-raleway font-bold text-primary mb-2">
                    Начните общение с оператором
                  </h3>
                  <p className="text-sm text-gray-600 font-roboto">
                    Пожалуйста, укажите ваш номер телефона для начала чата
                  </p>
                </div>

                <form onSubmit={handleSubmitVisitorForm} className="space-y-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1 font-roboto">
                      Номер телефона <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={visitorData.phone}
                      onChange={(e) => setVisitorData({ ...visitorData, phone: e.target.value })}
                      placeholder="+7 (999) 123-45-67"
                      required
                      disabled={isLoading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-colors font-roboto text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1 font-roboto">
                      Имя (необязательно)
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={visitorData.name}
                      onChange={(e) => setVisitorData({ ...visitorData, name: e.target.value })}
                      placeholder="Ваше имя"
                      disabled={isLoading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-colors font-roboto text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1 font-roboto">
                      Email (необязательно)
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={visitorData.email}
                      onChange={(e) => setVisitorData({ ...visitorData, email: e.target.value })}
                      placeholder="your@email.com"
                      disabled={isLoading}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-colors font-roboto text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>

                  {formError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-2">
                      <AlertCircle className="text-red-500 mt-0.5" size={16} />
                      <p className="text-red-800 text-xs font-roboto">{formError}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading || !visitorData.phone.trim()}
                    className="w-full bg-accent hover:bg-accent-hover disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 px-4 rounded-xl transition-colors duration-200 font-roboto font-medium flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin" size={16} />
                        <span>Подключение...</span>
                      </>
                    ) : (
                      <span>Начать чат</span>
                    )}
                  </button>
                </form>
              </div>
            ) : isLoading && messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="animate-spin text-accent" size={32} />
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start space-x-2 max-w-[80%] ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.isUser 
                          ? 'bg-accent' 
                          : message.messageType === 'operator'
                          ? 'bg-blue-500'
                          : 'bg-primary'
                      }`}>
                        {getMessageIcon(message.messageType, message.isUser)}
                      </div>
                      <div className={`rounded-2xl px-4 py-3 ${getMessageBgColor(message.messageType, message.isUser)}`}>
                        {message.senderName && !message.isUser && (
                          <p className="text-xs font-semibold mb-1 opacity-90">
                            {message.senderName}
                          </p>
                        )}
                        <p className="text-sm font-roboto leading-relaxed">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.isUser || message.messageType === 'operator' 
                            ? 'text-white/70' 
                            : 'text-gray-500'
                        }`}>
                          {message.timestamp.toLocaleTimeString('ru-RU', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                <div ref={messagesEndRef} />
              </>
            )}

            {/* Error Message */}
            {error && !showVisitorForm && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-2">
                <AlertCircle className="text-red-500 mt-0.5" size={16} />
                <p className="text-red-800 text-xs font-roboto">{error}</p>
              </div>
            )}
          </div>

          {/* Input */}
          {!showVisitorForm && (
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-end space-x-2">
                <div className="flex-1">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Напишите ваш вопрос..."
                    disabled={!sessionId || isLoading}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent focus:border-accent transition-colors resize-none font-roboto text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                    rows={1}
                    style={{ minHeight: '44px', maxHeight: '100px' }}
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || !sessionId || isLoading}
                  className="bg-accent hover:bg-accent-hover disabled:bg-gray-300 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors duration-200 flex-shrink-0"
                >
                  <Send size={16} />
                </button>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-primary/50 font-roboto">
                  Нажмите Enter для отправки
                </p>
                <div className="flex items-center space-x-4">
                  <a
                    href="tel:+74951486197"
                    className="text-accent hover:text-accent-hover transition-colors"
                    title="Позвонить"
                  >
                    <Phone size={14} />
                  </a>
                  <a
                    href="mailto:mail@rumah.global"
                    className="text-accent hover:text-accent-hover transition-colors"
                    title="Написать email"
                  >
                    <Mail size={14} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
};

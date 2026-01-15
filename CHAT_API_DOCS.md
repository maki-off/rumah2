# Инструкция для работы с бэкендом по чату с оператором

## Описание

Функционал чата позволяет новым пользователям на фронтенде общаться с операторами в AmoCRM через Chat API.

## Настройка на фронтенде

### 1. Переменные окружения

Создайте файл `.env` в корне проекта и добавьте базовый URL API:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

Для production замените на ваш домен:

```env
VITE_API_BASE_URL=https://yourdomain.com/api
```

### 2. Настройка бэкенда

На бэкенде должны быть настроены следующие переменные окружения в `.env`:

```env
# Настройки Chat API
AMOCRM_CHAT_CHANNEL_ID=amo.ext.31791914
AMOCRM_CHAT_CHANNEL_SECRET=417966a8176ef71f3459b54af62ad6e698d4b529
AMOCRM_CHAT_CHANNEL_CODE=amo.ext.31791914
AMOCRM_CHAT_CLIENT_UUID=284493cc-924f-43e1-a978-94e1bbef50e2
AMOCRM_CHAT_SCOPE_ID=your-scope-id-here  # Опционально, для полной интеграции Chat API
```

Где:
- `AMOCRM_CHAT_CHANNEL_ID` - код канала (code из ответа API, например: `amo.ext.31791914`)
- `AMOCRM_CHAT_CHANNEL_SECRET` - секретный ключ канала (secret_key)
- `AMOCRM_CHAT_CHANNEL_CODE` - код канала (обычно совпадает с channel_id)
- `AMOCRM_CHAT_CLIENT_UUID` - UUID клиента (client_uuid)
- `AMOCRM_CHAT_SCOPE_ID` - Scope ID канала (опционально, получается при подключении канала к аккаунту)

**Важно:** Для работы Chat API необходимо получить `scope_id` при подключении канала к аккаунту. 
Если `scope_id` не указан, система будет использовать fallback на заметки (message_in/message_out), 
которые также отображаются в AmoCRM как сообщения чата.

### 3. Получение Scope ID (опционально, для полной интеграции Chat API)

Для получения `scope_id` необходимо:

1. Получить `amojo_id` аккаунта через API:
   ```bash
   GET /api/v4/account?with=amojo_id
   ```

2. Подключить канал к аккаунту через Chat API (используя метод `connect_chat_channel` в `AmoCRMService`)

3. Сохранить полученный `scope_id` в `.env`:
   ```env
   AMOCRM_CHAT_SCOPE_ID=your-scope-id-here
   ```

**Примечание:** Если `scope_id` не указан, система автоматически использует заметки (message_in/message_out) 
для отправки сообщений в AmoCRM. Это работает, но без полной интеграции Chat API.

### 4. Настройка webhook в AmoCRM

В настройках канала в AmoCRM укажите URL для webhook:

```
https://yourdomain.com/api/amocrm/chat/webhook/
```

Этот endpoint будет получать уведомления о новых сообщениях от операторов в AmoCRM.

## API Endpoints

Все endpoints находятся в `src/utils/api.ts`. Реализованы следующие методы:

### 1. Создание сессии чата

**Метод:** `chatApi.createSession(data)`

**Описание:** Создает новую сессию чата. Система генерирует уникальный `conversation_id` для чата. 
При первой отправке сообщения автоматически подключается канал к аккаунту (если нужно) и получается `scope_id`. 
**Чат создается автоматически в AmoCRM при отправке первого сообщения** (не создается заявка!).

**Параметры:**
```typescript
{
  visitor_name?: string;    // Имя посетителя (опционально)
  visitor_email?: string;   // Email посетителя (опционально)
  visitor_phone?: string;   // Телефон посетителя (обязательно - хотя бы одно поле должно быть указано)
}
```

**Важно:** Необходимо указать хотя бы одно поле: `visitor_name`, `visitor_email` или `visitor_phone`.

**Пример использования:**
```typescript
const response = await chatApi.createSession({
  visitor_name: 'Иван Иванов',
  visitor_email: 'ivan@example.com',
  visitor_phone: '+7 (999) 123-45-67'
});

if (response.success && response.data) {
  const sessionId = response.data.session_id;
  // Сохранить sessionId для дальнейшего использования
}
```

**Ответ:**
```typescript
{
  success: true,
  message: "Сессия чата успешно создана",
  data: {
    id: 1,
    session_id: "abc123-def456-ghi789",
    visitor_name: "Иван Иванов",
    visitor_email: "ivan@example.com",
    visitor_phone: "+7 (999) 123-45-67",
    amocrm_contact_id: 12345,
    amocrm_lead_id: 67890,
    amocrm_chat_id: "chat_123",
    amocrm_synced: true,
    is_active: true,
    messages: [],
    messages_count: 0,
    created_at: "2024-01-15T10:30:00Z",
    updated_at: "2024-01-15T10:30:00Z"
  }
}
```

### 2. Отправка сообщения

**Метод:** `chatApi.sendMessage(data)`

**Описание:** Отправляет сообщение в чат. Сообщение автоматически отправляется в AmoCRM через Chat API 
(если `AMOCRM_CHAT_SCOPE_ID` настроен) или через заметки (message_in/message_out) как fallback. 
Чат отображается в AmoCRM как отдельный канал (не как заявка/сделка).

**Параметры:**
```typescript
{
  session_id: string;           // ID сессии чата (обязательно)
  text: string;                 // Текст сообщения (обязательно)
  message_type?: 'visitor' | 'operator' | 'system';  // Тип сообщения (опционально)
  sender_name?: string;         // Имя отправителя (опционально)
}
```

**Пример использования:**
```typescript
const response = await chatApi.sendMessage({
  session_id: 'abc123-def456-ghi789',
  text: 'Здравствуйте! Мне нужна помощь',
  message_type: 'visitor',
  sender_name: 'Иван Иванов'
});

if (response.success && response.data) {
  // Сообщение успешно отправлено
  console.log('Message ID:', response.data.id);
}
```

**Ответ:**
```typescript
{
  success: true,
  message: "Сообщение успешно отправлено",
  data: {
    id: 1,
    session: 1,
    message_type: "visitor",
    text: "Здравствуйте! Мне нужна помощь",
    sender_name: "Иван Иванов",
    amocrm_synced: true,
    created_at: "2024-01-15T10:30:00Z"
  }
}
```

### 3. Получение сессии чата

**Метод:** `chatApi.getSession(sessionId)`

**Описание:** Получает сессию чата со всеми сообщениями. Автоматически синхронизирует новые сообщения из AmoCRM.

**Параметры:**
- `sessionId: string` - ID сессии чата

**Пример использования:**
```typescript
const response = await chatApi.getSession('abc123-def456-ghi789');

if (response.success && response.data) {
  const messages = response.data.messages;
  // Обработать сообщения
  messages.forEach(msg => {
    console.log(`${msg.sender_name}: ${msg.text}`);
  });
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    id: 1,
    session_id: "abc123-def456-ghi789",
    visitor_name: "Иван Иванов",
    visitor_email: "ivan@example.com",
    visitor_phone: "+7 (999) 123-45-67",
    amocrm_contact_id: 12345,
    amocrm_lead_id: 67890,
    amocrm_chat_id: "chat_123",
    amocrm_synced: true,
    is_active: true,
    messages: [
      {
        id: 1,
        message_type: "visitor",
        text: "Здравствуйте! Мне нужна помощь",
        sender_name: "Иван Иванов",
        amocrm_synced: true,
        created_at: "2024-01-15T10:30:00Z"
      },
      {
        id: 2,
        message_type: "operator",
        text: "Здравствуйте! Чем могу помочь?",
        sender_name: "Оператор",
        amocrm_synced: true,
        created_at: "2024-01-15T10:31:00Z"
      }
    ],
    messages_count: 2,
    created_at: "2024-01-15T10:30:00Z",
    updated_at: "2024-01-15T10:31:00Z"
  }
}
```

### 4. Обновление сессии

**Метод:** `chatApi.updateSession(sessionId, data)`

**Описание:** Обновляет данные сессии (имя, email, телефон посетителя).

**Параметры:**
- `sessionId: string` - ID сессии чата
- `data: { visitor_name?: string; visitor_email?: string; visitor_phone?: string; }`

**Пример использования:**
```typescript
const response = await chatApi.updateSession('abc123-def456-ghi789', {
  visitor_name: 'Иван Иванов',
  visitor_email: 'ivan@example.com',
  visitor_phone: '+7 (999) 123-45-67'
});
```

## Работа с localStorage

Для сохранения `session_id` между сессиями используется утилита `chatStorage`:

```typescript
import { chatStorage } from '../utils/api';

// Получить сохраненный session_id
const sessionId = chatStorage.getSessionId();

// Сохранить session_id
chatStorage.setSessionId('abc123-def456-ghi789');

// Очистить session_id
chatStorage.clearSessionId();
```

## Как это работает

1. **Создание сессии:**
   - Пользователь создает сессию чата через `chatApi.createSession()`
   - Система генерирует уникальный `conversation_id` для чата
   - При первой отправке сообщения автоматически подключается канал к аккаунту (если нужно) и получается `scope_id`
   - **Чат создается автоматически в AmoCRM при отправке первого сообщения** (не создается заявка!)
   - `session_id` сохраняется в localStorage

2. **Отправка сообщений:**
   - Сообщения от посетителя отправляются через `chatApi.sendMessage()`
   - Сообщения отправляются в AmoCRM через Chat API (`/v2/origin/custom/{scope_id}`) если `AMOCRM_CHAT_SCOPE_ID` настроен
   - Если `scope_id` не указан, система автоматически использует заметки (message_in/message_out) как fallback
   - Чат отображается в AmoCRM как отдельный канал (не как заявка/сделка)

3. **Получение сообщений:**
   - Сообщения от оператора в AmoCRM приходят через webhook на бэкенд
   - Для получения новых сообщений вызывайте `chatApi.getSession(sessionId)` периодически (каждые 2-3 секунды)
   - При получении сессии автоматически синхронизируются новые сообщения из AmoCRM

**Важно:** Чат работает через Chat API и отображается в AmoCRM как отдельный канал чата, а не как заявка/сделка.

## Пример использования в компоненте

Текущая реализация находится в `src/components/ChatWidget.tsx`. Основные моменты:

1. **Инициализация сессии с формой для ввода данных:**
```typescript
// Состояние для данных посетителя
const [visitorData, setVisitorData] = useState({
  phone: '',
  name: '',
  email: '',
});
const [showVisitorForm, setShowVisitorForm] = useState(false);

// Проверяем сохраненную сессию
const checkExistingSession = async () => {
  const savedSessionId = chatStorage.getSessionId();
  
  if (savedSessionId) {
    // Проверяем, существует ли сессия
    const response = await chatApi.getSession(savedSessionId);
    if (response.success && response.data) {
      setSessionId(savedSessionId);
      loadMessagesFromSession(response.data);
      return;
    }
  }
  
  // Если нет сохраненной сессии, показываем форму для ввода данных
  setShowVisitorForm(true);
};

// Создание сессии с данными посетителя
const handleSubmitVisitorForm = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // Валидация: телефон обязателен
  if (!visitorData.phone.trim()) {
    setFormError('Пожалуйста, укажите номер телефона');
    return;
  }
  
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
    setShowVisitorForm(false);
  }
};
```

2. **Polling для обновления сообщений:**
```typescript
useEffect(() => {
  if (isOpen && sessionId) {
    loadMessages();
    // Обновляем сообщения каждые 2 секунды
    const interval = setInterval(() => {
      loadMessages();
    }, 2000);
    
    return () => clearInterval(interval);
  }
}, [isOpen, sessionId]);
```

3. **Отправка сообщения:**
```typescript
const handleSendMessage = async () => {
  const response = await chatApi.sendMessage({
    session_id: sessionId,
    text: inputValue,
    message_type: 'visitor',
    sender_name: visitorData.name.trim() || 'Посетитель'
  });
  
  if (response.success && response.data) {
    // Сообщение успешно отправлено
    // Обновляем список сообщений
    setTimeout(() => {
      loadMessages();
    }, 1000);
  }
};
```

## Типы данных

Все типы определены в `src/utils/api.ts`:

```typescript
// Сессия чата
interface ChatSession {
  id: number;
  session_id: string;
  visitor_name?: string;
  visitor_email?: string;
  visitor_phone?: string;
  amocrm_contact_id?: number;
  amocrm_lead_id?: number;
  amocrm_chat_id?: string;
  amocrm_synced: boolean;
  is_active: boolean;
  messages: ChatMessage[];
  messages_count: number;
  created_at: string;
  updated_at: string;
}

// Сообщение
interface ChatMessage {
  id: number;
  session: number;
  message_type: 'visitor' | 'operator' | 'system';
  text: string;
  sender_name?: string;
  amocrm_synced: boolean;
  created_at: string;
}

// Ответ API
interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
}
```

## Troubleshooting

### Чат не создается в AmoCRM

- Проверьте, что `VITE_API_BASE_URL` указан в `.env`
- Проверьте, что бэкенд запущен и доступен
- Проверьте консоль браузера на наличие ошибок CORS
- Убедитесь, что бэкенд настроен правильно (см. инструкцию для бэкенда)
- Проверьте, что `AMOCRM_CHAT_CHANNEL_ID` указан в `.env` на бэкенде
- Проверьте, что `AMOCRM_ENABLED=True` на бэкенде
- Проверьте логи на наличие ошибок
- **Важно:** Если `AMOCRM_CHAT_SCOPE_ID` не указан, система использует fallback на заметки (message_in/message_out), что также работает

### Сообщения не отправляются через Chat API

- Проверьте, что `AMOCRM_CHAT_SCOPE_ID` указан в `.env` на бэкенде
- Если `scope_id` не указан, система автоматически использует заметки (message_in/message_out)
- Проверьте, что `AMOCRM_CHAT_CHANNEL_SECRET` указан правильно
- Проверьте логи на наличие ошибок авторизации
- Проверьте, что `session_id` сохранен и валиден
- Проверьте консоль браузера на наличие ошибок
- Убедитесь, что бэкенд доступен и отвечает

### Сообщения не синхронизируются

- Убедитесь, что webhook настроен в AmoCRM
- Проверьте, что URL webhook доступен извне (не localhost)
- Проверьте логи на наличие ошибок
- Если используется fallback на заметки, проверьте метод `get_notes_from_lead` на бэкенде

### Сообщения от оператора не приходят

- Проверьте настройки webhook в AmoCRM
- Убедитесь, что webhook URL правильный и доступен
- Проверьте логи на наличие запросов к webhook
- Убедитесь, что polling работает (вызовы `getSession` каждые 2-3 секунды)

### Ошибка 404 при отправке сообщений

- Если используется Chat API, проверьте правильность `scope_id`
- Если `scope_id` не указан, система автоматически использует заметки
- Проверьте, что метод `add_message_to_lead` работает корректно (используется как fallback)

### CORS ошибки

Если возникают CORS ошибки, убедитесь, что бэкенд настроен для работы с вашим фронтендом:

- Добавьте ваш домен в `CORS_ALLOWED_ORIGINS` на бэкенде
- Для разработки можно использовать `CORS_ALLOW_ALL_ORIGINS=True`

### Ошибка валидации при создании сессии

- Убедитесь, что передается хотя бы одно поле: `visitor_name`, `visitor_email` или `visitor_phone`
- На фронтенде форма запрашивает номер телефона перед созданием сессии

## Дополнительные возможности

### Сбор данных пользователя перед началом чата

Вы можете улучшить UX, собирая данные пользователя (имя, email, телефон) перед созданием сессии:

```typescript
// Пример формы для сбора данных
const [visitorData, setVisitorData] = useState({
  name: '',
  email: '',
  phone: ''
});

const createSessionWithData = async () => {
  const response = await chatApi.createSession({
    visitor_name: visitorData.name,
    visitor_email: visitorData.email,
    visitor_phone: visitorData.phone
  });
  
  // ... обработка ответа
};
```

Это позволит сразу создать контакт в AmoCRM с полными данными.

### Обновление данных сессии

Если пользователь хочет указать свои данные после начала чата:

```typescript
const updateVisitorData = async () => {
  const response = await chatApi.updateSession(sessionId, {
    visitor_name: 'Иван Иванов',
    visitor_email: 'ivan@example.com',
    visitor_phone: '+7 (999) 123-45-67'
  });
};
```

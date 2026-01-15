// API конфигурация
// Можно изменить через переменную окружения или конфиг
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Типы для API
export interface ConsultationRequest {
  name: string;
  email: string;
  phone: string;
  service: string;
  company?: string;
  description?: string;
}

export interface ConsultationResponse {
  success: boolean;
  message: string;
  data?: {
    id: number;
    name: string;
    company?: string;
    email: string;
    phone: string;
    service: string;
    description?: string;
    amocrm_lead_id?: number;
    amocrm_contact_id?: number;
    amocrm_synced: boolean;
    amocrm_sync_error?: string | null;
    created_at: string;
    updated_at: string;
  };
  errors?: Record<string, string[]>;
}

export interface ChatSession {
  id: number;
  session_id: string;
  visitor_name?: string;
  visitor_email?: string;
  visitor_phone?: string;
  amocrm_contact_id?: number;
  amocrm_lead_id?: number;
  amocrm_synced: boolean;
  is_active: boolean;
  messages: ChatMessage[];
  messages_count: number;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: number;
  session: number;
  message_type: 'visitor' | 'operator' | 'system';
  text: string;
  sender_name?: string;
  amocrm_synced: boolean;
  created_at: string;
}

export interface ChatSessionCreateRequest {
  session_id?: string;
  visitor_name?: string;
  visitor_email?: string;
  visitor_phone?: string;
}

export interface ChatSessionUpdateRequest {
  visitor_name?: string;
  visitor_email?: string;
  visitor_phone?: string;
}

export interface ChatMessageRequest {
  session_id: string;
  text: string;
  message_type?: 'visitor' | 'operator' | 'system';
  sender_name?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string[]>;
  count?: number;
}

// Типы для калькулятора переводов
export interface TransferCalculatorRequest {
  amount: number;
  from_currency: string;
  to_currency: string;
  from_country: string;
  to_country: string;
  payment_purpose: string;
  email: string;
}

export interface TransferRequest {
  amount: number;
  from_currency: string;
  to_currency: string;
  from_country: string;
  to_country: string;
  payment_purpose: string;
  email: string;
}

export interface TransferRequestResponse {
  success: boolean;
  message: string;
  data?: any;
}

export interface CountryCalculation {
  country: string;
  exchange_rate: string;
  amount_to_receive: string;
  commission: string;
  total_to_pay: string;
}

export interface TransferCalculatorResponse {
  success: boolean;
  message: string;
  data: {
    all_countries: CountryCalculation[];
    selected_country?: string;
  };
}

// Общая функция для API запросов
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    console.log('API Request:', url, options.method || 'GET', options.body);
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    // Проверяем, есть ли тело ответа
    let data: any;
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('application/json')) {
      try {
        data = await response.json();
      } catch (jsonError) {
        console.error('Failed to parse JSON response:', jsonError);
        const text = await response.text();
        console.error('Response text:', text);
        throw new Error(`Failed to parse response: ${text}`);
      }
    } else {
      const text = await response.text();
      console.error('Non-JSON response:', text);
      throw new Error(`Unexpected response format: ${text}`);
    }

    console.log('API Response:', response.status, data);

    // Если ответ не OK, но это валидационная ошибка (400) с success: false, возвращаем данные
    if (!response.ok) {
      // Для ошибок валидации (400) возвращаем данные, чтобы можно было обработать errors
      if (response.status === 400 && data && typeof data === 'object' && 'success' in data) {
        return data as ApiResponse<T>;
      }
      // Для других ошибок выбрасываем исключение
      throw new Error(data.message || data.error || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    // Если это уже наш Error, пробрасываем дальше
    if (error instanceof Error) {
      throw error;
    }
    // Иначе оборачиваем в Error
    throw new Error(`Network error: ${String(error)}`);
  }
}

// API для заявок на консультацию
export const consultationsApi = {
  // Создание заявки
  create: async (data: ConsultationRequest): Promise<ConsultationResponse> => {
    const response = await apiRequest<ConsultationResponse['data']>('/consultations/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    // Приводим к типу ConsultationResponse
    return response as ConsultationResponse;
  },

  // Получение списка заявок
  list: async (): Promise<ApiResponse<ConsultationResponse['data'][]>> => {
    return apiRequest<ConsultationResponse['data'][]>('/consultations/list/');
  },

  // Получение конкретной заявки
  get: async (id: number): Promise<ApiResponse<ConsultationResponse['data']>> => {
    return apiRequest<ConsultationResponse['data']>(`/consultations/${id}/`);
  },
};

// API для чата
export const chatApi = {
  // Создание сессии чата
  createSession: async (
    data: ChatSessionCreateRequest = {}
  ): Promise<ApiResponse<ChatSession>> => {
    return apiRequest<ChatSession>('/chat/sessions/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Получение сессии со всеми сообщениями
  getSession: async (sessionId: string): Promise<ApiResponse<ChatSession>> => {
    return apiRequest<ChatSession>(`/chat/sessions/${sessionId}/`);
  },

  // Обновление сессии
  updateSession: async (
    sessionId: string,
    data: ChatSessionUpdateRequest
  ): Promise<ApiResponse<ChatSession>> => {
    return apiRequest<ChatSession>(`/chat/sessions/${sessionId}/update/`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Отправка сообщения
  sendMessage: async (data: ChatMessageRequest): Promise<ApiResponse<ChatMessage>> => {
    return apiRequest<ChatMessage>('/chat/messages/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Получение списка всех сессий
  listSessions: async (): Promise<ApiResponse<ChatSession[]>> => {
    return apiRequest<ChatSession[]>('/chat/sessions/list/');
  },
};

// Утилита для работы с session_id в localStorage
export const chatStorage = {
  getSessionId: (): string | null => {
    return localStorage.getItem('chatSessionId');
  },

  setSessionId: (sessionId: string): void => {
    localStorage.setItem('chatSessionId', sessionId);
  },

  clearSessionId: (): void => {
    localStorage.removeItem('chatSessionId');
  },
};

// API для калькулятора переводов
export const transferCalculatorApi = {
  calculate: async (data: TransferCalculatorRequest): Promise<TransferCalculatorResponse> => {
    const response = await apiRequest<any>('/calculator/transfer/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    // Преобразуем ответ к нужному формату
    // Структура ответа: { success, message, data: { all_countries: [...], selected_country: "..." } }
    if (response.success) {
      return {
        success: response.success,
        message: response.message || 'Расчет выполнен успешно',
        data: response.data || {
          all_countries: [],
          selected_country: undefined,
        },
      } as TransferCalculatorResponse;
    }
    
    throw new Error(response.message || 'Ошибка при расчете');
  },

  // Отправка заявки на перевод
  submitRequest: async (data: TransferRequest): Promise<TransferRequestResponse> => {
    const response = await apiRequest<any>('/transfer/request/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    if (response.success) {
      return {
        success: response.success,
        message: response.message || 'Заявка успешно отправлена',
        data: response.data,
      } as TransferRequestResponse;
    }
    
    throw new Error(response.message || 'Ошибка при отправке заявки');
  },
};

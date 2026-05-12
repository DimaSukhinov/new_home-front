import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiFile = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

// Добавляем токен к каждому запросу, если он есть
interface UserStorage {
  state: {
    authToken?: string;
    userId?: number;
  };
}

api.interceptors.request.use((config) => {
  if (typeof window === 'undefined') return config;

  try {
    const storage = localStorage.getItem('user-storage');
    if (!storage) return config;

    const parsed: UserStorage = JSON.parse(storage);
    const token = parsed.state?.authToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error('Failed to parse user-storage:', error);
  }

  return config;
});

// Обработка ошибок авторизации
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       // Перенаправляем на страницу входа или обновляем токен
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

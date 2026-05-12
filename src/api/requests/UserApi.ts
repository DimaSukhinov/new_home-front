import {api} from "@/api/api";
import axios, {AxiosError} from "axios";
import {
  GetUserDataResponse,
  LoginResponse, RegisterFormValues, RegisterResponse, VerifyEmailResponse
} from "@/types/UserType";

// Получение данных пользователя по id
export const getUserDataById = async (userId: number) => {
  const res = await api.get<GetUserDataResponse>(`/user/${userId}`);

  return res.data;
};

// Регистрация пользователя
export const registerUser = async (
  userData: RegisterFormValues
): Promise<RegisterResponse> => {
  try {
    const response = await api.post<RegisterResponse>('/auth/register', userData);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.error ||
        'Registration failed. Please try again.'
      );
    }
    throw new Error('An unexpected error occurred');
  }
};

// Подтверждение email
export const verifyEmail = async (
  userId: number,
  code: string
): Promise<VerifyEmailResponse> => {
  try {
    const response = await api.post<VerifyEmailResponse>('/auth/verify-email', {
      userId,
      code
    });
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw error.response?.data || {
        error: 'Email verification failed'
      };
    }
    throw new Error('Unknown error occurred');
  }
};

// Авторизация
export const loginUser = async (credentials: {
  email: string;
  password: string;
}): Promise<LoginResponse> => {
  try {
    const {data} = await api.post<LoginResponse>('/auth/login', credentials);

    if (!data.token) throw new Error('No token received');

    api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;

    return data;
  } catch (error) {
    if (error instanceof AxiosError) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
    throw new Error('Unknown login error');
  }
};

// Запрос на сброс пароля
export const forgotPassword = async (email: string) => {
  try {
    const response = await api.post('/auth/forgot-password', {email});
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Подтверждение кода сброса
export const verifyResetCode = async (userId: number, code: string) => {
  try {
    const response = await api.post('/auth/verify-reset-code', {userId, code});
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Сброс пароля
export const resetPassword = async (tempToken: string, newPassword: string) => {
  try {
    const response = await api.post('/auth/reset-password', {tempToken, newPassword});
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

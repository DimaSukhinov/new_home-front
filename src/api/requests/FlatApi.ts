import {api} from "@/api/api";
import {Flat} from "@/types/flatStoreType";
import {FlatType} from "@/types/FlatType";
import {FavoriteCheckResponse} from "@/types/UserType";

// Получение всех квартир
export const getAllFlats = async () => {
  const res = await api.get<{ data: FlatType [] }>(`/flats`);
  return res.data;
};

// Создание новой квартиры
export const createFlat = async (flat: Flat, userId: number) => {
  const generateFlatSlug = (userId: number): string => {
    const randomDigits = Array.from({length: 10}, () =>
      Math.floor(Math.random() * 10)
    ).join('');
    return `flat_${randomDigits}_${userId}`;
  }

  try {
    const response = await api.post(
      `/flats`,
      {
        ...flat,
        slug: generateFlatSlug(userId),
        userId: userId,
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error creating flat:', error);
    throw error;
  }
};

// Получение квартиры по slug
export const getFlatBySlug = async (slug: string) => {
  const res = await api.get(`/flats/${slug}`);

  return res.data;
};

// Добавление в избранное
export const addToFavorites = async (
  payload: { flatId: number }
): Promise<Flat> => {
  const {data} = await api.post<Flat>('/user/favorites', payload);
  return data;
};

// Удаление из избранного
export const removeFromFavorites = async (
  flatId: number
): Promise<{ success: boolean; flatId: number }> => {
  const {data} = await api.delete(`/user/favorites/${flatId}`);
  return data;
};

// Проверка в избранном или нет
export const checkIsFavorite = async (
  userId: number, flatId: number
): Promise<FavoriteCheckResponse> => {
  const {data} = await api.get<FavoriteCheckResponse>(
    `/user/${userId}/favorites/${flatId}`
  );
  return data;
};

import {api} from "../api";
import {BlogPost, FavouritePostAction} from "@/types/BlogType";

// Получение всех постов (с фильтрацией по section)
export const fetchBlogPosts = async (section?: string): Promise<BlogPost[]> => {
  const params = section ? {section} : {};
  const {data} = await api.get<BlogPost[]>('/blog', {params});
  return data;
};

// Получение поста по slug
export const fetchBlogPostBySlug = async (slug: string, userId?: number): Promise<BlogPost> => {
  const params = userId ? {userId} : {};
  const {data} = await api.get<BlogPost>(`/blog/${slug}`, {params});
  return data;
};

// Создание поста
export const createBlogPost = async (postData: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt' | 'slug'>): Promise<BlogPost> => {
  const {data} = await api.post<BlogPost>('/blog', postData);
  return data;
};

// Получение избранных постов пользователя
export const fetchUserFavouritePosts = async (userId: number): Promise<BlogPost[]> => {
  const {data} = await api.get<BlogPost[]>(`/blog/favourites/${userId}`);
  return data;
};

// Добавление поста в избранное
export const addToFavourites = async (action: FavouritePostAction): Promise<void> => {
  await api.post('/blog/favourites', action);
};

// Удаление поста из избранного
export const removeFromFavourites = async (userId: number, postId: number): Promise<void> => {
  await api.delete(`/blog/favourites/${userId}/${postId}`);
};

// Проверка, добавлен ли пост в избранное
export const checkIsFavourite = async (userId: number, postId: number): Promise<boolean> => {
  const {data} = await api.get<{
    isFavourite: boolean
  }>(`/blog/is-favourite/${userId}/${postId}`);
  return data.isFavourite;
};

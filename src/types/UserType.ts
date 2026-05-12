import {FlatType} from "@/types/FlatType";

export type RegisterFormValues = {
  email: string;
  phoneNumber: string;
  password: string;
  name: string;
  surname?: string;
  userType: string;
};

export type RegisterResponse = {
  message: string;
  userId: number;
};

export interface VerifyEmailResponse {
  message: string;
  token?: string;
  user?: {
    id: number;
    email: string;
    isVerified: boolean;
  };
}

export interface LoginResponse {
  token: string;
  message: string;
  userId: number;
}

export interface GetUserDataResponse {
  id: number;
  name: string;
  surname?: string;
  phoneNumber: string;
  email: string;
  isAdmin: boolean;
  flats: FlatType[];
  favouriteFlats: { flat: FlatType }[];
}

export interface FavoriteCheckResponse {
  isFavorite: boolean;
  favoriteId?: number;
  addedAt?: string;
}

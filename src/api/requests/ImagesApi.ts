import {ImagesType} from "@/types/FlatType";
import {api, apiFile} from "@/api/api";

export interface UploadImageResponse {
  images: ImagesType[];
  count: number;
}

export interface UploadServerImageRespones {
  success: boolean;
  message: string;
  images: string[];
}

// Загрузить изображения на сервер
export const uploadImages = async (files: File[]): Promise<UploadServerImageRespones> => {
  const formData = new FormData();
  files.forEach(file => {
    formData.append('images', file);
  });

  try {
    const response = await apiFile.post<UploadServerImageRespones>(
      `/upload/temp-images`,
      formData
    );
    return response.data;
  } catch (error) {
    console.error('Error uploading images:', error);
    throw error;
  }
};

// Получить все изображения квартиры
export const getFlatImages = async (flatId: number): Promise<ImagesType[]> => {
  try {
    const response = await api.get<ImagesType[]>(`/upload/${flatId}/images`);
    return response.data;
  } catch (error) {
    console.error('Error fetching flat images:', error);
    throw error;
  }
};

// Загрузить изображения по flatId
export const uploadFlatImages = async (
  flatId: number,
  files: File[]
): Promise<UploadImageResponse> => {
  const formData = new FormData();
  files.forEach(file => {
    formData.append('flat_images', file);
  });
  formData.append('flatId', flatId.toString());

  try {
    const response = await apiFile.post<UploadImageResponse>(
      `/upload/${flatId}/images`,
      formData
    );
    return response.data;
  } catch (error) {
    console.error('Error uploading images:', error);
    throw error;
  }
};

// Удалить изображение
export const deleteImage = async (imageId: number): Promise<void> => {
  try {
    await api.delete(`/images/${imageId}`);
  } catch (error) {
    console.error('Error deleting image:', error);
    throw error;
  }
};

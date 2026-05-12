import {useState, useEffect, useCallback} from 'react';
import {getUserDataById} from "@/api/requests/UserApi";
import {useUserStore} from "@/store/userStore";
import {GetUserDataResponse} from "@/types/UserType";
import {
  addToFavorites, checkIsFavorite, removeFromFavorites
} from "@/api/requests/FlatApi";

export const useProfile = () => {
  const {userId} = useUserStore();
  const [user, setUser] = useState<GetUserDataResponse | null>(null);

  const loadUser = useCallback(async (id: number) => {
    const userData = await getUserDataById(id);
    setUser(userData);
  }, []);

  useEffect(() => {
    if (userId) {
      loadUser(userId);
    }
  }, [userId, loadUser]);

  const toggleFavourite = async (flatId: number, isFavourite: boolean) => {
    if (!userId) return false;

    if (isFavourite) {
      await removeFromFavorites(flatId);
    } else {
      await addToFavorites({flatId});
    }
    return !isFavourite;
  };

  const checkFavorite = useCallback(async (flatId: number) => {
    if (!userId) return false;
    try {
      return await checkIsFavorite(userId, flatId).then(res => res.isFavorite);
    } catch (error) {
      console.error('Error checking favorite:', error);
      return false;
    }
  }, [userId]);

  return {user, loadUser, checkFavorite, toggleFavourite,};
};

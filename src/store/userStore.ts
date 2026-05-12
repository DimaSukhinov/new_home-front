import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';

type UserState = {
  authToken: string | null;
  userId: number | null;
  setAuthData: (userId: number, authToken: string) => void;
  clearAuthData: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      authToken: null,
      userId: null,
      setAuthData: (userId, authToken) => set({userId, authToken}),
      clearAuthData: () => set({authToken: null, userId: null}),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
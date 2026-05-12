import React, {useEffect, useState} from 'react';
import {
  ProfilePersonal
} from "@/components/AppProfilePage/components/ProfilePersonal";
import {ProfileObjects} from "@/components/AppProfilePage/components/ProfileObjects";
import {
  ProfileFavourites
} from "@/components/AppProfilePage/components/ProfileFavourites";
import {ProfilePassword} from "@/components/AppProfilePage/components/ProfilePassword";
import {Tabs} from 'antd';
import {useUserStore} from "@/store/userStore";
import {useRouter, useSearchParams} from 'next/navigation';
import {useProfile} from "@/hooks/useProfile";
import {AdminPanel} from "@/components/AppProfilePage/components/AdminPanel/AdminPanel";
import {ProfileOrders} from "@/components/AppProfilePage/components/ProfileOrders";

export type ProfileTabsType = 'admin' | 'account' | 'my-objects'
  | 'favourites' | 'my-orders' | 'password' | 'exit';

type ProfileMenuElsType = {
  key: ProfileTabsType;
  label: string;
  children: React.ReactNode;
};

export const AppProfilePage = () => {
  const {user} = useProfile();
  const {clearAuthData} = useUserStore();
  const router = useRouter();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get('tab') as ProfileTabsType;
  const [activeTab, setActiveTab] = useState<ProfileTabsType>(tabParam || 'account');

  useEffect(() => {
    if (!tabParam) {
      router.replace('/profile?tab=account');
    }
  }, [tabParam, router]);

  const handleLogout = (key: string) => {
    if (key === 'exit') {
      clearAuthData();
      router.push('/');
    } else {
      router.push(`/profile?tab=${key}`);
      setActiveTab(key as ProfileTabsType);
    }
  };

  const adminMenu: ProfileMenuElsType[] = user?.isAdmin ? [{
    key: 'admin',
    label: 'Панель администратора',
    children: <AdminPanel/>,
  }] : [];

  const ProfileMenuEls: ProfileMenuElsType[] = [
    ...adminMenu,
    {
      key: 'account',
      label: 'Личные данные',
      children: user && <ProfilePersonal surname={user.surname} email={user.email}
                                         phoneNumber={user.phoneNumber} name={user.name}/>
    },
    {
      key: 'my-objects',
      label: 'Мои объявления',
      children: user && <ProfileObjects flats={user.flats}/>
    },
    {
      key: 'favourites',
      label: 'Избранное',
      children: user && <ProfileFavourites
        favouriteSlugs={user.favouriteFlats.map(flat => flat.flat.slug)}/>
    },
    {
      key: 'my-orders',
      label: 'Мои заказы',
      children: <ProfileOrders/>
    },
    {key: 'password', label: 'Смена пароля', children: <ProfilePassword/>},
    {key: 'exit', label: 'Выйти', children: <></>},
  ];

  return (
    <Tabs
      size='large'
      tabPosition='left'
      items={ProfileMenuEls}
      activeKey={activeTab}
      onTabClick={handleLogout}
    />
  );
};

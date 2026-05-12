import React, {useEffect, useState} from 'react';
import {Tabs} from "antd";
import {
  AdminComplaints
} from "@/components/AppProfilePage/components/AdminPanel/AdminComplaints";
import {OrdersTable} from "@/components/AppProfilePage/components/AdminPanel/AdminOrders";
import {useRouter, useSearchParams} from "next/navigation";
import {ProfileTabsType} from "@/components/AppProfilePage";

export type AdminTabKeys = 'complaints' | 'services';

type AdminMenuElsType = {
  key: AdminTabKeys;
  label: string;
  children: React.ReactNode;
};

export const AdminPanel = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get('tab') as ProfileTabsType;
  const adminParam = searchParams.get('admin') as AdminTabKeys;
  const [activeTab, setActiveTab] = useState<AdminTabKeys>(adminParam || 'complaints');

  useEffect(() => {
    if (tabParam === 'admin') {
      if (!adminParam) {
        router.replace('/profile?tab=admin&admin=complaints');
      }
    }
  }, [adminParam, router, tabParam]);

  const handleClick = (key: string) => {
    router.push(`/profile?tab=admin&admin=${key}`);
    setActiveTab(key as AdminTabKeys);
  };

  const AdminMenuEls: AdminMenuElsType[] = [
    {key: 'complaints', label: 'Жалобы', children: <AdminComplaints/>},
    {key: 'services', label: 'Сервисы', children: <OrdersTable/>},
  ];

  return (
    <Tabs
      size='large'
      tabPosition='top'
      activeKey={activeTab}
      items={AdminMenuEls}
      onTabClick={handleClick}
    />
  )
};

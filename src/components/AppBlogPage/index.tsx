import React, {useEffect, useState} from 'react';
import {Tabs, TabsProps} from "antd";
import {SavedTab} from "@/components/AppBlogPage/components/tabs/SavedTab";
import {MainTab} from "@/components/AppBlogPage/components/tabs/MainTab";
import {EstateTab} from "@/components/AppBlogPage/components/tabs/EstateTab";
import {HomeComfortTab} from "@/components/AppBlogPage/components/tabs/HomeComfortTab";
import {DesignTab} from "@/components/AppBlogPage/components/tabs/DesignTab";
import {useBlog} from "@/hooks/useBlog";
import {BlogPost} from '@/types/BlogType';
import {useRouter, useSearchParams} from "next/navigation";
import {useUserStore} from "@/store/userStore";

export const AppBlogPage = () => {
  const {userId} = useUserStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState<string>(tabParam || 'main');

  const {getPosts, getUserFavouritePosts} = useBlog();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [favoritePosts, setFavoritePosts] = useState<BlogPost[]>();

  useEffect(() => {
    if (!tabParam) {
      router.replace('/blog?tab=main');
    }
  }, [tabParam, router]);

  const onTabClick = (key: string) => {
    router.push(`/blog?tab=${key}`);
    setActiveTab(key);
  };

  useEffect(() => {
    getPosts().then(setPosts);
    getUserFavouritePosts().then(setFavoritePosts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const items: TabsProps['items'] = [
    {key: 'main', label: 'Главная', children: <MainTab posts={posts}/>,},
    {
      key: 'saved',
      label: 'Сохранённое',
      children: <SavedTab favoritePosts={favoritePosts}/>,
    },
    {key: 'estate', label: 'Недвижимость', children: <EstateTab posts={posts}/>,},
    {
      key: 'home-and-comfort',
      label: 'Дом и уют',
      children: <HomeComfortTab posts={posts}/>,
    },
    {
      key: 'design-and-renovation',
      label: 'Дизайн и ремонт',
      children: <DesignTab posts={posts}/>,
    },
  ];

  return (
    <Tabs
      activeKey={activeTab}
      size='large'
      items={items}
      onTabClick={onTabClick}
    />
  )
};

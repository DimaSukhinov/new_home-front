'use client'

import React from 'react';
import styles from './styles.module.css';
import {Avatar, Button} from 'antd';
import {HeartOutlined, NotificationOutlined, UserOutlined} from "@ant-design/icons";
import Link from "next/link";
import {useUserStore} from "@/store/userStore";
import Image from "next/image";

import Logo from '../../../public/logo.png';

export const AppHeader = () => {
  const {userId} = useUserStore();

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.links}>
          <Link href="/">
            <Image src={Logo} priority height={57} alt='logo'/>
          </Link>
          <Link href="/rent">
            <span style={{cursor: 'pointer'}}>Аренда</span>
          </Link>
          <Link href="/services">
            <span style={{cursor: 'pointer'}}>Услуги</span>
          </Link>
          <Link href="/blog">
            <span style={{cursor: 'pointer'}}>Журнал</span>
          </Link>
        </div>
        <div className={styles.utilities}>
          <div className={styles.icons}>
            <Link href='/profile?tab=favourites'>
              <HeartOutlined/>
            </Link>
            <Link href='/profile?tab=my-objects'>
              <NotificationOutlined/>
            </Link>
          </div>
          <div className={styles.buttons}>
            <Button type="primary" href='/create'>Подать объявление</Button>
            {userId ? <Link href="/profile">
                <Avatar size="default" icon={<UserOutlined/>}/>
              </Link> :
              <Button href='/login'>Войти</Button>}
          </div>
        </div>
      </div>
    </div>
  );
};

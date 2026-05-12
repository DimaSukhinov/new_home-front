import React from 'react';
import styles from './styles.module.css';
import {Button} from 'antd';
import Image from "next/image";

import AdImage from '../../../public/Ad.jpg';

export const AppAdBanner = () => {
  return (
    <div className={styles.adBannerContainer}>
      <div className={styles.adBannerWrapper}>
        <h2>Бытовые услуги для вашего дома</h2>
        <div>Клининг, ремонт, помощь с переездом и наши другие сервисы</div>
        <Button href={'/services'} type='primary' size='large'>Воспользоваться</Button>
      </div>
      <div>
        <Image src={AdImage} width={500} alt='AdImage'/>
      </div>
    </div>
  )
};

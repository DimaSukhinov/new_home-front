import React from 'react';
import styles from '../styles.module.css';
import {Divider} from "antd";
import {AppBigFlatCard} from "@/components/AppBigFlatCard";
import {FlatType} from "@/types/FlatType";
import {AppResult} from "@/components/Common/AppResult";

type ObjectsPropsType = {
  flats: FlatType[];
};

export const ProfileObjects = ({flats}: ObjectsPropsType) => {
  return (
    <div>
      <h3>Мои объявления</h3>
      <Divider/>
      <div className={styles.favouritesHeader}>
        <div>Объявлений: {flats.length}</div>
      </div>
      {flats.length
        ? <div className={styles.profileObjectsFlats}>
          {flats.map((flat) => <AppBigFlatCard key={flat.id} {...flat} />)}
        </div>
        : <AppResult status='404' title='У вас нет действующих объявлений!'
                     subTitle='Вы можете бесплатно создать до 5 объявлений!'
                     buttonText='Подать объявление' href='/create'/>
      }
    </div>
  );
};

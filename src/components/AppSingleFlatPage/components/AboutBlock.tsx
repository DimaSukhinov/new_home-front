import React from 'react';
import styles from '../styles.module.css';
import {Block} from "@/components/AppSingleFlatPage/components/common/Block";
import {ParamsType} from "@/types/FlatType";

type AboutDataType = {
  title: string;
  data: string | number | boolean;
};

type AboutBlockPropsType = {
  parameters: ParamsType;
};

const AboutItems = ({data, title}: AboutDataType) => {
  return (
    <div className={styles.aboutItem}>
      <div>{title}</div>
      <div className={styles.dots} aria-hidden="true"/>
      <div>{data}</div>
    </div>
  )
};

export const AboutBlock = ({parameters}: AboutBlockPropsType) => {

  const AboutData: AboutDataType[] = [
    ...(parameters.rooms !== 0 ? [{title: 'Комнат', data: parameters.rooms}] : []),
    {title: 'Жилая', data: `${parameters.livingSquare} м²`,},
    {title: 'Этаж', data: parameters.floor,},
    {title: 'Залог', data: `${parameters.deposit} руб.`,},
    {title: 'Количество балконов', data: parameters.balconyNum,},
    {
      title: 'Коммунальные платежи',
      data: parameters.utilityBills ? 'Включены' : 'Не включены'
    },
    {title: 'Количество лифтов', data: parameters.liftNum,},
    {title: 'Площадь', data: `${parameters.square} м²`,},
    {title: 'Кухня', data: `${parameters.kitchenSquare} м²`,},
    {title: 'Предоплата', data: `${parameters.prepayment} руб.`,},
    {title: 'Мусоропровод', data: parameters.wasteChute ? 'Есть' : 'Нет',},
  ];

  return (
    <Block title='О квартире'>
      <div className={styles.aboutWrapper}>
        <div className={styles.aboutBlock}>
          {AboutData.slice(0, 6).map((i) => (
            <AboutItems key={i.title} title={i.title} data={i.data}/>
          ))}
        </div>
        <div className={styles.aboutBlock}>
          {AboutData.slice(6, 11).map((i) => (
            <AboutItems key={i.title} title={i.title} data={i.data}/>
          ))}
        </div>
      </div>
    </Block>
  )
};

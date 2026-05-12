import React from 'react';
import styles from '../styles.module.css';
import {Block} from "@/components/AppSingleFlatPage/components/common/Block";

type FacilitiesBlockPropsType = {
  facilities: {
    id: number;
    name: string;
  }[];
};

export const FacilitiesBlock = ({facilities}: FacilitiesBlockPropsType) => {
  return (
    <Block title='Удобства и условия'>
      <div className={styles.facilitiesWrapper}>
        {facilities.map((item) => (
          <div key={item.id} className={styles.FacilitiesEl}>{item.name}</div>))}
      </div>
    </Block>
  )
};

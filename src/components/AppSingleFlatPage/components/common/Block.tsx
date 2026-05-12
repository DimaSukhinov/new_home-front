import React from 'react';
import styles from '../../styles.module.css';

type BlockPropsType = {
  children: React.ReactNode;
  title?: string;
};

export const Block = ({children, title}: BlockPropsType) => {

  return <div className={styles.block}>
    {title && <h3>{title}</h3>}
    {children}
  </div>
};

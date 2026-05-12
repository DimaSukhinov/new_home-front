import React from "react";
import styles from './styles.module.css';

type AppBlockTitleProps = {
  title: string;
}

export const AppBlockTitle = ({title}: AppBlockTitleProps) => {
  return <div className={styles.title}>
    <span>{title}</span>
  </div>
};

import React from 'react';
import styles from '../styles.module.css';
import {MailOutlined} from "@ant-design/icons";
import {Button, Input} from "antd";

export const MailingBlog = () => {
  return (
    <div className={styles.mailingWrapper}>
      <div className={styles.mailingLeft}>
        <MailOutlined/>
        <div>
          <div className={styles.mailingTitle}>Рассылка журнала</div>
          <div className={styles.mailingSubtitle}>Главные новости в одном письме!</div>
        </div>
      </div>
      <div className={styles.mailingRight}>
        <Input size='large' placeholder='Укажите ваш email'/>
        <Button type='primary' size='large'>Подписаться</Button>
      </div>
    </div>
  )
};

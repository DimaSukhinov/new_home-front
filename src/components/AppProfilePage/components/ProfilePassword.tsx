import React from 'react';
import styles from '../styles.module.css';
import {Button, Divider, Input} from 'antd';

export const ProfilePassword = () => {

  return (
    <div>
      <h3>Смена пароля</h3>
      <Divider/>
      <div className={styles.passwordWrapper}>
        <div className={styles.passwordInputBlock}>
          <span>Старый пароль</span>
          <Input.Password size='large' style={{width: '350px'}}/>
        </div>
        <div className={styles.passwordInputBlock}>
          <span>Новый пароль</span>
          <Input.Password size='large' style={{width: '350px'}}/>
        </div>
        <div className={styles.passwordInputBlock}>
          <span>Подтвердите пароль</span>
          <Input.Password size='large' style={{width: '350px'}}/>
        </div>
        <Button type='primary' size='large'>Изменить</Button>
      </div>
    </div>
  );
};

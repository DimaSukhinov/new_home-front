import React from 'react';
import styles from '../styles.module.css';
import {Button, Divider, Input, Switch} from "antd";

type PersonalPropsType = {
  name: string;
  surname?: string;
  phoneNumber: string;
  email: string;
};

export const ProfilePersonal = ({
                                  email, name, phoneNumber, surname
                                }: PersonalPropsType) => {

  const onChange = (checked: boolean) => {
    console.log(`switch to ${checked}`);
  };

  return (
    <div className={styles.personalWrapper}>
      <h3>Личные данные</h3>
      <Divider/>
      <div className={styles.personalNameBlock}>
        <div className={styles.personalNameWrapper}>
          <div>
            <span>Имя</span>
            <Input value={name} placeholder='Имя' size='large'/>
          </div>
          <div>
            <span>Фамилия</span>
            <Input value={surname ? surname : ''} placeholder='Фамилия' size='large'/>
          </div>
        </div>
        <Button type="primary" size='large'>Сохранить</Button>
      </div>
      <Divider/>
      <div className={styles.personalContactsBlock}>
        <div>
          <span>Email</span>
          <Input value={email} placeholder='email@example.com' size='large'/>
        </div>
        <div>
          <span>Номер телефона</span>
          <Input value={phoneNumber} placeholder='+375(__)___-__-__' size='large'/>
        </div>
      </div>
      <Divider/>
      <div className={styles.personalAgreement}>
        <Switch defaultChecked onChange={onChange}/>
        <div>Я принимаю условия <span>Пользовательского соглашения</span></div>
      </div>
    </div>
  );
};

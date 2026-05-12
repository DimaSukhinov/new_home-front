'use client'

import React, {useState} from 'react';
import styles from '../styles.module.css';
import {Avatar, Button, Space} from "antd";
import {PhoneOutlined} from "@ant-design/icons";
import {ParamsType, UserType} from "@/types/FlatType";
import {useMessage} from "@/hooks/useMessage";

type PriceBlockPropsType = {
  price: number;
  parameters: ParamsType;
  user: UserType;
};

export const PriceBlock = ({user, parameters, price}: PriceBlockPropsType) => {
  const [showPhone, setShowPhone] = useState(false);
  const {contextHolder, success} = useMessage();

  const handleShowPhone = () => {
    setShowPhone(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(user.phoneNumber);
    success('Номер телефона скопирован!');
  };

  return (
    <div className={styles.priceBlockWrapper}>
      {contextHolder}
      <span>Сдаётся {parameters.rooms === 0 ? 'студия' : `${parameters.rooms}-комн. квартира`}, {parameters.square} м²</span>
      <h2>{price} р./мес.</h2>
      <div className={styles.avatar}>
        <Avatar style={{backgroundColor: '#e1b89b'}}>
          {user.name.slice(0, 1)}
        </Avatar>
        <span>{user.name}</span>
      </div>
      <Space>
        {showPhone ? (
          <Button
            type='primary'
            size="large"
            style={{width: '300px'}}
            onClick={copyToClipboard}
          >
            {user.phoneNumber}
          </Button>
        ) : (
          <Button
            type="primary"
            size="large"
            icon={<PhoneOutlined/>}
            onClick={handleShowPhone}
            style={{width: '300px'}}
          >
            Показать телефон
          </Button>
        )}
      </Space>
    </div>
  )
};

'use client'

import React, {useState} from 'react';
import styles from '../styles.module.css'
import {Block} from "@/components/AppSingleFlatPage/components/common/Block";
import {Button} from 'antd';
import {DownOutlined, UpOutlined} from "@ant-design/icons";

type DescriptionBlockPropsType = {
  description: string;
};

export const DescriptionBlock = ({description}: DescriptionBlockPropsType) => {
  const [isOpened, setIsOpened] = useState<boolean>(false);

  const toggleDescription = () => {
    setIsOpened(!isOpened);
  };

  return (
    <Block title='Описание'>
      <div className={styles.descriptionBlock}>
        <div className={!isOpened ? styles.smallDescription : ''}>{description}</div>
        {description.split('\n').length > 5 && (
          <Button
            type="link"
            style={{padding: '0px'}}
            onClick={toggleDescription}
            icon={isOpened ? <UpOutlined/> : <DownOutlined/>}
          >
            {isOpened ? 'Скрыть' : 'Показать полностью'}
          </Button>
        )}
      </div>
    </Block>
  )
};

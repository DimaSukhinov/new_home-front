import React from 'react';
import styles from '../styles.module.css';
import {utilityBillsOptions} from "@/data/flatData";
import {Button, InputNumber} from "antd";
import {useFlatStore} from "@/store/flatStore";

export const CreateTerms = () => {
  const {flat, updateParameters, updateFlat} = useFlatStore();

  const handleNumberChange = (name: 'price' | 'deposit' | 'prepayment') => (value: number | null) => {
    if (value !== null) {
      if (name === 'price') {
        updateFlat({price: value});
      } else updateParameters({[name]: value});
    }
  };

  const handleOptionChange = (name: keyof typeof flat.parameters) => (value: unknown) => {
    updateParameters({[name]: value});
  };

  const isActive = (name: string, value: unknown) => {
    return flat.parameters[name as keyof typeof flat.parameters] === value;
  };

  return (
    <div className={styles.createParamsWrapper}>
      <div>
        <div className={styles.createParamsTitle}>Цена за месяц</div>
        <InputNumber
          min={1}
          max={10000}
          size='large'
          suffix='BYN'
          value={flat.price}
          onChange={handleNumberChange('price')}
        />
      </div>
      <div className={styles.createParamsBlock}>
        <div>
          <div className={styles.createParamsTitle}>Залог</div>
          <InputNumber
            min={1}
            max={10000}
            size='large'
            suffix='BYN'
            value={flat.parameters.deposit}
            onChange={handleNumberChange('deposit')}
          />
        </div>
        <div>
          <div className={styles.createParamsTitle}>Предоплата</div>
          <InputNumber
            min={1}
            max={10000}
            size='large'
            suffix='BYN'
            value={flat.parameters.prepayment}
            onChange={handleNumberChange('prepayment')}
          />
        </div>
      </div>
      <div>
        <div className={styles.createParamsTitle}>Коммунальные платежи</div>
        <div className={styles.buttonSelectGroup}>
          {utilityBillsOptions.map(option => (
            <Button
              key={option.label}
              type={isActive('utilityBills', option.value) ? 'primary' : 'default'}
              size='large'
              onClick={() => handleOptionChange('utilityBills')(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
};

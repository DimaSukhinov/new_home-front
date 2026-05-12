import React from 'react';
import styles from '../styles.module.css';
import {
  balconyOptions, liftOptions, renovationOptions, roomsOptions,
  toiletOptions, wasteChuteOptions
} from "@/data/flatData";
import {Button, InputNumber} from "antd";
import {useFlatStore} from "@/store/flatStore";

export const CreateParams = () => {
  const {flat, updateParameters} = useFlatStore();

  const handleNumberChange = (name: keyof typeof flat.parameters) => (value: number | null) => {
    if (value !== null) {
      updateParameters({[name]: value});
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
      {/* Количество комнат */}
      <div>
        <div className={styles.createParamsTitle}>Количество комнат</div>
        <div className={styles.buttonSelectGroup}>
          {roomsOptions.map(option => (
            <Button
              key={option.value}
              type={isActive('rooms', option.value) ? 'primary' : 'default'}
              size='large'
              onClick={() => handleOptionChange('rooms')(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Площади */}
      <div className={styles.createParamsBlock}>
        <div>
          <div className={styles.createParamsTitle}>Общая площадь</div>
          <InputNumber
            min={1}
            max={999}
            size='large'
            suffix='м²'
            value={flat.parameters.square}
            onChange={handleNumberChange('square')}
          />
        </div>
        <div>
          <div className={styles.createParamsTitle}>Жилая площадь</div>
          <InputNumber
            min={1}
            max={999}
            size='large'
            suffix='м²'
            value={flat.parameters.livingSquare}
            onChange={handleNumberChange('livingSquare')}
          />
        </div>
        <div>
          <div className={styles.createParamsTitle}>Кухня</div>
          <InputNumber
            min={1}
            max={999}
            size='large'
            suffix='м²'
            value={flat.parameters.kitchenSquare}
            onChange={handleNumberChange('kitchenSquare')}
          />
        </div>
      </div>

      {/* Этажи */}
      <div className={styles.createParamsBlock}>
        <div>
          <div className={styles.createParamsTitle}>Этаж</div>
          <InputNumber
            min={1}
            max={100}
            size='large'
            value={flat.parameters.floor}
            onChange={handleNumberChange('floor')}
          />
        </div>
        <div>
          <div className={styles.createParamsTitle}>Всего этажей</div>
          <InputNumber
            min={1}
            max={100}
            size='large'
            value={flat.parameters.maxFloor}
            onChange={handleNumberChange('maxFloor')}
          />
        </div>
      </div>

      {/* Ремонт */}
      <div>
        <div className={styles.createParamsTitle}>Ремонт</div>
        <div className={styles.buttonSelectGroup}>
          {renovationOptions.map(option => (
            <Button
              key={option.value}
              type={isActive('renovation', option.value) ? 'primary' : 'default'}
              size='large'
              onClick={() => handleOptionChange('renovation')(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Санузел */}
      <div>
        <div className={styles.createParamsTitle}>Санузел</div>
        <div className={styles.buttonSelectGroup}>
          {toiletOptions.map(option => (
            <Button
              key={option.value}
              type={isActive('toilet', option.value) ? 'primary' : 'default'}
              size='large'
              onClick={() => handleOptionChange('toilet')(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Балконы */}
      <div>
        <div className={styles.createParamsTitle}>Балконов / лоджий</div>
        <div className={styles.buttonSelectGroup}>
          {balconyOptions.map(option => (
            <Button
              key={option.value}
              type={isActive('balconyNum', option.value) ? 'primary' : 'default'}
              size='large'
              onClick={() => handleOptionChange('balconyNum')(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Лифты */}
      <div>
        <div className={styles.createParamsTitle}>Лифтов</div>
        <div className={styles.buttonSelectGroup}>
          {liftOptions.map(option => (
            <Button
              key={option.value}
              type={isActive('liftNum', option.value) ? 'primary' : 'default'}
              size='large'
              onClick={() => handleOptionChange('liftNum')(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Мусоропровод */}
      <div>
        <div className={styles.createParamsTitle}>Мусоропровод</div>
        <div className={styles.buttonSelectGroup}>
          {wasteChuteOptions.map(option => (
            <Button
              key={option.label}
              type={isActive('wasteChute', option.value) ? 'primary' : 'default'}
              size='large'
              onClick={() => handleOptionChange('wasteChute')(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
};
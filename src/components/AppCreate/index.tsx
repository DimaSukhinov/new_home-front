import React, {useState} from 'react';
import styles from './styles.module.css';
import {Button, Steps} from "antd";
import {useFlatStore} from "@/store/flatStore";
import {steps} from "@/components/AppCreate/components/CreateSteps";
import {createFlat} from "@/api/requests/FlatApi";
import {useRouter} from "next/navigation";
import {useMessage} from "@/hooks/useMessage";
import {useUserStore} from "@/store/userStore";

export const AppCreate = () => {
  const {flat, reset} = useFlatStore();
  const {userId} = useUserStore();
  const router = useRouter();
  const {contextHolder, success, error} = useMessage();

  const [current, setCurrent] = useState<number>(0);

  const next = () => {
    if (!steps[current].validate(flat)) {
      error('Заполните все обязательные поля!');
      return;
    }
    setCurrent(current + 1);
  };

  const prev = () => setCurrent(current - 1);

  const onChange = (value: number) => {
    if (value < current) {
      setCurrent(value);
    } else {
      const allStepsValid = Array.from(
        {length: value - current},
        (_, i) => current + i
      ).every((stepIndex) => steps[stepIndex].validate(flat));

      if (allStepsValid) {
        setCurrent(value);
      } else {
        error('Заполните все обязательные поля на промежуточных шагах!');
      }
    }
  };

  const onCreate = async () => {
    if (userId) {
      try {
        await createFlat(flat, userId);

        reset();
        router.push('/');
        success('Объявление опубликовано!');
      } catch (err) {
        console.error('Ошибка при создании квартиры:', err);
        error('Не удалось создать квартиру');
      }
    }
  };

  const items = steps.map((item) => ({key: item.title, title: item.title}));

  return (
    <div className={styles.stepsContainer}>
      {contextHolder}
      <div className={styles.stepsWrapper}>
        <div className={styles.createParamsLeft}>
          <Steps current={current} items={items} onChange={onChange}
                 direction="vertical"/>
          <div>
            {current < steps.length - 1 && (
              <Button
                type="primary"
                size='large'
                onClick={next}
                disabled={!steps[current].validate(flat)}
              >
                Дальше
              </Button>
            )}
            {current === steps.length - 1 && (
              <Button
                type="primary"
                size='large'
                onClick={() => {
                  onCreate();
                }}
                disabled={!steps[current].validate(flat)}
              >
                Опубликовать
              </Button>
            )}
            {current > 0 && (
              <Button style={{margin: '0 8px'}} size='large' onClick={prev}>
                Назад
              </Button>
            )}
          </div>
        </div>
        <div className={styles.stepsContent}>{steps[current].content}</div>
      </div>
    </div>
  )
};

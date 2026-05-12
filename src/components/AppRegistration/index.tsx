'use client'

import React from 'react';
import styles from './styles.module.css';
import {FormProps} from 'antd';
import {Button, Form, Input} from 'antd';
import {registerUser} from "@/api/requests/UserApi";
import {RegisterFormValues} from "@/types/UserType";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {useMessage} from "@/hooks/useMessage";

type FieldType = {
  email: string;
  name: string;
  phoneNumber: string;
  password: string;
  confirm: string;
};

export const AppRegistration = () => {
  const router = useRouter();
  const {contextHolder, success, error} = useMessage();

  const onFinish: FormProps<RegisterFormValues>['onFinish'] = async (values) => {
    try {
      const dataToSend = {
        ...values,
        userType: 'owner',
      };

      const response = await registerUser(dataToSend);

      success(response.message);
      router.push(`/verify-email?userId=${response.userId}`);
    } catch (err) {
      if (err instanceof Error) {
        error(err.message);
        console.error('Registration error:', err);
      }
    }
  };

  const onFinishFailed: FormProps<RegisterFormValues>['onFinishFailed'] = () => {
    error('Пожалуйста, заполните все обязательные поля правильно!');
  };

  return (
    <div className={styles.regContainer}>
      {contextHolder}
      <div className={styles.regWrapper}>
        <Link href='/'>
          <h1 className={styles.logo}>New Home</h1>
        </Link>
        <div className={styles.regTitle}>Регистрация</div>
        <div className={styles.regForm}>
          <Form
            name="basic"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            layout='vertical'
            className={styles.regForm}
          >

            {/*EMAIL*/}
            <Form.Item<FieldType>
              label="Email"
              name="email"
              rules={[
                {
                  type: 'email',
                  message: 'Введите настоящий email!',
                },
                {
                  required: true,
                  message: 'Введите адрес электронной почты!',
                },
              ]}
            >
              <Input size='large' placeholder='example@gmail.com'/>
            </Form.Item>

            {/*Phone number*/}
            <Form.Item<FieldType>
              label="Номер телефона"
              name="phoneNumber"
              rules={[{required: true, message: 'Введите ваш номер телефона!'}]}
            >
              <Input size='large' placeholder='+375 (11) 111-11-11'/>
            </Form.Item>

            {/*Name*/}
            <Form.Item<FieldType>
              label="Имя"
              name="name"
              rules={[{required: true, message: 'Введите ваше имя!'}]}
            >
              <Input size='large'/>
            </Form.Item>

            {/*Password*/}
            <Form.Item
              label="Пароль"
              name="password"
              rules={[
                {
                  required: true,
                  message: 'Введите ваш пароль!',
                },
              ]}
              hasFeedback
            >
              <Input.Password size='large'/>
            </Form.Item>

            {/*Confirm password*/}
            <Form.Item
              label="Подтверждение пароля"
              name="confirm"
              dependencies={['password']}
              hasFeedback
              rules={[
                {
                  required: true,
                  message: 'Подтвердите ваш пароль!',
                },
                ({getFieldValue}) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Пароль не совпадает!'));
                  },
                }),
              ]}
            >
              <Input.Password size='large'/>
            </Form.Item>

            <Form.Item label={null}>
              <Button type="primary" size='large' htmlType="submit">
                Зарегистрироваться
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  )
};

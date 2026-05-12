'use client'

import React, {useState} from 'react';
import styles from './styles.module.css';
import {LockOutlined, UserOutlined} from '@ant-design/icons';
import {Button, Form, Input} from 'antd';
import Link from "next/link";
import {useRouter} from 'next/navigation';
import {loginUser} from "@/api/requests/UserApi";
import {useMessage} from "@/hooks/useMessage";
import {useUserStore} from "@/store/userStore";

type FieldType = {
  email: string;
  password: string;
};

export const AppLogin = () => {
  const [form] = Form.useForm();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {contextHolder, success, error} = useMessage();
  const {setAuthData} = useUserStore();

  const onFinish = async (values: FieldType) => {
    try {
      setLoading(true);
      const response = await loginUser(values);

      setAuthData(response.userId, response.token);
      success('Успешный вход!');
      router.push('/');
    } catch (err: any) {
      console.error('Login error:', err);

      const errorMessage = err?.error?.message
        || err?.message
        || 'Неверный email или пароль';

      error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginWrapper}>
      {contextHolder}
      <Link href='/'>
        <h1 className={styles.logo}>Логотип</h1>
      </Link>
      <div className={styles.loginTitle}>Вход</div>
      <Form
        form={form}
        name="login"
        initialValues={{remember: true}}
        onFinish={onFinish}
        className={styles.loginForm}
      >
        <Form.Item
          name="email"
          rules={[
            {required: true, message: 'Введите ваш email!'},
            {type: 'email', message: 'Некорректный email'}
          ]}
        >
          <Input
            prefix={<UserOutlined/>}
            size="large"
            placeholder="Email"
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[
            {required: true, message: 'Введите ваш пароль!'},
            {min: 6, message: 'Минимум 6 символов'}
          ]}
          style={{marginBottom: 0}}
        >
          <Input.Password
            prefix={<LockOutlined/>}
            size="large"
            placeholder="Пароль"
          />
        </Form.Item>
        <Link href="/forgot-password">
          <div className={styles.forgotPass}>Забыли пароль?</div>
        </Link>
        <Form.Item>
          <Button
            block
            type="primary"
            size="large"
            htmlType="submit"
            loading={loading}
          >
            Войти
          </Button>
          или <Link href="/registration">
          <span className={styles.regNow}>Зарегистрироваться сейчас!</span>
        </Link>
        </Form.Item>
      </Form>
    </div>
  );
};
'use client'

import React from 'react';
import styles from './styles.module.css';
import {Button, Form, Input} from 'antd';
import type {FormProps} from 'antd';
import {verifyEmail} from "@/api/requests/UserApi";
import {useRouter} from "next/navigation";
import {useSearchParams} from "next/navigation";
import Link from "next/link";
import {useMessage} from "@/hooks/useMessage";
import {useUserStore} from "@/store/userStore";

type FieldType = {
  code: string;
};

export const AppVerifyEmail = () => {
  const [form] = Form.useForm();
  const router = useRouter();
  const searchParams = useSearchParams();
  const {contextHolder, success, error} = useMessage();
  const {setAuthData} = useUserStore();

  const userId = searchParams.get('userId');

  const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
    if (!userId) {
      return;
    }

    const response = await verifyEmail(Number(userId), values.code);
    if (response.token) {
      setAuthData(Number(userId), response.token);
      success('Электронная почта успешно подтверждена!');
      router.push('/');
    } else error('Введён неверный код!')
  };

  return (
    <div className={styles.verifyWrapper}>
      {contextHolder}
      <Link href='/'>
        <h1 className={styles.logo}>Логотип</h1>
      </Link>
      <h2 className={styles.verifyTitle}>
        Подтверждение электронной почты
      </h2>

      <Form
        form={form}
        name="verifyEmail"
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="Код подтверждения"
          name="code"
          rules={[
            {required: true, message: 'Введите код подтверждения!'},
            {len: 6, message: 'Код должен содержать 6 цифр'}
          ]}
        >
          <Input
            placeholder="Введите 6-ти значный код"
            maxLength={6}
            style={{textAlign: 'center', letterSpacing: 8}}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
          >
            Подтвердить
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

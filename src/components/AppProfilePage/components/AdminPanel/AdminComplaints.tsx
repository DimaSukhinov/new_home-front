import React from 'react';
import {Table, Switch, Button} from 'antd';
import {useComplaints} from '@/hooks/useComplaints';
import Link from 'next/link';
import {Complaint} from "@/types/Complaint";

export const AdminComplaints = () => {
  const {complaints, changeStatus} = useComplaints();

  const columns = [
    {
      title: 'Статус',
      dataIndex: 'isActive',
      key: 'status',
      render: (isActive: boolean, record: Complaint) => (
        <Switch
          checked={isActive}
          onChange={(checked) => changeStatus(record.id, {isActive: checked})}
          checkedChildren="Рассмотрена"
          unCheckedChildren="Проверяется"
        />
      ),
    },
    {
      title: 'Описание жалобы',
      dataIndex: 'description',
      key: 'description',
      render: (text: string) => <span>{text || '—'}</span>,
    },
    {
      title: 'Отправитель',
      key: 'user',
      render: (record: Complaint) => (
        <span>{record.user?.name || 'Не указано'}</span>
      ),
    },
    {
      title: 'Почта отправителя',
      key: 'email',
      render: (record: Complaint) => (
        <span>{record.user?.email || '—'}</span>
      ),
    },
    {
      title: 'Объявление',
      key: 'flat',
      render: (record: Complaint) => (
        <Link href={`/rent/${record.flat?.slug}`} passHref>
          <Button type="link" size="small">
            Перейти
          </Button>
        </Link>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={complaints.reverse()}
      rowKey="id"
      pagination={{pageSize: 10}}
      bordered
    />
  );
};

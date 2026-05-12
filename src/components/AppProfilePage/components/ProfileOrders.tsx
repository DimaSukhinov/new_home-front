import React, {useEffect} from 'react';
import {Button, Divider, Table, Tag} from "antd";
import {useUserStore} from "@/store/userStore";
import {useUserOrders} from "@/hooks/useServices";
import type {ColumnsType} from "antd/es/table";
import {Order} from "@/types/OrderType";

export const ProfileOrders = () => {
  const {userId} = useUserStore();
  const {orders, loadOrders, changeOrderStatus} = useUserOrders(userId as number);

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const cancelOrder = (record: Order) => {
    changeOrderStatus(record.id, 'CANCELLED');
  };

  const columns: ColumnsType<Order> = [
    {
      title: 'Услуга',
      dataIndex: ['service', 'name'],
      key: 'service',
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={
          status === 'COMPLETED' ? 'green' :
            status === 'CANCELLED' ? 'red' : 'blue'
        }>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Стоимость',
      dataIndex: 'totalPrice',
      key: 'price',
      render: (price: number) => `${price} руб.`,
    },
    {
      title: 'Адрес',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Дата',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => new Date(date).toLocaleString(),
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_, record) => record.status === 'PENDING' || record.status === 'CONFIRMED' ? (
        <Button size="small" danger onClick={() => cancelOrder(record)}>
          Отменить
        </Button>
      ) : <></>,
    },
  ];

  return (
    <div>
      <h3>Мои заказы</h3>
      <Divider/>
      <Table
        columns={columns}
        dataSource={orders?.data}
        rowKey="id"
        pagination={{pageSize: 5}}
      />
    </div>
  );
};

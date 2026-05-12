import React, {useEffect, useState} from 'react';
import {Table, Tag, Space, Button, Select, Descriptions, Modal} from 'antd';
import type {ColumnsType} from 'antd/es/table';
import {Order, OrderStatus} from "@/types/OrderType";
import {useUserOrders} from "@/hooks/useServices";
import {useUserStore} from "@/store/userStore";

const {Option} = Select;

const statusColors: Record<OrderStatus, string> = {
  PENDING: 'orange',
  CONFIRMED: 'blue',
  COMPLETED: 'green',
  CANCELLED: 'red',
};

export const OrdersTable = () => {
  const {userId} = useUserStore();
  const {adminAllOrders, allOrders, changeOrderStatus} = useUserOrders(userId as number);

  const [pagination, setPagination] = useState({current: 1, pageSize: 10,});
  const [filters, setFilters] = useState({status: undefined, serviceType: undefined,});

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    adminAllOrders(pagination.current, pagination.pageSize, filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, pagination]);

  const handleTableChange = (pagination: any, filters: any) => {
    setPagination({
      current: pagination.current,
      pageSize: pagination.pageSize,
    });

    setFilters({
      status: filters.status?.[0],
      serviceType: filters.serviceType?.[0],
    });
  };

  const openSelectedOrder = (record: Order) => {
    setSelectedOrder(record);
    setIsModalVisible(true);
  };

  const newOrderStatus = (orderId: number, status: OrderStatus) => {
    changeOrderStatus(orderId, status);
  };

  const columns: ColumnsType<Order> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Услуга',
      dataIndex: ['name'],
      key: 'service',
      render: (_, record) => (
        <Space>
          {record.service.name}
        </Space>
      ),
    },
    {
      title: 'Клиент',
      dataIndex: ['user', 'name'],
      key: 'user',
      render: (_, record) => (
        <div>
          <div>{record.user.name || 'Не указано'}</div>
          <div>{record.user.phoneNumber}</div>
          <div>{record.user.email}</div>
        </div>
      ),
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status: OrderStatus) => (
        <Tag color={statusColors[status]}>
          {status}
        </Tag>
      ),
      filters: [
        {text: 'Ожидание', value: 'PENDING'},
        {text: 'Подтвержден', value: 'CONFIRMED'},
        {text: 'Завершен', value: 'COMPLETED'},
        {text: 'Отменен', value: 'CANCELLED'},
      ],
    },
    {
      title: 'Стоимость',
      dataIndex: 'totalPrice',
      key: 'price',
      render: (price) => `${price} р.`,
      sorter: (a, b) => a.totalPrice - b.totalPrice,
    },
    {
      title: 'Дата',
      dataIndex: 'date',
      key: 'date',
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Адрес',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Действия',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button size="small" color='primary' variant='outlined'
                  onClick={() => openSelectedOrder(record)}>
            Подробнее
          </Button>
          <Button size="small" danger
                  onClick={() => newOrderStatus(record.id, 'CANCELLED')}>
            Отменить
          </Button>
          <Button size="small" color='purple' variant='outlined'
                  onClick={() => newOrderStatus(record.id, 'CONFIRMED')}>
            Подтвердить
          </Button>
          <Button size="small" color='cyan' variant='outlined'
                  onClick={() => newOrderStatus(record.id, 'COMPLETED')}>
            Выполнен
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{marginBottom: 16}}>
        <Space>
          <Select
            placeholder="Статус заказа"
            allowClear
            onChange={(value) => setFilters({...filters, status: value})}
            style={{width: 200}}
            value={filters.status}
          >
            <Option value="PENDING">Ожидание</Option>
            <Option value="CONFIRMED">Подтвержден</Option>
            <Option value="COMPLETED">Выполнен</Option>
            <Option value="CANCELLED">Отменен</Option>
          </Select>

          <Select
            placeholder="Тип услуги"
            allowClear
            onChange={(value) => setFilters({...filters, serviceType: value})}
            style={{width: 200}}
            value={filters.serviceType}
          >
            <Option value="cleaning">Клининг</Option>
            <Option value="handyman">Мастер на час</Option>
            <Option value="moving">Переезд</Option>
          </Select>

          <Button onClick={() => setFilters({status: undefined, serviceType: undefined})}>
            Сбросить
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={allOrders?.data}
        rowKey="id"
        pagination={{
          ...pagination,
          total: allOrders?.pagination.total,
          showTotal: (total) => `Всего ${total} заказов`,
        }}
        onChange={handleTableChange}
        scroll={{x: 1500}}
      />

      {/*Подробнее*/}
      <Modal
        title={`Детали заказа #${selectedOrder?.id}`}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={[
          <Button key="back" onClick={() => setIsModalVisible(false)}>
            Закрыть
          </Button>,
        ]}
        width={800}
      >
        {selectedOrder && (
          <Descriptions bordered column={2}>
            <Descriptions.Item label="Услуга" span={2}>
              {selectedOrder.service.name} ({selectedOrder.service.type})
            </Descriptions.Item>
            <Descriptions.Item label="Статус">
              <Tag color={statusColors[selectedOrder.status]}>
                {selectedOrder.status}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Стоимость">
              {selectedOrder.totalPrice} BYN
            </Descriptions.Item>
            <Descriptions.Item label="Дата создания">
              {new Date(selectedOrder.createdAt).toLocaleString()}
            </Descriptions.Item>
            <Descriptions.Item label="Дата выполнения">
              {selectedOrder.date ? new Date(selectedOrder.date).toLocaleString() : 'Не указана'}
            </Descriptions.Item>
            <Descriptions.Item label="Адрес" span={2}>
              {selectedOrder.address}
            </Descriptions.Item>
            <Descriptions.Item label="Клиент">
              {selectedOrder.user.name} ({selectedOrder.user.phoneNumber})
            </Descriptions.Item>
            <Descriptions.Item label="Email">
              {selectedOrder.user.email}
            </Descriptions.Item>
            <Descriptions.Item label="Примечания" span={2}>
              {selectedOrder.notes || 'Нет примечаний'}
            </Descriptions.Item>
            <Descriptions.Item label="Детали" span={2}>
              <pre style={{margin: 0, whiteSpace: 'pre-wrap'}}>
                {JSON.stringify(selectedOrder.details, null, 2)}
              </pre>
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

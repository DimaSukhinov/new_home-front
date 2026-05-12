import React, {useState} from 'react';
import {
  Button, Form, Input, InputNumber, Select, DatePicker, Typography, Checkbox, Modal
} from 'antd';
import {useServices} from "@/hooks/useServices";
import {ServiceTypes} from "@/types/ServicesType";
import {useUserStore} from "@/store/userStore";

const {Title} = Typography;
const {Option} = Select;
const {TextArea} = Input;

type ServiceOrderFormPropsType = {
  serviceId: number;
  serviceType: ServiceTypes
};

export const ServiceOrderForm = ({serviceType, serviceId}: ServiceOrderFormPropsType) => {
  const {userId} = useUserStore();
  const [form] = Form.useForm();
  const {calculate, createNewOrder} = useServices();
  const [price, setPrice] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => setIsModalOpen(true);

  const handleCancel = () => setIsModalOpen(false);

  const onCalculate = async () => {
    try {
      const values = await form.validateFields();
      const result = await calculate({
        serviceType,
        parameters: values,
      });
      setPrice(result.totalPrice);
    } catch (error) {
      console.error('Calculation error:', error);
    }
  };

  const onFinish = async (values: any) => {
    if (userId) {
      try {
        await createNewOrder({
          userId: userId,
          serviceId: serviceId,
          address: values.address,
          date: values.date.format(),
          details: {
            ...values,
            totalPrice: price,
          },
          notes: values.notes,
        });
        setIsModalOpen(false);
      } catch (error) {
        console.error('Order creation error:', error);
      }
    }
  };

  const withHelpers = Form.useWatch('withHelpers', form);

  const renderFormFields = () => {
    switch (serviceType) {
      case 'cleaning':
        return (
          <>
            <Form.Item name="squareMeters" label="Площадь (м²)"
                       rules={[{required: true}]}>
              <InputNumber min={1} style={{width: '100%'}}/>
            </Form.Item>
            <Form.Item name="type" label="Тип уборки" initialValue="standard">
              <Select>
                <Option value="standard">Стандартная</Option>
                <Option value="general">Генеральная</Option>
                <Option value="after renovation">После ремонта</Option>
              </Select>
            </Form.Item>
          </>
        );
      case 'handyman':
        return (
          <>
            <Form.Item name="hours" label="Часы работы" rules={[{required: true}]}>
              <InputNumber min={1} style={{width: '100%'}}/>
            </Form.Item>
            <Form.Item name="skills" label="Требуемые навыки">
              <Select mode="multiple">
                <Option value="plumbing">Сантехника</Option>
                <Option value="electricity">Электрика</Option>
                <Option value="furniture">Сборка мебели</Option>
              </Select>
            </Form.Item>
          </>
        );
      case 'moving':
        return (
          <>
            <Form.Item name="fromAddress" label="Откуда" rules={[{required: true}]}>
              <Input/>
            </Form.Item>
            <Form.Item name="toAddress" label="Куда" rules={[{required: true}]}>
              <Input/>
            </Form.Item>
            <Form.Item name="floor" label="Этаж" rules={[{required: true}]}>
              <InputNumber min={1} style={{width: '100%'}}/>
            </Form.Item>
            <Form.Item name="withHelpers" label="Грузчики" valuePropName="checked">
              <Checkbox/>
            </Form.Item>
            <Form.Item
              name="helpers"
              label="Количество грузчиков"
              rules={[
                ({getFieldValue}) => ({
                  validator(_, value) {
                    if (!getFieldValue('withHelpers') || value > 0) {
                      return Promise.resolve();
                    }
                    return Promise.reject('Укажите количество грузчиков');
                  },
                }),
              ]}
            >
              <InputNumber min={1} disabled={!withHelpers}/>
            </Form.Item>
          </>
        );
    }
  };

  return <>
    <Button type="primary" size='large' onClick={showModal}>
      Рассчитать стоимость
    </Button>
    <Modal
      title={<Title level={4}>Оформление заявки</Title>}
      style={{top: 20}}
      footer={null}
      open={isModalOpen}
      onCancel={handleCancel}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{withHelpers: false}}
      >
        {renderFormFields()}

        <Form.Item name="address" label="Адрес" rules={[{required: true}]}>
          <Input/>
        </Form.Item>

        <Form.Item name="date" label="Дата и время" rules={[{required: true}]}>
          <DatePicker showTime style={{width: '100%'}}/>
        </Form.Item>

        <Form.Item name="notes" label="Примечания">
          <TextArea rows={4}/>
        </Form.Item>

        <Form.Item>
          <Button type="primary" onClick={onCalculate}>
            Рассчитать стоимость
          </Button>
          {price && <span style={{marginLeft: 16}}>Итого: {price} р.</span>}
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            disabled={!price}
          >
            Оформить заявку
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  </>
};

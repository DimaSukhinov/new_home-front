import React from 'react';
import {Button, Modal, Form, Input} from 'antd';
import {useComplaints} from '@/hooks/useComplaints';
import {useMessage} from "@/hooks/useMessage";

type ComplaintModalPropsType = {
  flatId: number;
  flatSlug: string;
  visible: boolean;
  setVisible: (visible: boolean) => void;
}

export const ComplaintModal = ({
                                 flatId, flatSlug, setVisible, visible
                               }: ComplaintModalPropsType) => {
  const [form] = Form.useForm();
  const {addComplaint} = useComplaints();
  const {contextHolder, success} = useMessage();

  const handleSubmit = async (values: { description: string }) => {
    await addComplaint({
      flatId,
      description: values.description,
    });
    success('Жалоба успешно отправлена');
    setVisible(false);
    form.resetFields();
  };

  return (
    <Modal
      title={`Жалоба на объявление #${flatId}`}
      visible={visible}
      onCancel={() => setVisible(false)}
      footer={[
        <Button key="back" onClick={() => setVisible(false)}>
          Отмена
        </Button>,
        <Button key="submit" type="primary" onClick={() => form.submit()}>
          Отправить жалобу
        </Button>,
      ]}
    >
      {contextHolder}
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item label="Ссылка на объявление">
          <Button type="link" href={`/rent/${flatSlug}`} target="_blank"
                  rel="noopener noreferrer">
            Открыть объявление
          </Button>
        </Form.Item>

        <Form.Item
          name="description"
          label="Описание проблемы"
          rules={[
            {required: true, message: 'Пожалуйста, опишите проблему'},
            {min: 10, message: 'Минимум 10 символов'},
            {max: 500, message: 'Максимум 500 символов'},
          ]}
        >
          <Input.TextArea
            rows={4}
            placeholder="Подробно опишите причину жалобы..."
            maxLength={500}
            showCount
          />
        </Form.Item>
      </Form>
    </Modal>
  )
};

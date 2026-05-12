import React, {useState} from 'react';
import styles from '../styles.module.css';
import {Avatar, Button, Modal, QRCode} from 'antd';
import {CopyOutlined, PhoneOutlined, UserOutlined} from "@ant-design/icons";

type FlatContactsPropsType = {
  sellerName: string;
  sellerSurname: string | null;
  phoneNumber: string;
};

export const FlatContacts = ({
                               phoneNumber, sellerSurname, sellerName
                             }: FlatContactsPropsType) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  return (
    <>
      <Button type="primary" onClick={showModal}>Показать телефон</Button>
      <Modal open={isModalOpen} onCancel={handleCancel} footer={null} width={560}>
        <div className={styles.phoneModalWrapper}>
          <QRCode
            value={`tel:${phoneNumber}`}
            size={160}
          />
          <div className={styles.phoneInfoWrapper}>
            <h3>Наведите камеру телефона на QR-код</h3>
            <div className={styles.phoneFooterWrapper}>
              <div className={styles.sellerBlock}>
                <Avatar shape="square" size="small" icon={<UserOutlined/>}/>
                <span>{sellerName} {sellerSurname}</span>
              </div>
              <div className={styles.phoneButtonsWrapper}>
                <Button size="large" style={{width: "100%"}}>
                  <PhoneOutlined/>
                  <span>{phoneNumber}</span>
                </Button>
                <Button size="large">
                  <CopyOutlined/>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

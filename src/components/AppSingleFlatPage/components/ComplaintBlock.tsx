import React, {useState} from 'react';
import styles from '../styles.module.css';
import {Block} from "@/components/AppSingleFlatPage/components/common/Block";
import {Button} from "antd";
import {useMessage} from "@/hooks/useMessage";
import {ComplaintModal} from "@/components/AppBigFlatCard/components/ComplaintModal";

type ComplaintBlockPropsType = {
  userId: number | null;
  flatId: number;
  flatSlug: string;
};

export const ComplaintBlock = ({flatId, flatSlug, userId}: ComplaintBlockPropsType) => {
  const {contextHolder, error} = useMessage();
  const [visible, setVisible] = useState<boolean>(false);

  const createComplaint = () => {
    if (userId) {
      setVisible(true);
    } else error('Вы не авторизованы!');
  };

  return (
    <Block title='Что-то не так с объявлением?'>
      {contextHolder}
      <ComplaintModal flatId={flatId} flatSlug={flatSlug} visible={visible}
                      setVisible={setVisible}/>
      <div className={styles.complaintWrapper}>
        <div>Сообщите нам, и мы разберёмся в проблеме</div>
        <Button onClick={createComplaint}>Пожаловаться</Button>
      </div>
    </Block>
  )
};

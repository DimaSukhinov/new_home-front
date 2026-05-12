import React, {useEffect, useState} from "react";
import styles from "../styles.module.css";
import {Tooltip} from "antd";
import {
  DeleteOutlined, EditOutlined, HeartFilled,
  WarningOutlined, HeartOutlined
} from "@ant-design/icons";
import {useProfile} from "@/hooks/useProfile";
import {useMessage} from "@/hooks/useMessage";
import {ComplaintModal} from "@/components/AppBigFlatCard/components/ComplaintModal";

type FlatControlsPropsType = {
  flatId: number;
  flatSlug: string;
  userId: number | null;
  flatUserId: number | undefined;
};

type ControlsType = {
  title: string;
  icon: React.ReactNode;
  trigger: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
};

export const FlatControls = ({
                               flatId, flatSlug, userId, flatUserId
                             }: FlatControlsPropsType) => {
  const {contextHolder, error} = useMessage();
  const {checkFavorite, toggleFavourite} = useProfile();

  const [visible, setVisible] = useState<boolean>(false);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  useEffect(() => {
    checkFavorite(flatId).then(setIsFavorite);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toFavourite = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault();
    e.stopPropagation();

    if (userId) {
      toggleFavourite(flatId, isFavorite);
      setIsFavorite(!isFavorite);
    } else error('Вы не авторизованы!');
  };

  const createComplaint = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault();
    e.stopPropagation();

    if (userId) {
      setVisible(true);
    } else error('Вы не авторизованы!');
  };

  const flatControls: ControlsType[] = [
    {
      title: "Добавить в избранное",
      icon: isFavorite ? <HeartFilled style={{color: '#1677FF'}}/> : <HeartOutlined/>,
      trigger: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => toFavourite(e),
    },
    // {
    //   title: "Показать на карте",
    //   icon: <MonitorOutlined/>,
    //   trigger: () => console.log('map'),
    // },
    {
      title: "Пожаловаться",
      icon: <WarningOutlined/>,
      trigger: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => createComplaint(e),
    },
  ];

  const myFlatControls: ControlsType[] = [
    {
      title: "Редактировать",
      icon: <EditOutlined/>,
      trigger: () => console.log('edit'),
    },
    {
      title: "Удалить",
      icon: <DeleteOutlined/>,
      trigger: () => console.log('delete'),
    },
  ];

  return (
    <div className={styles.iconsContainer}>
      {contextHolder}
      {visible && <ComplaintModal flatId={flatId} flatSlug={flatSlug} visible={visible}
                                  setVisible={setVisible}/>}
      {userId === null || (userId && userId !== flatUserId)
        ? flatControls.map((control, index) => (
          <Tooltip key={index} title={control.title} placement="left" color="blue">
            <div className={styles.iconWrapper} onClick={control.trigger}>
              {control.icon}
            </div>
          </Tooltip>
        ))
        : myFlatControls.map((control, index) => (
          <Tooltip key={index} title={control.title} placement="left" color="blue">
            <div className={styles.iconWrapper}>
              {control.icon}
            </div>
          </Tooltip>
        ))}
    </div>
  )
};

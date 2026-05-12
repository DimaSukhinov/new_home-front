import React, {useState} from 'react';
import styles from '../styles.module.css';
import {Button, Drawer} from 'antd';
import {LeftOutlined, RightOutlined} from "@ant-design/icons";
import {FlatType} from "@/types/FlatType";
import {AppSmallFlatCard} from "@/components/AppSmallFlatCard";

type FlatsDrawerPropsType = {
  flats: FlatType[]
};

export const FlatsDrawer = ({flats}: FlatsDrawerPropsType) => {
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => setOpen(!open);

  return (
    <div
      className={open ? styles.drawerOpen : styles.drawerClose}>
      <Button onClick={toggleDrawer}>
        {open ? <LeftOutlined/> : <RightOutlined/>}
      </Button>
      <Drawer
        title={`Объявлений: ${flats.length}`}
        className={styles.drawer}
        placement='left'
        open={open}
        key='drawer'
        closable={false}
        mask={false}
        maskClosable={false}
        width={667}
      >
        <div className={styles.drawerContent}>
          {flats.map((flat) => (
            <AppSmallFlatCard key={flat.id} slug={flat.slug} image={flat.images[0].url}
                              price={flat.price} parameters={flat.parameters}
                              location={flat.location} flatId={flat.id}
                              flatUserId={flat.userId}
            />
          ))}
        </div>
      </Drawer>
    </div>
  );
};

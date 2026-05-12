import React, {useEffect, useState} from 'react';
import styles from '../styles.module.css'
import {Block} from "@/components/AppSingleFlatPage/components/common/Block";
import {
  DeleteOutlined, EditOutlined, HeartFilled, HeartOutlined, ShareAltOutlined
} from "@ant-design/icons";
import {Divider} from "antd";
import {useProfile} from "@/hooks/useProfile";
import {usePathname, useSearchParams} from "next/navigation";
import {useMessage} from "@/hooks/useMessage";

type ShareBlockPropsType = {
  flatId: number;
  userId: number | null;
  flatUserId: number | undefined;
};

export const ShareBlock = ({userId, flatUserId, flatId}: ShareBlockPropsType) => {
  const pathname = usePathname();
  const {contextHolder, success, error} = useMessage();
  const searchParams = useSearchParams();
  const {checkFavorite, toggleFavourite} = useProfile();
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  useEffect(() => {
    checkFavorite(flatId).then(setIsFavorite);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toFavourite = () => {
    if (userId) {
      toggleFavourite(flatId, isFavorite);
      setIsFavorite(!isFavorite);
    } else error('Вы не авторизованы!');
  };

  const shareUrl = () => {
    const fullUrl = `${window.location.origin}${pathname}${
      searchParams.toString() ? `?${searchParams.toString()}` : ''
    }`;
    navigator.clipboard.writeText(fullUrl);
    success('Ссылка на объявление скопирована!');
  };

  return (
    <Block>
      {contextHolder}
      <div className={styles.shareWrapper}>
        {userId === null || (userId && userId !== flatUserId)
          ? <div className={styles.shareBlock} onClick={toFavourite}>
            {isFavorite ? <HeartFilled style={{color: '#1677FF'}}/> : <HeartOutlined/>}
            <div>{isFavorite ? 'В избранном' : 'В избранное'}</div>
          </div>
          : <div className={styles.shareBlock}>
            <EditOutlined/>
            <div>Редактировать</div>
          </div>
        }
        <div style={{display: "flex", alignItems: "center"}}>
          <Divider type="vertical"
                   style={{borderColor: '#e2e4e6', borderWidth: '2px', height: '35px'}}/>
        </div>
        {userId === null || (userId && userId !== flatUserId)
          ? <div className={styles.shareBlock} onClick={shareUrl}>
            <ShareAltOutlined/>
            <div>Поделиться</div>
          </div>
          : <div className={styles.shareBlock}>
            <DeleteOutlined/>
            <div>Удалить</div>
          </div>
        }
      </div>
    </Block>
  )
};

import React, {useEffect, useState} from 'react';
import Image from 'next/image';
import styles from './styles.module.css';
import {EditOutlined, HeartFilled, HeartOutlined} from "@ant-design/icons";
import {LocationType, ParamsType} from "@/types/FlatType";
import Link from 'next/link';
import {useProfile} from '@/hooks/useProfile';
import {useUserStore} from "@/store/userStore";
import {useMessage} from "@/hooks/useMessage";

type SmallFlatCardPropsType = {
  flatId: number;
  slug: string;
  price: number;
  image: string;
  parameters: ParamsType;
  location: LocationType;
  flatUserId: number | undefined;
};

export const AppSmallFlatCard = ({
                                   flatId, slug, price, image, location,
                                   parameters, flatUserId
                                 }: SmallFlatCardPropsType) => {
  const {checkFavorite, toggleFavourite} = useProfile();
  const {userId} = useUserStore();
  const {contextHolder, error} = useMessage();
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

  return (
    <Link href={`/rent/${slug}`}>
      {contextHolder}
      <div className={styles.container}>
        <div className={styles.topCard}>
          <Image src={image} alt={'Flat' + slug} width={290} height={254}
                 objectFit={'contain'}/>
          {userId === null || (userId && userId !== flatUserId)
            ? <div className={styles.like} onClick={(e) => toFavourite(e)}>
              {isFavorite ? <HeartFilled style={{color: '#1677FF'}}/> :
                <HeartOutlined className={styles.icon}/>}
            </div>
            : <div className={styles.like}>
              <EditOutlined className={styles.icon}/>
            </div>}
        </div>
        <div className={styles.cardDescription}>
          <h2>{price} р./мес.</h2>
          <div className={styles.desriptions}>
            <span>{parameters.rooms === 0 ? 'студия' : `${parameters.rooms} комнаты`}</span>
            <span>·</span>
            <span>{parameters.square} м²</span>
            <span>·</span>
            <span>{parameters.floor}/{parameters.maxFloor} этаж</span>
          </div>
          <span>{location.area}</span>
          <span>{location.address}</span>
        </div>
      </div>
    </Link>
  );
};

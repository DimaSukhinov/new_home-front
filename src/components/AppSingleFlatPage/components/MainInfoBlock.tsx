import React from 'react';
import styles from '../styles.module.css'
import {Block} from "@/components/AppSingleFlatPage/components/common/Block";
import {ImagesType, LocationType, ParamsType,} from "@/types/FlatType";
import {MediumOutlined} from "@ant-design/icons";
import {MediaBlock} from "@/components/AppSingleFlatPage/components/MediaBlock";

type MainInfoBlockPropsType = {
  location: LocationType;
  parameters: ParamsType;
  images: ImagesType[];
};

export const MainInfoBlock = ({location, parameters, images}: MainInfoBlockPropsType) => {

  const MainInfoData = [
    {title: 'Площадь', data: `${parameters.square} м²`},
    {title: 'Жилая', data: `${parameters.livingSquare} м²`},
    {title: 'Кухня', data: `${parameters.kitchenSquare} м²`},
    {title: 'Этаж', data: `${parameters.floor} из ${parameters.maxFloor}`},
  ];

  return (
    <Block>
      <MediaBlock images={images}/>
      <div className={styles.mainInfoElWrapper}>
        {MainInfoData.map((i) => (
          <div key={i.title} className={styles.mainInfoElBlock}>
            <div>{i.data}</div>
            <span>{i.title}</span>
          </div>
        ))}
      </div>
      <div className={styles.mainInfoLocationWrapper}>
        <div className={styles.mainInfoLocation}>
          <span>г.{location.city}, {location.address}</span>
          <div className={styles.metro}>
            {location.metroStation &&
              <MediumOutlined style={{color: location.metroLine}}/>
            }
            <span>{location.metroStation || location.area}</span>
          </div>
        </div>
      </div>
    </Block>
  )
};

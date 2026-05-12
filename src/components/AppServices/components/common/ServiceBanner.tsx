import React from 'react';
import styles from '../../styles.module.css';
import Image from "next/image";
import {ServiceBannerType} from "@/data/servicesData";
import {ServiceOrderForm} from "@/components/AppServices/components/ServiceOrderForm";
import {ServiceTypes} from "@/types/ServicesType";

type ServiceBannerPropsType = {
  serviceId: number;
  serviceType: ServiceTypes;
  data: ServiceBannerType | undefined;
};

export const ServiceBanner = ({data, serviceId, serviceType}: ServiceBannerPropsType) => {
  return data && <div className={styles.bannerWrapper}>
    <div className={styles.bannerLeft}>
      <div className={styles.bannerTitle}>{data.title}</div>
      <div className={styles.bannerDescription}>
        {data.subtitle}
      </div>
      <ServiceOrderForm serviceId={serviceId} serviceType={serviceType}/>
    </div>
    <div>
      <Image src={data.image} width={500} alt='Banner image'/>
    </div>
  </div>
};

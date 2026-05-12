import React from 'react';
import styles from './styles.module.css';
import {PriceBlock} from "@/components/AppSingleFlatPage/components/PriceBlock";
import {FlatType} from "@/types/FlatType";
import {
  DescriptionBlock
} from "@/components/AppSingleFlatPage/components/DescriptionBlock";
import {AboutBlock} from "@/components/AppSingleFlatPage/components/AboutBlock";
import {LocationBlock} from "@/components/AppSingleFlatPage/components/LocationBlock";
import {FacilitiesBlock} from "@/components/AppSingleFlatPage/components/FacilitiesBlock";
import {ShareBlock} from "@/components/AppSingleFlatPage/components/ShareBlock";
import {MainInfoBlock} from "@/components/AppSingleFlatPage/components/MainInfoBlock";
import {useUserStore} from "@/store/userStore";
import {ComplaintBlock} from "@/components/AppSingleFlatPage/components/ComplaintBlock";

export const AppSingleFlatPage = (props: FlatType) => {
  const {userId} = useUserStore();

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <MainInfoBlock location={props.location} parameters={props.parameters}
                       images={props.images}/>
        <DescriptionBlock description={props.description}/>
        <AboutBlock parameters={props.parameters}/>
        <FacilitiesBlock facilities={props.facilities}/>
        <LocationBlock location={props.location}/>
        <ComplaintBlock userId={userId} flatId={props.id} flatSlug={props.slug}/>
      </div>
      <div className={styles.wrapper2}>
        <PriceBlock price={props.price} parameters={props.parameters} user={props.user}/>
        <ShareBlock userId={userId} flatId={props.id} flatUserId={props.userId}/>
      </div>
    </div>
  )
};

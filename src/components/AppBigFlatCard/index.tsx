import React from 'react';
import styles from './styles.module.css';
import {FlatType} from "@/types/FlatType";
import {FlatContacts} from "@/components/AppBigFlatCard/components/FlatContacts";
import {useUserStore} from "@/store/userStore";
import {FlatControls} from "@/components/AppBigFlatCard/components/FlatControls";
import {FlatLocation} from "@/components/AppBigFlatCard/components/FlatLocation";
import {FlatMedia} from "@/components/AppBigFlatCard/components/FlatMedia";

export const AppBigFlatCard = (props: FlatType) => {
  const {userId} = useUserStore();

  return (
    // <Link href={`/rent/${props.slug}`}>
    <div className={styles.container}>
      <FlatMedia images={props.images}/>
      <div className={styles.descriptionWrapper}>
        <div className={styles.descriptionBlock}>
          <div className={styles.descriptionContainer}>
            <div className={styles.title}>
              <span>{props.parameters.rooms === 0 ? 'Студия' : `${props.parameters.rooms} комн. квартира`}</span>
              <span>{props.parameters.square} м²</span>
              {props.user &&
                <span>{props.parameters.floor}/{props.parameters.maxFloor} эт.</span>}
            </div>
            <FlatLocation location={props.location}/>
            <div className={styles.flatDescription}>
              {props.description}
            </div>
          </div>
          {props.user && <FlatContacts sellerName={props.user.name}
                                       sellerSurname={props.user.surname}
                                       phoneNumber={props.user.phoneNumber}/>}
        </div>
        <div className={styles.priceBlock}>
          <span>{props.price} р./мес.</span>
        </div>
        <FlatControls flatId={props.id} flatSlug={props.slug} userId={userId}
                      flatUserId={props.userId}/>
      </div>
    </div>
  )
};

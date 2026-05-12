'use client'

import React from 'react';
import {Block} from "@/components/AppSingleFlatPage/components/common/Block";
import {Placemark, YMaps, Map,} from '@pbe/react-yandex-maps';
import {LocationType} from "@/types/FlatType";

type LocationBlockPropsType = {
  location: LocationType;
};

export const LocationBlock = ({location}: LocationBlockPropsType) => {
  return (
    <Block title='Расположение'>
      <YMaps query={{apikey: process.env.NEXT_PUBLIC_YANDEX_API}}>
        <Map
          state={{center: [location.latitude, location.longitude], zoom: 14}}
          width="100%"
          height="400px"
        >
          <Placemark
            geometry={[location.latitude, location.longitude]}
            properties={{hintContent: location.address}}
          />
        </Map>
      </YMaps>
    </Block>
  )
};

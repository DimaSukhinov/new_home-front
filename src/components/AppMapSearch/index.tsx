'use client'

import React, {useEffect, useState} from "react";
import styles from "./styles.module.css";
import {
  Clusterer, Map, Placemark, TypeSelector, YMaps
} from "@pbe/react-yandex-maps";
import {FacilitiesType, FlatType} from "@/types/FlatType";
import {AppFlatFilter} from "@/components/AppFlatFilter";
import {getFacilities} from "@/api/requests/FacilitiesApi";
import {Spin} from "antd";
import {useSearchParams} from "next/navigation";
import {FlatsDrawer} from "@/components/AppMapSearch/components/FlatsDrawer";

export const AppMapSearch = () => {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [flats, setFlats] = useState<FlatType[]>([]);
  const [facilities, setFacilities] = useState<FacilitiesType[]>([]);

  const [center, setCenter] = useState<number[]>([53.902735, 27.555691]);
  const [zoom, setZoom] = useState(7);

  const fetchFacilities = async () => {
    try {
      const response = await getFacilities();
      setFacilities(response.data || response);
    } catch (err) {
      console.error('Error fetching facilities:', err);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  useEffect(() => {
    const loadFlats = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams(searchParams.toString());
        const res = await fetch(`http://localhost:3001/api/flats?${params.toString()}`);
        const data = await res.json();
        setFlats(data.data);

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        // message.error('Ошибка при загрузке данных');
      } finally {
        setLoading(false);
      }
    };
    loadFlats();
  }, [searchParams]);

  const handleBoundsChange = (e: any) => {
    const map = e.originalEvent.target;
    setZoom(e.get('newZoom'))
    setCenter(map.getCenter());
  };

  const getBalloonContent = (flat: FlatType) => {
    return `
      <div style="padding: 8px; max-width: 250px;">
        <h3 style="margin: 0 0 8px 0; font-size: 14px;">${flat.location.address}</h3>
        <p style="margin: 0 0 4px 0; font-size: 12px;">
          <strong>Цена:</strong> ${flat.price.toLocaleString()} ₽
        </p>
        <p style="margin: 0 0 4px 0; font-size: 12px;">
          <strong>Комнат:</strong> ${flat.parameters.rooms}
        </p>
        <p style="margin: 0; font-size: 12px;">
          <strong>Площадь:</strong> ${flat.parameters.square} м²
        </p>
      </div>
    `;
  };

  return (
    <div className={styles.mapSearchWrapper}>
      <div className={styles.mapSearchHeader}>
        <AppFlatFilter facilities={facilities} loading={loading}/>
      </div>
      <Spin spinning={loading}>
        <div className={styles.mapWrapper}>
          <FlatsDrawer flats={flats}/>
          <YMaps query={{apikey: process.env.NEXT_PUBLIC_YANDEX_API}}>
            <Map
              state={{center: center, zoom}}
              width="100%"
              height="82vh"
              onBoundsChange={handleBoundsChange}
            >
              <Clusterer
                options={{
                  preset: "islands#invertedVioletClusterIcons",
                  groupByCoordinates: false,
                }}
              >
                {flats.map((flat) => (
                  <Placemark
                    key={flat.id}
                    geometry={[flat.location.latitude, flat.location.longitude]}
                    properties={{
                      hintContent: flat.location.address,
                      balloonContent: getBalloonContent(flat),
                      iconContent: zoom >= 13 ? `${flat.price} р.` : '',
                      flatId: flat.id,
                    }}
                    options={{
                      preset: zoom >= 13 ? 'islands#violetStretchyIcon' : 'islands#violetDotIcon',
                      iconColor: '#735184',
                      hideIconOnBalloonOpen: false,
                    }}
                    modules={['geoObject.addon.balloon', 'geoObject.addon.hint']}
                  />
                ))}
              </Clusterer>
              <TypeSelector/>
            </Map>
          </YMaps>
        </div>
      </Spin>
    </div>
  );
};

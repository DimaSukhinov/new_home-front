'use client';

import React, {useEffect, useState} from 'react';
import styles from './styles.module.css';
import {List, Spin, message} from 'antd';
import {useSearchParams} from 'next/navigation';
import {AppFlatFilter} from "@/components/AppFlatFilter";
import {getFacilities} from "@/api/requests/FacilitiesApi";
import {FacilitiesType, FlatType} from "@/types/FlatType";
import {AppBigFlatCard} from "@/components/AppBigFlatCard";

export const AppFlatList = () => {
  const searchParams = useSearchParams();
  const [flats, setFlats] = useState<FlatType[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [facilities, setFacilities] = useState<FacilitiesType[]>([]);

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
        setTotal(data.meta.total);

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        message.error('Ошибка при загрузке данных');
      } finally {
        setLoading(false);
      }
    };
    loadFlats();
  }, [searchParams]);

  return <>
    <div className={styles.flatsHeader}>
      <AppFlatFilter facilities={facilities} loading={loading} isRentPage/>
      <div>Найдено квартир: {total}</div>
    </div>
    <Spin spinning={loading}>
      <List
        split={false}
        dataSource={flats}
        pagination={{
          total,
          pageSize: 40,
          showSizeChanger: false,
          onChange: (page) => {
            const params = new URLSearchParams(searchParams.toString());
            params.set('page', page.toString());
            window.location.search = params.toString();
          },
          align: 'center',
        }}
        renderItem={(flat) => (
          <List.Item style={{margin: '20 0'}}>
            <div style={{width: '100%'}}>
              <AppBigFlatCard key={flat.id} {...flat} />
            </div>
          </List.Item>
        )}
      />
    </Spin>
  </>
};

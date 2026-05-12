'use client'

import React from 'react';
import styles from './styles.module.css';
import {ServicesList} from "@/components/AppServices/components/ServicesList";
import {useServices} from "@/hooks/useServices";

export const AppServicesPage = () => {
  const {services} = useServices();

  return (
    <div className={styles.pageWrapper}>
      <h2>Услуги для вашего дома</h2>
      <ServicesList services={services}/>
    </div>
  );
};

'use client'

import React, {use, useEffect, useState} from "react";
import styles from './styles.module.css';
import {useServices} from "@/hooks/useServices";
import {Service} from "@/types/ServicesType";
import {ProcessSteps} from "@/components/AppServices/components/common/ProcessSteps";
import {getBannerData, getProcessSteps} from "@/data/servicesData";
import {ServiceBanner} from "@/components/AppServices/components/common/ServiceBanner";

export default function ServicesPage({params}: { params: Promise<{ type: string }> }) {
  const {services} = useServices();
  const resolvedParams = use(params);
  const [service, setService] = useState<Service | null>(null);

  useEffect(() => {
    if (services && resolvedParams.type) {
      const foundService = services.find(s => s.type === resolvedParams.type);
      setService(foundService as Service);
    }
  }, [services, resolvedParams.type]);

  return service && <div className={styles.wrapper}>
    <ServiceBanner serviceType={service.type} serviceId={service.id}
                   data={getBannerData(service.type)}/>
    <ProcessSteps steps={getProcessSteps(service.type)}/>
  </div>
};

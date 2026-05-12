import React from 'react';
import {Card, Row, Col, Typography} from 'antd';
import {Service} from '@/types/ServicesType';
import Link from "next/link";

const {Paragraph} = Typography;

type ServicesListPropsType = {
  services: Service[]
};

export const ServicesList = ({services}: ServicesListPropsType) => {
  return (
    <Row gutter={[16, 16]} style={{display: 'flex', flexWrap: 'wrap'}}>
      {services.map(service => (
        <Col key={service.id} xs={24} sm={12} lg={8} style={{display: 'flex'}}>
          <Link href={`/services/${service.type}`} style={{width: '100%'}}>
            <Card
              title={service.name}
              style={{height: '100%', display: 'flex', flexDirection: 'column'}}
            >
              <div style={{flexGrow: 1}}>
                <Paragraph ellipsis={{rows: 3}}>{service.description}</Paragraph>
                <Paragraph strong>
                  {service.price
                    ? `От ${service.price} ${service.priceType === 'PER_HOUR' ? 'BYN/час' : service.priceType === 'PER_SQUARE' ? 'BYN/м²' : 'BYN'}`
                    : 'Цена рассчитывается индивидуально'}
                </Paragraph>
              </div>
            </Card>
          </Link>
        </Col>
      ))}
    </Row>
  );
};

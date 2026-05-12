import React, {useState} from 'react';
import {Button, Input, Select, Row, Col, Card, Space} from 'antd';
import {useRouter, useSearchParams} from "next/navigation";

const {Option} = Select;

export const AppMainSearch = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [city, setCity] = useState<string>('Минск');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [rooms, setRooms] = useState<string[]>([]);

  const handleApplyFilters = (type: 'rent' | 'map') => {
    const params = new URLSearchParams(searchParams.toString());

    if (city) params.set('city', city);
    if (minPrice) params.set('priceMin', minPrice);
    if (maxPrice) params.set('priceMax', maxPrice);
    rooms.forEach(room => params.append('rooms', room));

    router.push(`/${type}?${params.toString()}`);
  };

  return (
    <Card title="Поиск квартир" style={{margin: '20px 0'}}>
      <Row gutter={[0, 16]}>
        <Col xs={24} sm={12} md={7}>
          <Input
            size='large'
            placeholder="Город"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </Col>
        <Col>
          <Input
            size='large'
            placeholder="Цена от"
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </Col>
        <Col>
          <Input
            size='large'
            placeholder="Цена до"
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Select
            size='large'
            mode="multiple"
            placeholder="Комнат"
            style={{width: '100%'}}
            value={rooms}
            onChange={(value) => setRooms(value as string[])}
          >
            <Option value="0">Студия</Option>
            <Option value="1">1</Option>
            <Option value="2">2</Option>
            <Option value="3">3</Option>
            <Option value="4+">4+</Option>
          </Select>
        </Col>
        <Col span={24}>
          <Space size={16}>
            <Button type="primary" size='large'
                    onClick={() => handleApplyFilters('rent')}>
              Найти
            </Button>
            <Button size='large' onClick={() => handleApplyFilters('map')}>
              Показать на карте
            </Button>
          </Space>
        </Col>
      </Row>
    </Card>
  );
};

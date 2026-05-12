import React, {useEffect, useState} from 'react';
import styles from './styles.module.css';
import {
  Form, Input, Button, Select, Checkbox, Row, Col, Slider, InputNumber, Card
} from 'antd';
import {FacilitiesType, RenovationType, ToiletType} from "@/types/FlatType";
import {usePathname, useRouter, useSearchParams} from "next/navigation";

const {Option} = Select;

interface FilterValues {
  city?: string;
  priceRange?: [number, number];
  totalArea?: [number, number];
  floorRange?: [number, number];
  rooms?: number;
  renovation?: RenovationType;
  toilet?: ToiletType;
  facilities?: number[];
}

interface FlatFilterProps {
  facilities: FacilitiesType[];
  loading: boolean;
  isRentPage?: boolean;
}

export const AppFlatFilter = ({
                                facilities, loading, isRentPage
                              }: FlatFilterProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [form] = Form.useForm();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [totalArea, setTotalArea] = useState<[number, number]>([0, 200]);
  const [floorRange, setFloorRange] = useState<[number, number]>([1, 30]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    form.setFieldsValue({
      city: params.get('city') || undefined,
      rooms: params.get('rooms') ? Number(params.get('rooms')) : undefined,
      renovation: params.get('renovation') || undefined,
      toilet: params.get('toilet') || undefined,
      facilities: params.getAll('facilities').map(Number),
    });

    setPriceRange([
      params.get('priceMin') ? Number(params.get('priceMin')) : 0,
      params.get('priceMax') ? Number(params.get('priceMax')) : 5000,
    ]);

    setTotalArea([
      params.get('areaMin') ? Number(params.get('areaMin')) : 0,
      params.get('areaMax') ? Number(params.get('areaMax')) : 200,
    ]);

    setFloorRange([
      params.get('floorMin') ? Number(params.get('floorMin')) : 1,
      params.get('floorMax') ? Number(params.get('floorMax')) : 30,
    ]);
  }, [searchParams, form]);

  const handleSubmit = (values: FilterValues) => {
    const params = new URLSearchParams(searchParams.toString());

    Array.from(params.keys()).forEach(key => params.delete(key));

    if (values.city) params.set('city', values.city);
    if (priceRange[0] !== 0 || priceRange[1] !== 5000) {
      params.set('priceMin', String(priceRange[0]));
      params.set('priceMax', String(priceRange[1]));
    }
    if (totalArea[0] !== 0 || totalArea[1] !== 200) {
      params.set('areaMin', String(totalArea[0]));
      params.set('areaMax', String(totalArea[1]));
    }
    if (floorRange[0] !== 1 || floorRange[1] !== 30) {
      params.set('floorMin', String(floorRange[0]));
      params.set('floorMax', String(floorRange[1]));
    }
    if (values.rooms !== undefined) params.set('rooms', String(values.rooms));
    if (values.renovation) params.set('renovation', values.renovation);
    if (values.toilet) params.set('toilet', values.toilet);
    if (values.facilities) {
      params.delete('facilities');
      values.facilities.forEach(f => params.append('facilities', String(f)));
    }

    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
    setIsFiltersOpen(false);
  };

  const handleReset = () => {
    form.resetFields();
    setPriceRange([0, 5000]);
    setTotalArea([0, 200]);
    setFloorRange([1, 30]);
    router.push(pathname);
  };

  const handleSliderChange = (value: number | [number, number]) => {
    if (Array.isArray(value)) {
      setPriceRange(value);
    }
  };

  const handleMinChange = (value: number | null) => {
    if (value !== null) {
      setPriceRange([value, priceRange[1]]);
    }
  };

  const handleMaxChange = (value: number | null) => {
    if (value !== null) {
      setPriceRange([priceRange[0], value]);
    }
  };

  return (
    <>
      <div className={styles.headerButtonsWrapper}>
        <Button type='primary' size='large'
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}>Фильтры</Button>
        {isRentPage && <Button href={'/map'} size='large'>Искать на карте</Button>}
      </div>
      {isFiltersOpen && <Card style={{marginTop: '10px'}}>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="city" label="Город">
                <Input placeholder="Введите город"/>
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label="Цена, BYN">
                <Slider
                  range
                  min={0}
                  max={5000}
                  step={100}
                  value={priceRange}
                  onChange={handleSliderChange}
                />
                <Row gutter={8}>
                  <Col span={12}>
                    <InputNumber
                      value={priceRange[0]}
                      onChange={handleMinChange}
                      formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
                    />
                  </Col>
                  <Col span={12}>
                    <InputNumber
                      value={priceRange[1]}
                      onChange={handleMaxChange}
                      formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}
                    />
                  </Col>
                </Row>
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label="Общая площадь, м²">
                <Slider
                  range
                  min={0}
                  max={200}
                  value={totalArea}
                  onChange={setTotalArea}
                />
                <Row gutter={8}>
                  <Col span={12}>
                    <InputNumber
                      value={totalArea[0]}
                      onChange={(value) => setTotalArea([value || 0, totalArea[1]])}
                    />
                  </Col>
                  <Col span={12}>
                    <InputNumber
                      value={totalArea[1]}
                      onChange={(value) => setTotalArea([totalArea[0], value || 0])}
                    />
                  </Col>
                </Row>
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item label="Этаж">
                <Slider
                  range
                  min={1}
                  max={30}
                  value={floorRange}
                  onChange={setFloorRange}
                />
                <Row gutter={8}>
                  <Col span={12}>
                    <InputNumber
                      value={floorRange[0]}
                      onChange={(value) => setFloorRange([value || 1, floorRange[1]])}
                    />
                  </Col>
                  <Col span={12}>
                    <InputNumber
                      value={floorRange[1]}
                      onChange={(value) => setFloorRange([floorRange[0], value || 1])}
                    />
                  </Col>
                </Row>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="rooms" label="Количество комнат">
                <Select placeholder="Выберите">
                  <Option value={0}>Студия</Option>
                  <Option value={1}>1</Option>
                  <Option value={2}>2</Option>
                  <Option value={3}>3</Option>
                  <Option value={4}>4+</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item name="renovation" label="Ремонт">
                <Select placeholder="Выберите тип ремонта">
                  <Option value="without">Без ремонта</Option>
                  <Option value="euro">Евро</Option>
                  <Option value="designer">Дизайнерский</Option>
                  <Option value="cosmetic">Косметический</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item name="toilet" label="Санузел">
                <Select placeholder="Выберите тип санузла">
                  <Option value="join">Совмещенный</Option>
                  <Option value="split">Раздельный</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="facilities" label="Удобства">
            <Checkbox.Group>
              {facilities.map((facility) => (
                <Col span={8} key={facility.id}>
                  <Checkbox value={facility.id}>{facility.name}</Checkbox>
                </Col>
              ))}
            </Checkbox.Group>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading}>
              Применить фильтры
            </Button>
            <Button style={{marginLeft: 8}} onClick={handleReset}>
              Сбросить
            </Button>
          </Form.Item>
        </Form>
      </Card>}
    </>
  );
};

export type FlatType = {
  id: number;
  slug: string;
  price: number;
  description: string;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  location: LocationType;
  parameters: ParamsType;
  images: ImagesType[];
  facilities: FacilitiesType[];
  user: UserType;
};

export type LocationType = {
  id: number;
  flatId: number;
  city: string;
  address: string;
  area: string;
  metroLine?: MetroLines;
  metroStation?: RedMetroStations | BlueMetroStations | GreenMetroStations;
  latitude: number;
  longitude: number;
  createdAt: Date;
  updatedAt: Date;
};

export type ParamsType = {
  id: number;
  flatId: number;
  rooms: number; // 0 - студия
  square: number;
  livingSquare: number;
  kitchenSquare: number;
  deposit: number;
  prepayment: number;
  utilityBills: boolean; // Коммунальные платежи
  balconyNum: number;
  liftNum: number;
  wasteChute: boolean; // Мусоропровод
  floor: number;
  maxFloor: number;
  toilet: ToiletType;
  renovation: RenovationType;
  createdAt: Date;
  updatedAt: Date;
};

export type ImagesType = {
  id: number;
  url: string;
  filename: string;
  size: number;
  mimetype: string;
  flatId: number;
  createdAt: Date;
};

export type FacilitiesType = {
  id: number;
  name: string;
};

export type UserType = {
  id: number;
  name: string;
  surname: string;
  userType: 'owner' | 'agent';
  phoneNumber: string;
};

export type ToiletType = 'join' | 'split';

export type RenovationType = 'without' | 'euro' | 'designer' | 'cosmetic';

export type MetroLines = 'red' | 'green' | 'blue';

export type RedMetroStations = 'Каменная горка' | 'Кунцевщина' | 'Спортивная'
  | 'Пушкинская' | 'Молодёжная' | 'Фрунзенская' | 'Немига' | 'Купаловская'
  | 'Первомайская' | 'Пролетарская' | 'Тракторный завод' | 'Партизанская'
  | 'Автозаводская' | 'Могилёвская';

export type BlueMetroStations = 'Малиновка' | 'Петровщина' | 'Михалово' | 'Грушевка'
  | 'Институт Культуры' | 'Площадь Ленина' | 'Площадь Якуба Коласа' | 'Академия Наук'
  | 'Парк Челюскинцев' | 'Московская'
  | 'Восток' | 'Борисовский Тракт' | 'Уручье';

export type GreenMetroStations = 'Слуцкий Гостинец' | 'Неморшанский Сад' | 'Аэродромная'
  | 'Ковальская Слобода' | 'Вокзальная' | 'Площадь Франтишка Богушевича'
  | 'Юбилейная площадь';

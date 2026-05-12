import {RenovationType, ToiletType} from "@/types/FlatType";

export interface Location {
  city: string;
  address: string;
  area?: string;
  metroLine?: string;
  metroStation?: string;
  latitude: number;
  longitude: number;
}

export interface Parameters {
  rooms: number;
  square: number;
  livingSquare: number;
  kitchenSquare: number;
  deposit: number;
  prepayment: number;
  utilityBills: boolean;
  balconyNum: number;
  liftNum: number;
  wasteChute: boolean;
  floor: number;
  maxFloor: number;
  toilet: ToiletType;
  renovation: RenovationType;
}

export interface Flat {
  slug?: string;
  price: number;
  description: string;
  userId?: number;
  location: Location;
  parameters: Parameters;
  images: string[];
  facilityIds: number[];
}
export interface Service {
  id: number;
  type: ServiceTypes;
  name: string;
  description: string;
  price?: number;
  priceType: 'PER_HOUR' | 'PER_SQUARE' | 'FIXED';
}

export type ServiceTypes = 'handyman' | 'moving' | 'cleaning';

export interface Order {
  id: number;
  status: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  totalPrice: number;
  details: unknown;
  address: string;
  date: string;
  notes?: string;
  service: Service;
  user: {
    id: number;
    name?: string;
    phoneNumber: string;
  };
}

export interface CleaningParams {
  squareMeters: number;
  type: 'standard' | 'general' | 'after renovation';
}

export interface HandymanParams {
  hours: number;
  skills: string[];
}

export interface MovingParams {
  fromAddress: string;
  toAddress: string;
  floor: number;
  helpers: number;
  withHelpers: boolean;
}

export interface CalculationRequest {
  serviceType: 'cleaning' | 'handyman' | 'moving';
  parameters: CleaningParams | HandymanParams | MovingParams;
}

export interface OrderRequest {
  userId: number;
  serviceId: number;
  address: string;
  date: string;
  details: unknown;
  notes?: string;
}

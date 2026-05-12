export type OrderStatus =
  | 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface Order {
  id: number;
  status: OrderStatus;
  totalPrice: number;
  details: unknown;
  address: string;
  date: string;
  notes?: string;
  service: {
    id: number;
    type: string;
    name: string;
  };
  user: {
    id: number;
    name?: string;
    phoneNumber: string;
    email: string;
  };
  createdAt: Date;
}

export interface OrdersResponse {
  data: Order[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

import {api} from "@/api/api";
import {CalculationRequest, Order, OrderRequest, Service} from "@/types/ServicesType";
import {OrdersResponse, OrderStatus} from "@/types/OrderType";

// Получение всех сервисов
export const fetchServices = async (): Promise<Service[]> => {
  const {data} = await api.get<Service[]>('/services');
  return data;
};

// Расчёт цены заказа
export const calculateService = async (request: CalculationRequest): Promise<{
  totalPrice: number; service: Service
}> => {
  const {data} = await api.post('/services/calculate', request);
  return data;
};

// Создание заказа
export const createOrder = async (order: OrderRequest): Promise<Order> => {
  const {data} = await api.post('/services/orders', order);
  return data;
};

// Получение заказов пользователя
export const fetchUserOrders = async (userId: number): Promise<OrdersResponse> => {
  const {data} = await api.get(`/services/${userId}`);
  return data;
};

// Получение всех заказов(админ)
export const fetchAllOrders = async (
  page: number = 1, pageSize: number = 10,
  filters?: { status?: string; serviceType?: string; }
): Promise<OrdersResponse> => {
  const params = {page, pageSize, ...filters,};

  const {data} = await api.get<OrdersResponse>('/services/admin-all-orders', {params});
  return data;
};

// Изменение статуса заказа
export const updateOrderStatus = async (
  orderId: number, status: OrderStatus): Promise<Order> => {
  const response = await api.patch<Order>(
    `/services/${orderId}/status`,
    {status}
  );
  return response.data;
};

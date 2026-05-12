import {useEffect, useState} from 'react';
import {CalculationRequest, OrderRequest, Service} from "@/types/ServicesType";
import {
  calculateService,
  createOrder,
  fetchAllOrders,
  fetchServices,
  fetchUserOrders,
  updateOrderStatus
} from '@/api/requests/ServicesApi';
import {OrdersResponse, OrderStatus} from "@/types/OrderType";

export const useServices = () => {
  const [services, setServices] = useState<Service[]>([]);

  const loadServices = async () => {
    const data = await fetchServices();
    setServices(data);
  };

  const calculate = async (request: CalculationRequest) => {
    return await calculateService(request);
  };

  const createNewOrder = async (order: OrderRequest) => {
    return await createOrder(order);
  };

  useEffect(() => {
    loadServices();
  }, []);

  return {services, calculate, createNewOrder, refresh: loadServices};
};

export const useUserOrders = (userId: number) => {
  const [orders, setOrders] = useState<OrdersResponse>();
  const [allOrders, setAllOrders] = useState<OrdersResponse>();

  const loadOrders = async () => {
    await fetchUserOrders(userId).then(setOrders);
  };

  const adminAllOrders = async (
    paginationCurrent: number, paginationSize: number,
    filters: { status?: string; serviceType?: string; }
  ) => {
    await fetchAllOrders(paginationCurrent, paginationSize, filters).then(setAllOrders);
  };

  const changeOrderStatus = async (orderId: number, newStatus: OrderStatus) => {
    return await updateOrderStatus(orderId, newStatus);
  };

  return {orders, allOrders, loadOrders, adminAllOrders, changeOrderStatus};
};

import type { Order, PaymentStatus } from '../../types/domain';

export type CreateOrderInput = Omit<Order, 'id' | 'createdAt'>;

export interface OrderRepository {
  create(input: CreateOrderInput): Promise<Order>;
  getById(id: string): Promise<Order | null>;
}

export interface OrderService {
  createOrder(input: CreateOrderInput): Promise<Order>;
  getOrderDetail(id: string): Promise<Order | null>;
  checkPaymentStatus(orderId: string): Promise<PaymentStatus>;
  handlePaymentNotification(payload: unknown): Promise<PaymentStatus>;
}

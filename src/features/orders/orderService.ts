import type { OrderService as OrderServiceContract, OrderRepository, CreateOrderInput } from '../../lib/contracts/orders';
import type { PaymentProvider } from '../../lib/contracts/payments';
import type { Order, PaymentStatus } from '../../types/domain';

export function createOrderService(repository: OrderRepository, payments: PaymentProvider): OrderServiceContract {
  return {
    createOrder(input: CreateOrderInput): Promise<Order> {
      return repository.create(input);
    },
    getOrderDetail(id: string): Promise<Order | null> {
      return repository.getById(id);
    },
    checkPaymentStatus(orderId: string): Promise<PaymentStatus> {
      return payments.checkStatus(orderId);
    },
    handlePaymentNotification(payload: unknown): Promise<PaymentStatus> {
      return payments.handleNotification(payload);
    },
  };
}

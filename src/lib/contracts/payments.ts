import type { Payment, PaymentStatus } from '../../types/domain';

export type CreatePaymentInput = {
  orderId: string;
  amount: number;
  customerName: string;
  customerWhatsapp: string;
};

export interface PaymentProvider {
  createTransaction(input: CreatePaymentInput): Promise<Payment>;
  checkStatus(orderId: string): Promise<PaymentStatus>;
  handleNotification(payload: unknown): Promise<PaymentStatus>;
}

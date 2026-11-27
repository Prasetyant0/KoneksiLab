import type { PaymentProvider, CreatePaymentInput } from '../../lib/contracts/payments';
import type { Payment } from '../../types/domain';

export function createPaymentService(provider: PaymentProvider) {
  return {
    createPayment(input: CreatePaymentInput): Promise<Payment> {
      return provider.createTransaction(input);
    },
  };
}

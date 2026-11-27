export type Service = {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  scope: string[];
  icon: 'globe' | 'network' | 'life-buoy' | 'wrench';
};

export type PricingPlan = {
  id: string;
  name: string;
  projectPrice: string;
  maintenancePrice: string;
};

export type Customer = {
  name: string;
  businessName: string;
  whatsapp: string;
};

export type Order = {
  id: string;
  customer: Customer;
  serviceId: string;
  planId?: string;
  needsDescription: string;
  createdAt: string;
};

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'expired' | 'refunded';

export type Payment = {
  id: string;
  orderId: string;
  amount: number;
  status: PaymentStatus;
  providerReference?: string;
};

import type { PricingPlan } from '../types/domain';

export const pricingPlans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    projectPrice: 'Rp1.500.000–Rp2.500.000',
    maintenancePrice: 'Rp150.000–Rp300.000/bulan',
  },
  {
    id: 'growth',
    name: 'Growth',
    projectPrice: 'Rp3.500.000–Rp6.000.000',
    maintenancePrice: 'Rp350.000–Rp600.000/bulan',
  },
];

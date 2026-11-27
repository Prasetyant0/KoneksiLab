import { services } from '../../data/services';
import type { ServiceRepository } from './serviceRepository';

export const mockServiceRepository: ServiceRepository = {
  async list() {
    return services;
  },
  async getById(id) {
    return services.find((service) => service.id === id) ?? null;
  },
};

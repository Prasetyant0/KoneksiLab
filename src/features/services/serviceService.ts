import type { Service } from '../../types/domain';
import type { ServiceRepository } from './serviceRepository';

export function createServiceService(repository: ServiceRepository) {
  return {
    listServices(): Promise<Service[]> {
      return repository.list();
    },
    getService(id: string): Promise<Service | null> {
      return repository.getById(id);
    },
  };
}

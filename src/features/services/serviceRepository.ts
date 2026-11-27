import type { Service } from '../../types/domain';

export interface ServiceRepository {
  list(): Promise<Service[]>;
  getById(id: string): Promise<Service | null>;
}

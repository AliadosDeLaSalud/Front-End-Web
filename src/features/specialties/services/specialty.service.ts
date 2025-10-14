import { apiClient } from '../../../core/config/axios.config';
import { API_CONFIG } from '../../../core/config/api.config';
import type { Specialty, SpecialtyFormData } from '../types/specialty.types';

export class SpecialtyService {
  static async getAll(): Promise<Specialty[]> {
    const response = await apiClient.get<Specialty[]>(API_CONFIG.ENDPOINTS.SPECIALTIES);
    return response.data;
  }

  static async getById(id: number): Promise<Specialty> {
    const response = await apiClient.get<Specialty>(`${API_CONFIG.ENDPOINTS.SPECIALTIES}/${id}`);
    return response.data;
  }

  static async create(data: SpecialtyFormData): Promise<Specialty> {
    const response = await apiClient.post<Specialty>(API_CONFIG.ENDPOINTS.SPECIALTIES, data);
    return response.data;
  }

  static async update(id: number, data: SpecialtyFormData): Promise<Specialty> {
    const response = await apiClient.put<Specialty>(
      `${API_CONFIG.ENDPOINTS.SPECIALTIES}/${id}`,
      data
    );
    return response.data;
  }

  static async delete(id: number): Promise<void> {
    await apiClient.delete(`${API_CONFIG.ENDPOINTS.SPECIALTIES}/${id}`);
  }
}

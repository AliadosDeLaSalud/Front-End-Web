import { apiClient } from '../../../core/config/axios.config';
import { API_CONFIG } from '../../../core/config/api.config';
import type { Hospital, HospitalFormData } from '../types/hospital.types';

export class HospitalService {
  static async getAll(): Promise<Hospital[]> {
    const response = await apiClient.get<Hospital[]>(API_CONFIG.ENDPOINTS.HOSPITALS);
    return response.data;
  }

  static async getById(id: number): Promise<Hospital> {
    const response = await apiClient.get<Hospital>(`${API_CONFIG.ENDPOINTS.HOSPITALS}/${id}`);
    return response.data;
  }

  static async create(data: HospitalFormData): Promise<Hospital> {
    const response = await apiClient.post<Hospital>(API_CONFIG.ENDPOINTS.HOSPITALS, data);
    return response.data;
  }

  static async update(id: number, data: HospitalFormData): Promise<Hospital> {
    const response = await apiClient.put<Hospital>(
      `${API_CONFIG.ENDPOINTS.HOSPITALS}/${id}`,
      data
    );
    return response.data;
  }

  static async delete(id: number): Promise<void> {
    await apiClient.delete(`${API_CONFIG.ENDPOINTS.HOSPITALS}/${id}`);
  }
}

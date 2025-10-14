import { apiClient } from '../../../core/config/axios.config';
import { API_CONFIG } from '../../../core/config/api.config';
import type { Doctor, DoctorFormData, Person } from '../types/doctor.types';

export class DoctorService {
  static async getAll(): Promise<Doctor[]> {
    const response = await apiClient.get<Doctor[]>(API_CONFIG.ENDPOINTS.DOCTORS);
    return response.data;
  }

  static async getById(id: number): Promise<Doctor> {
    const response = await apiClient.get<Doctor>(`${API_CONFIG.ENDPOINTS.DOCTORS}/${id}`);
    return response.data;
  }

  static async create(data: DoctorFormData): Promise<Doctor> {
    const response = await apiClient.post<Doctor>(API_CONFIG.ENDPOINTS.DOCTORS, data);
    return response.data;
  }

  static async update(id: number, data: DoctorFormData): Promise<Doctor> {
    const response = await apiClient.put<Doctor>(
      `${API_CONFIG.ENDPOINTS.DOCTORS}/${id}`,
      data
    );
    return response.data;
  }

  static async delete(id: number): Promise<void> {
    await apiClient.delete(`${API_CONFIG.ENDPOINTS.DOCTORS}/${id}`);
  }

  static async searchPersons(query: string): Promise<Person[]> {
    const response = await apiClient.get<Person[]>(
      `${API_CONFIG.ENDPOINTS.PERSONS}/search?q=${encodeURIComponent(query)}`
    );
    return response.data;
  }

  static async getAllPersons(): Promise<Person[]> {
    const response = await apiClient.get<Person[]>(API_CONFIG.ENDPOINTS.PERSONS);
    return response.data;
  }
}

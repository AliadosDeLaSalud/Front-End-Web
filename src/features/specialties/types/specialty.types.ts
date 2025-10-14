export interface Specialty {
  specialtyId?: number;
  name: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SpecialtyFormData {
  name: string;
  description: string;
}

export interface Hospital {
  hospitalId?: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface HospitalFormData {
  name: string;
  address: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  country: string;
  postalCode?: string;
}

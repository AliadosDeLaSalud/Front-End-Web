export interface Person {
  personId: number;
  firstName: string;
  secondName: string;
  lastName: string;
  secondLastName: string;
  identification: string;
  age: string;
}

export interface Doctor {
  doctorId?: number;
  personId: number;
  specialtyId: number;
  hospitalId: number;
  licenseNumber: string;
  person?: Person;
  createdAt?: string;
  updatedAt?: string;
}

export interface DoctorFormData {
  personId: number;
  specialtyId: number;
  hospitalId: number;
  licenseNumber: string;
}


export enum Language {
  ZH_HK = 'zh_HK',
  ZH_CN = 'zh_CN',
  EN = 'en'
}

export enum ServiceCategory {
  GENERAL = 'GENERAL',
  ACUPUNCTURE = 'ACUPUNCTURE',
  MASSAGE = 'MASSAGE',
  BONE_SETTING = 'BONE_SETTING'
}

export interface Branch {
  id: string;
  name: Record<Language, string>;
  address: Record<Language, string>;
  phone: string;
}

export interface Doctor {
  id: string;
  name: Record<Language, string>;
  title: Record<Language, string>;
  specialties: Record<Language, string[]>;
  image: string;
  rating: number;
  availableCategories: ServiceCategory[];
  branchIds: string[]; // Doctors can practice at multiple branches
}

export interface Service {
  id: string;
  category: ServiceCategory;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  durationFirst: number; // minutes
  durationFollowup: number; // minutes
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  serviceId: string;
  branchId: string;
  date: string;
  time: string;
  isFirstVisit: boolean;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  paymentStatus: 'UNPAID' | 'DEPOSIT_PAID' | 'FULLY_PAID';
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  medicalHistory?: string;
  allergies?: string[];
  isBlacklisted: boolean;
  packages: Record<string, number>; // serviceId -> remaining credits
}

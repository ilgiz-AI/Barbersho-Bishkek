export interface Service {
  id: string;
  name: string;
  nameEn?: string;
  nameKy?: string;
  description: string;
  descriptionEn?: string;
  descriptionKy?: string;
  category: "hair" | "beard" | "complex" | "spa";
  durationMinutes: number;
  price: number;
}

export interface Master {
  id: string;
  name: string;
  nameEn?: string;
  nameKy?: string;
  role: string;
  roleEn?: string;
  roleKy?: string;
  experience: string;
  experienceEn?: string;
  experienceKy?: string;
  rating: number;
  reviewsCount: number;
  avatarUrl: string;
  specialties: string[];
  specialtiesEn?: string[];
  specialtiesKy?: string[];
}

export interface Booking {
  id: string;
  service: Service;
  master: Master;
  date: string;
  timeSlot: string;
  clientName: string;
  clientPhone: string;
  notes?: string;
  createdAt: string;
}

export interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

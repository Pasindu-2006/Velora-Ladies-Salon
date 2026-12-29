export type Category =
  | "Hair Care"
  | "Skin Care"
  | "Nail Care"
  | "Bridal and Makeup"
  | "Other";

export type Service = {
  id: string;
  name: string;
  category: Category;
  description: string;
  duration: number;
  price: number;
  image: string;
  active: boolean;
  featured: boolean;
};

export type Stylist = {
  id: string;
  name: string;
  specialties: Category[];
  photo: string;
  bio: string;
  workingHours: string;
  active: boolean;
};

export type AppointmentStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export type Appointment = {
  reference: string;
  serviceId: string;
  serviceName: string;
  price: number;
  stylistId: string;
  stylistName: string;
  date: string;
  startTime: string;
  duration: number;
  name: string;
  phone: string;
  email: string;
  note: string;
  status: AppointmentStatus;
  createdAt: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export type BlockedDate = {
  id: string;
  date: string;
  stylistId: string | "all";
  reason: string;
};

export type SlotOption = {
  time: string;
  label: string;
  availableStylists: Stylist[];
};

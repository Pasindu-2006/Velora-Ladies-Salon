import { createContext, useContext, ReactNode } from "react";
import { Appointment, BlockedDate, ContactMessage, Service, Stylist } from "../lib/types";
import { serviceSeed, stylistSeed, STORAGE_KEYS } from "../lib/constants";
import { useLocalStorageState, getColomboDateKeyFromOffset, generateReference } from "../lib/utils";

function createInitialAppointments(): Appointment[] {
  const tomorrow = getColomboDateKeyFromOffset(1);
  const twoDays = getColomboDateKeyFromOffset(2);
  return [
    {
      reference: generateReference(tomorrow),
      serviceId: "classic-facial",
      serviceName: "Classic Facial",
      price: 3500,
      stylistId: "stylist-b",
      stylistName: "Stylist B",
      date: tomorrow,
      startTime: "10:00",
      duration: 60,
      name: "Sample Client",
      phone: "+94 00 000 1111",
      email: "sample.client@example.com",
      note: "Prefers a quiet room if possible.",
      status: "Pending",
      createdAt: new Date().toISOString(),
    },
    {
      reference: generateReference(twoDays),
      serviceId: "haircut-styling",
      serviceName: "Haircut and Styling",
      price: 2000,
      stylistId: "stylist-a",
      stylistName: "Stylist A",
      date: twoDays,
      startTime: "11:00",
      duration: 60,
      name: "Demo Guest",
      phone: "+94 00 000 2222",
      email: "demo.guest@example.com",
      note: "Looking for a layered finish.",
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    },
  ];
}

function createInitialMessages(): ContactMessage[] {
  return [
    {
      id: "msg-1",
      name: "Sample Enquiry",
      phone: "+94 00 000 3333",
      email: "bride@example.com",
      message: "Hello, I would like to know if bridal trials are available on weekdays.",
      createdAt: new Date().toISOString(),
      read: false,
    },
  ];
}

function createInitialBlockedDates(): BlockedDate[] {
  return [
    {
      id: "blocked-1",
      date: getColomboDateKeyFromOffset(6),
      stylistId: "all",
      reason: "Sample holiday block",
    },
  ];
}

type SalonContextType = {
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
  stylists: Stylist[];
  setStylists: React.Dispatch<React.SetStateAction<Stylist[]>>;
  appointments: Appointment[];
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  messages: ContactMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ContactMessage[]>>;
  blockedDates: BlockedDate[];
  setBlockedDates: React.Dispatch<React.SetStateAction<BlockedDate[]>>;
  adminLoggedIn: boolean;
  setAdminLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

const SalonContext = createContext<SalonContextType | undefined>(undefined);

export function SalonProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useLocalStorageState<Service[]>(STORAGE_KEYS.services, serviceSeed);
  const [stylists, setStylists] = useLocalStorageState<Stylist[]>(STORAGE_KEYS.stylists, stylistSeed);
  const [appointments, setAppointments] = useLocalStorageState<Appointment[]>(
    STORAGE_KEYS.appointments,
    createInitialAppointments
  );
  const [messages, setMessages] = useLocalStorageState<ContactMessage[]>(
    STORAGE_KEYS.messages,
    createInitialMessages
  );
  const [blockedDates, setBlockedDates] = useLocalStorageState<BlockedDate[]>(
    STORAGE_KEYS.blockedDates,
    createInitialBlockedDates
  );
  const [adminLoggedIn, setAdminLoggedIn] = useLocalStorageState<boolean>(STORAGE_KEYS.adminSession, false);

  return (
    <SalonContext.Provider
      value={{
        services,
        setServices,
        stylists,
        setStylists,
        appointments,
        setAppointments,
        messages,
        setMessages,
        blockedDates,
        setBlockedDates,
        adminLoggedIn,
        setAdminLoggedIn,
      }}
    >
      {children}
    </SalonContext.Provider>
  );
}

export function useSalon() {
  const context = useContext(SalonContext);
  if (context === undefined) {
    throw new Error("useSalon must be used within a SalonProvider");
  }
  return context;
}

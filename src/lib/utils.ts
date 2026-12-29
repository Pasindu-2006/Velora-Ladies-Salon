import { useEffect, useState } from "react";
import { OPEN_TIME, CLOSING_WEEKDAY, CLOSING_SUNDAY } from "./constants";
import { Appointment, BlockedDate, Service, SlotOption, Stylist } from "./types";

export function readStoredValue<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useLocalStorageState<T>(key: string, initialValue: T | (() => T)) {
  const [state, setState] = useState<T>(() => {
    const fallback = typeof initialValue === "function" ? (initialValue as () => T)() : initialValue;
    return readStoredValue(key, fallback);
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignore localStorage write errors in restricted environments.
    }
  }, [key, state]);

  return [state, setState] as const;
}

export function parseTimeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function minutesToTime(totalMinutes: number) {
  const hours = Math.floor(totalMinutes / 60).toString().padStart(2, "0");
  const minutes = (totalMinutes % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function formatTime12Hour(time: string) {
  const [hourString, minuteString] = time.split(":");
  const hours = Number(hourString);
  const suffix = hours >= 12 ? "PM" : "AM";
  const normalized = hours % 12 === 0 ? 12 : hours % 12;
  return `${normalized}.${minuteString} ${suffix}`;
}

export function getDateFromKey(dateKey: string) {
  return new Date(`${dateKey}T00:00:00+05:30`);
}

export function getColomboDateKey(date = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Colombo" }).format(date);
}

export function getColomboDateKeyFromOffset(daysFromToday: number) {
  return getColomboDateKey(new Date(Date.now() + daysFromToday * 24 * 60 * 60 * 1000));
}

export function getColomboNowMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");
  return hour * 60 + minute;
}

export function formatLongDate(dateKey: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(getDateFromKey(dateKey));
}

export function getWeekday(dateKey: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    weekday: "long",
  }).format(getDateFromKey(dateKey));
}

export function getClosingTime(dateKey: string) {
  return getWeekday(dateKey) === "Sunday" ? CLOSING_SUNDAY : CLOSING_WEEKDAY;
}

export function formatPrice(value: number) {
  return `LKR ${value.toLocaleString("en-LK")}`;
}

export function generateReference(dateKey: string) {
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `VLR-${dateKey.replace(/-/g, "")}-${random}`;
}

export function timesOverlap(startA: string, durationA: number, startB: string, durationB: number) {
  const startMinutesA = parseTimeToMinutes(startA);
  const endMinutesA = startMinutesA + durationA;
  const startMinutesB = parseTimeToMinutes(startB);
  const endMinutesB = startMinutesB + durationB;
  return startMinutesA < endMinutesB && startMinutesB < endMinutesA;
}

export function isDateBlocked(dateKey: string, stylistId: string, blockedDates: BlockedDate[]) {
  return blockedDates.some(
    (blocked) =>
      blocked.date === dateKey && (blocked.stylistId === "all" || blocked.stylistId === stylistId)
  );
}

export function isSlotAvailable(
  stylistId: string,
  dateKey: string,
  startTime: string,
  duration: number,
  appointments: Appointment[],
  blockedDates: BlockedDate[],
  excludeReference?: string
) {
  const today = getColomboDateKey();
  if (dateKey < today) return false;

  if (dateKey === today && parseTimeToMinutes(startTime) <= getColomboNowMinutes()) {
    return false;
  }

  const openingMinutes = parseTimeToMinutes(OPEN_TIME);
  const startMinutes = parseTimeToMinutes(startTime);
  const closingMinutes = parseTimeToMinutes(getClosingTime(dateKey));
  
  if (startMinutes < openingMinutes || startMinutes + duration > closingMinutes) {
    return false;
  }

  if (isDateBlocked(dateKey, stylistId, blockedDates)) {
    return false;
  }

  return !appointments.some((appointment) => {
    if (appointment.reference === excludeReference) return false;
    if (appointment.status === "Cancelled") return false;
    return (
      appointment.date === dateKey &&
      appointment.stylistId === stylistId &&
      timesOverlap(startTime, duration, appointment.startTime, appointment.duration)
    );
  });
}

export function getEligibleStylists(service: Service, stylists: Stylist[]) {
  return stylists.filter((stylist) => stylist.active && stylist.specialties.includes(service.category));
}

export function getAvailableTimeSlots(
  service: Service,
  dateKey: string,
  stylistId: string,
  stylists: Stylist[],
  appointments: Appointment[],
  blockedDates: BlockedDate[]
) {
  if (!dateKey) return [] as SlotOption[];

  const eligibleStylists = getEligibleStylists(service, stylists);
  const openingMinutes = parseTimeToMinutes(OPEN_TIME);
  const closingMinutes = parseTimeToMinutes(getClosingTime(dateKey));
  const slots: SlotOption[] = [];

  for (let timeMinutes = openingMinutes; timeMinutes + service.duration <= closingMinutes; timeMinutes += 30) {
    const time = minutesToTime(timeMinutes);
    const availableStylists = eligibleStylists.filter((stylist) =>
      isSlotAvailable(stylist.id, dateKey, time, service.duration, appointments, blockedDates)
    );

    if (stylistId === "any" && availableStylists.length > 0) {
      slots.push({
        time,
        label: `${formatTime12Hour(time)} · ${availableStylists.length} stylist${availableStylists.length > 1 ? "s" : ""} free`,
        availableStylists,
      });
    }

    if (stylistId !== "any") {
      const matchingStylist = availableStylists.filter((stylist) => stylist.id === stylistId);
      if (matchingStylist.length > 0) {
        slots.push({
          time,
          label: `${formatTime12Hour(time)} · available`,
          availableStylists: matchingStylist,
        });
      }
    }
  }

  return slots;
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import QRCode from "qrcode";
import { useSalon } from "../context/SalonContext";
import { SALON_WHATSAPP, SITE_URL, SALON_ADDRESS, SALON_PHONE, SALON_EMAIL } from "../lib/constants";
import { Appointment } from "../lib/types";
import { 
  getColomboDateKey, 
  getAvailableTimeSlots, 
  getEligibleStylists, 
  generateReference,
  formatPrice,
  formatLongDate,
  formatTime12Hour,
  escapeHtml,
  isSlotAvailable
} from "../lib/utils";
import { StatusBadge } from "../components/Layout";

type BookingForm = {
  serviceId: string;
  stylistId: string;
  date: string;
  startTime: string;
  name: string;
  phone: string;
  email: string;
  note: string;
  honeypot: string;
};

export function Book() {
  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get("service") || "";
  const { services, stylists, appointments, blockedDates, setAppointments } = useSalon();
  
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    serviceId: initialServiceId,
    stylistId: "any",
    date: "",
    startTime: "",
    name: "",
    phone: "",
    email: "",
    note: "",
    honeypot: "",
  });

  const [bookingErrors, setBookingErrors] = useState<Record<string, string>>({});
  const [bookingNotice, setBookingNotice] = useState("");
  const [bookingSaving, setBookingSaving] = useState(false);
  const [bookingDownloadBusy, setBookingDownloadBusy] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);

  const activeServices = services.filter((service) => service.active);
  const selectedService = activeServices.find((service) => service.id === bookingForm.serviceId) ?? null;
  const bookingStylists = selectedService ? getEligibleStylists(selectedService, stylists) : [];
  
  const today = getColomboDateKey();

  const bookingSlots = useMemo(() => {
    if (!selectedService || !bookingForm.date) return [];
    return getAvailableTimeSlots(
      selectedService,
      bookingForm.date,
      bookingForm.stylistId,
      stylists,
      appointments,
      blockedDates
    );
  }, [appointments, blockedDates, bookingForm.date, bookingForm.stylistId, selectedService, stylists]);

  useEffect(() => {
    if (!bookingForm.startTime || !selectedService || !bookingForm.date) return;
    if (!bookingSlots.some((slot) => slot.time === bookingForm.startTime)) {
      setBookingForm((current) => ({ ...current, startTime: "" }));
    }
  }, [bookingForm.date, bookingForm.serviceId, bookingForm.startTime, bookingForm.stylistId, bookingSlots, selectedService]);

  const resetBookingFieldError = (field: string) => {
    setBookingErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const validateBookingForm = () => {
    const nextErrors: Record<string, string> = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s]{7,20}$/;

    if (!selectedService) nextErrors.serviceId = "Please choose a service.";
    if (!bookingForm.date) nextErrors.date = "Please select a date.";
    if (!bookingForm.startTime) nextErrors.startTime = "Please select a time slot.";
    if (!bookingForm.name.trim()) nextErrors.name = "Please enter your name.";
    if (!phonePattern.test(bookingForm.phone.trim())) nextErrors.phone = "Please enter a valid phone number.";
    if (!emailPattern.test(bookingForm.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (bookingForm.note.length > 500) nextErrors.note = "Please keep the note under 500 characters.";
    if (bookingForm.date && bookingForm.date < today) nextErrors.date = "Past dates cannot be selected.";
    if (selectedService && bookingForm.date && bookingForm.startTime) {
      if (!bookingSlots.some((slot) => slot.time === bookingForm.startTime)) {
        nextErrors.startTime = "This time is no longer available. Please reload the slots.";
      }
    }
    return nextErrors;
  };

  const handleBookingSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBookingNotice("");
    setConfirmedAppointment(null);

    if (bookingForm.honeypot.trim()) {
      setBookingNotice("Your request has been received.");
      return;
    }

    const nextErrors = validateBookingForm();
    setBookingErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !selectedService) return;

    setBookingSaving(true);
    try {
      const matchingSlot = bookingSlots.find((slot) => slot.time === bookingForm.startTime);
      const assignedStylist =
        bookingForm.stylistId === "any"
          ? matchingSlot?.availableStylists[0]
          : bookingStylists.find((stylist) => stylist.id === bookingForm.stylistId);

      if (!assignedStylist) {
        setBookingErrors({ startTime: "This time is no longer available." });
        setBookingNotice("Please pick another time slot.");
        return;
      }

      if (
        !isSlotAvailable(
          assignedStylist.id,
          bookingForm.date,
          bookingForm.startTime,
          selectedService.duration,
          appointments,
          blockedDates
        )
      ) {
        setBookingErrors({ startTime: "This time is no longer available." });
        setBookingNotice("The selected slot was just taken. Please choose again.");
        return;
      }

      const appointment: Appointment = {
        reference: generateReference(bookingForm.date),
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        price: selectedService.price,
        stylistId: assignedStylist.id,
        stylistName: assignedStylist.name,
        date: bookingForm.date,
        startTime: bookingForm.startTime,
        duration: selectedService.duration,
        name: bookingForm.name.trim(),
        phone: bookingForm.phone.trim(),
        email: bookingForm.email.trim(),
        note: bookingForm.note.trim(),
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

      setAppointments((current) => [appointment, ...current]);
      setConfirmedAppointment(appointment);
      setBookingNotice(`Booking created successfully. Your reference is ${appointment.reference}.`);
      setBookingForm((current) => ({
        ...current,
        serviceId: "",
        stylistId: "any",
        date: "",
        startTime: "",
        note: "",
        honeypot: "",
      }));
      setBookingErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setBookingNotice("We could not save your booking. Please try again later.");
    } finally {
      setBookingSaving(false);
    }
  };

  const downloadConfirmationPdf = async (appointment: Appointment) => {
    setBookingDownloadBusy(true);
    setBookingNotice("");
    try {
      const qrValue = `${SITE_URL}/admin/booking/${appointment.reference}`;
      const qrDataUrl = await QRCode.toDataURL(qrValue, { margin: 1, width: 220, color: { dark: "#000000", light: "#FFFFFF" } });
      const popup = window.open("", "_blank", "noopener,noreferrer,width=900,height=1200");
      if (!popup) {
        setBookingNotice(`Popup blocked. Please allow popups and use reference ${appointment.reference}.`);
        return;
      }

      const note = appointment.note ? escapeHtml(appointment.note) : "-";
      const issuedDate = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(appointment.createdAt));

      popup.document.write(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Velora_${escapeHtml(appointment.reference)}.pdf</title>
    <style>
      body { margin: 0; padding: 32px; background: white; color: #111111; font-family: Inter, Arial, sans-serif; }
      .sheet { max-width: 760px; margin: 0 auto; }
      .header { display: flex; justify-content: space-between; gap: 24px; align-items: flex-start; border-bottom: 2px solid #4A2618; padding-bottom: 16px; }
      .logo { font-family: 'Playfair Display', serif; font-size: 28px; color: #4A2618; margin: 0 0 6px; }
      .muted { color: #444444; font-size: 13px; line-height: 1.5; }
      h1 { font-size: 22px; color: #4A2618; margin: 28px 0 10px; }
      .section-title { font-size: 14px; font-weight: 700; color: #4A2618; margin: 20px 0 10px; }
      table { width: 100%; border-collapse: collapse; font-size: 14px; }
      td { padding: 9px 0; border-bottom: 1px solid #d7c2b2; vertical-align: top; }
      td:first-child { width: 38%; font-weight: 600; }
      .top-grid { display: grid; grid-template-columns: 1fr 150px; gap: 20px; align-items: start; }
      .qr { text-align: center; }
      .qr img { width: 110px; height: 110px; display: block; margin: 0 auto 8px; }
      .terms { margin-top: 18px; font-size: 13px; line-height: 1.6; }
      .divider { height: 2px; background: #4A2618; margin: 24px 0; }
      .footer { margin-top: 28px; border-top: 1px solid #d7c2b2; padding-top: 16px; font-size: 13px; }
      @media print { body { padding: 0; } }
    </style>
  </head>
  <body>
    <div class="sheet">
      <div class="header">
        <div>
          <p class="logo">Velora Ladies Salon</p>
          <div class="muted">${escapeHtml(SALON_ADDRESS)}<br />${escapeHtml(SALON_PHONE)} · ${escapeHtml(SALON_EMAIL)}</div>
        </div>
        <div class="muted">Appointment Confirmation</div>
      </div>
      <h1>APPOINTMENT CONFIRMATION</h1>
      <div class="top-grid">
        <div>
          <div class="section-title">Booking Reference</div>
          <table>
            <tr><td>Reference number</td><td>${escapeHtml(appointment.reference)}</td></tr>
            <tr><td>Issued date</td><td>${escapeHtml(issuedDate)}</td></tr>
            <tr><td>Status</td><td>Pending</td></tr>
          </table>
        </div>
        <div class="qr">
          <img src="${qrDataUrl}" alt="QR code" />
          <div class="muted">For salon use<br />${escapeHtml(appointment.reference)}</div>
        </div>
      </div>
      <div class="section-title">Client Details</div>
      <table>
        <tr><td>Name</td><td>${escapeHtml(appointment.name)}</td></tr>
        <tr><td>Phone</td><td>${escapeHtml(appointment.phone)}</td></tr>
        <tr><td>Email</td><td>${escapeHtml(appointment.email)}</td></tr>
      </table>
      <div class="section-title">Appointment Details</div>
      <table>
        <tr><td>Service</td><td>${escapeHtml(appointment.serviceName)}</td></tr>
        <tr><td>Stylist</td><td>${escapeHtml(appointment.stylistName)}</td></tr>
        <tr><td>Date</td><td>${escapeHtml(formatLongDate(appointment.date))}</td></tr>
        <tr><td>Start time</td><td>${escapeHtml(formatTime12Hour(appointment.startTime))}</td></tr>
        <tr><td>Duration</td><td>${escapeHtml(String(appointment.duration))} minutes</td></tr>
      </table>
      <div class="section-title">Payment</div>
      <table>
        <tr><td>Amount</td><td>${escapeHtml(formatPrice(appointment.price))}</td></tr>
        <tr><td>Payable</td><td>At the salon</td></tr>
      </table>
      <div class="section-title">Note</div>
      <table>
        <tr><td>Client note</td><td>${note}</td></tr>
      </table>
      <div class="divider"></div>
      <div class="section-title">Terms</div>
      <div class="terms">
        • Please arrive 10 minutes before your appointment.<br />
        • To cancel or reschedule, contact us at least 24 hours before.<br />
        • This booking is subject to confirmation by the salon.
      </div>
      <div class="footer">Thank you for choosing Velora Ladies Salon.</div>
    </div>
    <script>window.onload = () => window.print();</script>
  </body>
</html>`);
      popup.document.close();
    } catch {
      setBookingNotice(`PDF generation failed. Please retry or save your reference number: ${appointment.reference}.`);
    } finally {
      setBookingDownloadBusy(false);
    }
  };

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl rounded-[2rem] bg-white/70 p-6 shadow-soft sm:p-8 lg:p-10"
      >
        <div className="grid gap-10 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="space-y-6">
            <div>
              <span className="section-label">Book appointment</span>
              <h1 className="font-heading mt-3 text-[2.5rem] font-semibold leading-tight text-[var(--color-cocoa)] sm:text-5xl">
                Pick your service, stylist, date and time in one place.
              </h1>
              <p className="mt-4 max-w-xl text-[1rem] leading-8 text-[rgba(42,26,20,0.76)]">
                Booking follows your salon rules: closed hours are blocked, past slots are hidden,
                and one stylist cannot be booked twice for the same time. If you select Any
                available, Velora assigns a free stylist before saving.
              </p>
            </div>

            <div className="rounded-[1.6rem] border border-[rgba(139,74,43,0.12)] bg-[rgba(230,211,193,0.34)] p-6">
              <h2 className="font-heading text-2xl font-semibold text-[var(--color-cocoa)]">Opening hours</h2>
              <div className="mt-3 grid gap-3 text-sm text-[rgba(42,26,20,0.78)] sm:grid-cols-2">
                <p>Monday to Saturday · 9.00 AM - 7.00 PM</p>
                <p>Sunday · 9.00 AM - 4.00 PM</p>
              </div>
              <p className="mt-4 text-[0.85rem] leading-6 text-[rgba(42,26,20,0.66)]">
                Payment is taken at the salon. Bookings stay Pending until confirmed by WhatsApp.
              </p>
            </div>

            <AnimatePresence>
              {confirmedAppointment && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="overflow-hidden"
                >
                  <div className="rounded-[1.7rem] border border-[rgba(76,122,70,0.18)] bg-[rgba(244,250,244,0.88)] p-6 shadow-sm">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#2f5f31]">Booking saved</p>
                        <h3 className="font-heading mt-2 text-3xl font-semibold text-[var(--color-cocoa)]">
                          {confirmedAppointment.reference}
                        </h3>
                      </div>
                      <StatusBadge status={confirmedAppointment.status} />
                    </div>
                    <div className="mt-5 grid gap-3 text-[0.95rem] leading-7 text-[rgba(42,26,20,0.76)] sm:grid-cols-2">
                      <p><strong>Service:</strong> {confirmedAppointment.serviceName}</p>
                      <p><strong>Stylist:</strong> {confirmedAppointment.stylistName}</p>
                      <p><strong>Date:</strong> {formatLongDate(confirmedAppointment.date)}</p>
                      <p><strong>Time:</strong> {formatTime12Hour(confirmedAppointment.startTime)}</p>
                    </div>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <button
                        className="btn-primary"
                        disabled={bookingDownloadBusy}
                        onClick={() => downloadConfirmationPdf(confirmedAppointment)}
                        type="button"
                      >
                        {bookingDownloadBusy ? "Preparing PDF..." : "Download PDF"}
                      </button>
                      <a className="btn-secondary" href={`https://wa.me/${SALON_WHATSAPP.replace(/\D/g, "")}`}>
                        Contact by WhatsApp
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card-surface rounded-[2rem] p-6 sm:p-8"
          >
            <form className="space-y-6" onSubmit={handleBookingSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold">Select service</span>
                  <select
                    className="field"
                    onChange={(event) => {
                      setBookingForm((current) => ({ ...current, serviceId: event.target.value, stylistId: "any", startTime: "" }));
                      resetBookingFieldError("serviceId");
                    }}
                    value={bookingForm.serviceId}
                  >
                    <option value="">Choose a service</option>
                    {activeServices.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} · {formatPrice(service.price)}
                      </option>
                    ))}
                  </select>
                  {bookingErrors.serviceId && <p className="text-sm text-[#8a342b]">{bookingErrors.serviceId}</p>}
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold">Select stylist</span>
                  <select
                    className="field"
                    disabled={!selectedService}
                    onChange={(event) => setBookingForm((current) => ({ ...current, stylistId: event.target.value, startTime: "" }))}
                    value={bookingForm.stylistId}
                  >
                    <option value="any">Any available</option>
                    {bookingStylists.map((stylist) => (
                      <option key={stylist.id} value={stylist.id}>{stylist.name}</option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold">Select date</span>
                  <input
                    className="field"
                    min={today}
                    onChange={(event) => {
                      setBookingForm((current) => ({ ...current, date: event.target.value, startTime: "" }));
                      resetBookingFieldError("date");
                    }}
                    type="date"
                    value={bookingForm.date}
                  />
                  {bookingErrors.date && <p className="text-sm text-[#8a342b]">{bookingErrors.date}</p>}
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold">Select time slot</span>
                  <select
                    className="field"
                    disabled={!selectedService || !bookingForm.date}
                    onChange={(event) => {
                      setBookingForm((current) => ({ ...current, startTime: event.target.value }));
                      resetBookingFieldError("startTime");
                    }}
                    value={bookingForm.startTime}
                  >
                    <option value="">Choose a time</option>
                    {bookingSlots.map((slot) => (
                      <option key={slot.time} value={slot.time}>{slot.label}</option>
                    ))}
                  </select>
                  {bookingErrors.startTime && <p className="text-sm text-[#8a342b]">{bookingErrors.startTime}</p>}
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold">Full name</span>
                  <input
                    className="field"
                    maxLength={80}
                    onChange={(event) => { setBookingForm((current) => ({ ...current, name: event.target.value })); resetBookingFieldError("name"); }}
                    placeholder="Your name"
                    value={bookingForm.name}
                  />
                  {bookingErrors.name && <p className="text-sm text-[#8a342b]">{bookingErrors.name}</p>}
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-semibold">Phone number</span>
                  <input
                    className="field"
                    maxLength={20}
                    onChange={(event) => { setBookingForm((current) => ({ ...current, phone: event.target.value })); resetBookingFieldError("phone"); }}
                    placeholder="+94 00 000 0000"
                    value={bookingForm.phone}
                  />
                  {bookingErrors.phone && <p className="text-sm text-[#8a342b]">{bookingErrors.phone}</p>}
                </label>

                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm font-semibold">Email address</span>
                  <input
                    className="field"
                    maxLength={120}
                    onChange={(event) => { setBookingForm((current) => ({ ...current, email: event.target.value })); resetBookingFieldError("email"); }}
                    placeholder="you@example.com"
                    type="email"
                    value={bookingForm.email}
                  />
                  {bookingErrors.email && <p className="text-sm text-[#8a342b]">{bookingErrors.email}</p>}
                </label>

                <label className="hidden">
                  <span>Leave this field empty</span>
                  <input onChange={(event) => setBookingForm((current) => ({ ...current, honeypot: event.target.value }))} tabIndex={-1} value={bookingForm.honeypot} />
                </label>

                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm font-semibold">Note</span>
                  <textarea
                    className="field min-h-24"
                    maxLength={500}
                    onChange={(event) => { setBookingForm((current) => ({ ...current, note: event.target.value })); resetBookingFieldError("note"); }}
                    placeholder="Anything we should know before the appointment?"
                    value={bookingForm.note}
                  />
                  {bookingErrors.note && <p className="text-sm text-[#8a342b]">{bookingErrors.note}</p>}
                </label>
              </div>

              <div className="rounded-[1.4rem] border border-[rgba(139,74,43,0.12)] bg-[rgba(255,255,255,0.5)] p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-heading text-xl font-semibold text-[var(--color-cocoa)]">Booking summary</h3>
                  {selectedService && <span className="badge badge-neutral">{selectedService.duration} min</span>}
                </div>
                <div className="mt-3 grid gap-2 text-[0.9rem] leading-6 text-[rgba(42,26,20,0.78)] sm:grid-cols-2">
                  <p><strong>Service:</strong> {selectedService?.name ?? "—"}</p>
                  <p><strong>Price:</strong> {selectedService ? formatPrice(selectedService.price) : "—"}</p>
                  <p><strong>Date:</strong> {bookingForm.date ? formatLongDate(bookingForm.date) : "—"}</p>
                  <p><strong>Time:</strong> {bookingForm.startTime ? formatTime12Hour(bookingForm.startTime) : "—"}</p>
                  <p><strong>Stylist:</strong> {bookingForm.stylistId === "any" ? "Any available" : bookingStylists.find((s) => s.id === bookingForm.stylistId)?.name ?? "—"}</p>
                </div>
              </div>

              {bookingNotice && (
                <div className="rounded-2xl border border-[rgba(139,74,43,0.12)] bg-white/85 px-4 py-3 text-sm text-[rgba(42,26,20,0.74)]">
                  {bookingNotice}
                </div>
              )}

              <button className="btn-primary w-full shadow-lg" disabled={bookingSaving} type="submit">
                {bookingSaving ? "Saving booking..." : "Confirm Booking"}
              </button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

import { motion } from "motion/react";
import { useSalon } from "../../context/SalonContext";
import { getColomboDateKey, getColomboDateKeyFromOffset, formatLongDate, formatTime12Hour } from "../../lib/utils";
import { StatusBadge } from "../../components/Layout";

export function Dashboard() {
  const { appointments, messages } = useSalon();
  const today = getColomboDateKey();
  const week = getColomboDateKeyFromOffset(7);

  const todayAppts = appointments.filter(a => a.date === today && a.status !== "Cancelled");
  const pending = appointments.filter(a => a.status === "Pending");
  const upcoming = appointments.filter(a => a.date >= today && a.date <= week && a.status !== "Cancelled");
  const unread = messages.filter(m => !m.read).length;

  const cards = [
    { label: "Today", value: todayAppts.length, sub: "Appointments scheduled", color: "from-neutral-100 to-white" },
    { label: "Pending", value: pending.length, sub: "Awaiting confirmation", color: "from-neutral-100 to-white" },
    { label: "This Week", value: upcoming.length, sub: "Upcoming bookings", color: "from-neutral-100 to-white" },
    { label: "Messages", value: unread, sub: "Unread enquiries", color: "from-neutral-100 to-white" },
  ];

  return (
    <div className="space-y-8 bg-white text-black rounded-2xl p-6 sm:p-8 border border-black/15">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-black">Dashboard</h1>
        <p className="mt-1.5 text-base text-black/65">{formatLongDate(today)} · Velora Ladies Salon</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`rounded-2xl bg-gradient-to-br ${c.color} border border-black/15 p-6 shadow-sm`}
          >
            <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-black/60 font-medium">{c.label}</p>
            <p className="mt-3 text-5xl font-semibold text-black">{c.value}</p>
            <p className="mt-2 text-sm text-black/65">{c.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white border border-black/15 p-6 shadow-sm">
          <h2 className="font-heading text-xl sm:text-2xl font-semibold text-black">Today&apos;s Appointments</h2>
          <div className="mt-4 space-y-3">
            {todayAppts.length > 0 ? todayAppts.map(a => (
              <div key={a.reference} className="flex items-center justify-between gap-4 rounded-xl bg-neutral-50 border border-black/15 p-4">
                <div>
                  <p className="font-medium text-black text-base">{a.serviceName}</p>
                  <p className="text-sm text-black/65 mt-0.5">{a.name} · {formatTime12Hour(a.startTime)} · {a.stylistName}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            )) : <p className="text-base text-black/60 py-6 text-center">No appointments today.</p>}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-black/15 p-6 shadow-sm">
          <h2 className="font-heading text-xl sm:text-2xl font-semibold text-black">Recent Bookings</h2>
          <div className="mt-4 space-y-3">
            {appointments.slice(0, 5).map(a => (
              <div key={a.reference} className="flex items-center justify-between gap-4 rounded-xl bg-neutral-50 border border-black/15 p-4">
                <div>
                  <p className="font-mono text-base font-semibold text-black">{a.reference}</p>
                  <p className="text-sm text-black/65 mt-0.5">{a.name} · {a.serviceName}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
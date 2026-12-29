import { useState } from "react";
import { motion } from "motion/react";
import { useSalon } from "../../context/SalonContext";
import { AppointmentStatus } from "../../lib/types";
import { formatLongDate, formatTime12Hour } from "../../lib/utils";
import { StatusBadge } from "../../components/Layout";

export function Appointments() {
  const { appointments, setAppointments } = useSalon();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "All">("All");

  const filtered = appointments.filter(a => {
    const ms = statusFilter === "All" || a.status === statusFilter;
    const q = search.trim().toLowerCase();
    const mq = q.length === 0 || a.name.toLowerCase().includes(q) || a.phone.includes(q) || a.reference.toLowerCase().includes(q);
    return ms && mq;
  });

  const update = (ref: string, status: AppointmentStatus) => {
    setAppointments(c => c.map(a => a.reference === ref ? { ...a, status } : a));
  };

  const remove = (ref: string) => {
    if (!confirm(`Permanently delete ${ref}?`)) return;
    setAppointments(c => c.filter(a => a.reference !== ref));
  };

  return (
    <div className="space-y-6 bg-white text-black rounded-2xl p-6 sm:p-8 border border-black/15">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-black">Appointments</h1>
        <p className="text-base text-black/65 font-medium">{filtered.length} records</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          className="flex-1 rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black placeholder:text-black/45 transition-colors"
          placeholder="Search reference, name, phone…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black sm:w-52 transition-colors"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as AppointmentStatus | "All")}
        >
          <option value="All">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((a, i) => (
          <motion.div
            key={a.reference}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="rounded-2xl bg-neutral-50 border border-black/15 p-5 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-base font-semibold text-black">{a.reference}</span>
                  <StatusBadge status={a.status} />
                </div>
                <p className="text-base font-medium text-black">{a.name} · {a.phone}</p>
                <p className="text-base text-black/75">{a.serviceName} · {a.stylistName}</p>
                <p className="text-sm sm:text-base text-black/65">{formatLongDate(a.date)} · {formatTime12Hour(a.startTime)} · {a.duration} min</p>
                {a.note && (
                  <p className="text-sm text-black/75 mt-2 bg-white border border-black/15 rounded-lg px-3.5 py-2.5">
                    Note: {a.note}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {a.status === "Pending" && (
                  <button
                    className="rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                    onClick={() => update(a.reference, "Confirmed")}
                  >
                    Confirm
                  </button>
                )}
                {a.status === "Confirmed" && (
                  <button
                    className="rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
                    onClick={() => update(a.reference, "Completed")}
                  >
                    Complete
                  </button>
                )}
                {a.status !== "Cancelled" && a.status !== "Completed" && (
                  <button
                    className="rounded-lg border border-black/25 bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-100"
                    onClick={() => update(a.reference, "Cancelled")}
                  >
                    Cancel
                  </button>
                )}
                <a
                  href={`https://wa.me/${a.phone.replace(/\D/g, "")}`}
                  className="rounded-lg border border-black/25 bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-neutral-100 transition-colors"
                >
                  WhatsApp
                </a>
                <button
                  className="rounded-lg border border-black/25 bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-black hover:text-white transition-colors"
                  onClick={() => remove(a.reference)}
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-base text-black/60 py-12">No appointments found.</p>
        )}
      </div>
    </div>
  );
}
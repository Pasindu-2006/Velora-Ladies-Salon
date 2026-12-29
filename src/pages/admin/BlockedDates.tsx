import { useState } from "react";
import { motion } from "motion/react";
import { useSalon } from "../../context/SalonContext";
import { BlockedDate } from "../../lib/types";
import { getColomboDateKey, formatLongDate } from "../../lib/utils";

export function AdminBlockedDates() {
  const { blockedDates, setBlockedDates, stylists } = useSalon();
  const today = getColomboDateKey();
  const [draft, setDraft] = useState({ date: "", stylistId: "all", reason: "" });

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.date || !draft.reason.trim()) return;
    const item: BlockedDate = { id: `b-${Date.now()}`, date: draft.date, stylistId: draft.stylistId, reason: draft.reason.trim() };
    setBlockedDates(c => [item, ...c]);
    setDraft({ date: "", stylistId: "all", reason: "" });
  };

  return (
    <div className="space-y-6 bg-white text-black rounded-2xl p-6 sm:p-8 border border-black/15">
      <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-black">Blocked Dates</h1>

      <form onSubmit={add} className="rounded-2xl bg-neutral-50 border border-black/15 p-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-semibold text-black mb-4">Block a Date</h2>
        <div className="grid gap-3.5 sm:grid-cols-3">
          <input
            type="date"
            min={today}
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black transition-colors"
            value={draft.date}
            onChange={e => setDraft({ ...draft, date: e.target.value })}
          />
          <select
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black transition-colors"
            value={draft.stylistId}
            onChange={e => setDraft({ ...draft, stylistId: e.target.value })}
          >
            <option value="all">All stylists</option>
            {stylists.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <input
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black placeholder:text-black/45 transition-colors"
            placeholder="Reason"
            value={draft.reason}
            onChange={e => setDraft({ ...draft, reason: e.target.value })}
          />
        </div>
        <button
          type="submit"
          className="mt-4 rounded-xl bg-black px-6 py-3 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
        >
          Save
        </button>
      </form>

      <div className="space-y-3">
        {blockedDates.map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-neutral-50 border border-black/15 p-5 sm:p-6 shadow-sm"
          >
            <div>
              <p className="font-semibold text-black text-base sm:text-lg">{formatLongDate(b.date)}</p>
              <p className="text-sm sm:text-base text-black/65 mt-0.5">
                {b.stylistId === "all" ? "All stylists" : stylists.find(s => s.id === b.stylistId)?.name ?? b.stylistId} · {b.reason}
              </p>
            </div>
            <button
              className="rounded-lg border border-black/25 bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-black hover:text-white transition-colors shrink-0"
              onClick={() => setBlockedDates(c => c.filter(x => x.id !== b.id))}
            >
              Remove
            </button>
          </motion.div>
        ))}
        {blockedDates.length === 0 && (
          <p className="text-center text-base text-black/60 py-8">No blocked dates.</p>
        )}
      </div>
    </div>
  );
}
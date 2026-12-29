import { motion } from "motion/react";
import { useSalon } from "../../context/SalonContext";
import { SalonImage } from "../../components/Layout";

export function AdminStylists() {
  const { stylists, setStylists } = useSalon();

  return (
    <div className="space-y-6 bg-white text-black rounded-2xl p-6 sm:p-8 border border-black/15">
      <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-black">Stylists</h1>

      <div className="grid gap-5 md:grid-cols-2">
        {stylists.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl bg-neutral-50 border border-black/15 p-6 shadow-sm"
          >
            <div className="flex items-center gap-4 mb-5">
              <SalonImage
                src={s.photo}
                alt={s.name}
                className="h-16 w-16 rounded-full object-cover border-2 border-black/20"
              />
              <div>
                <h2 className="font-semibold text-black text-lg sm:text-xl">{s.name}</h2>
                <p className="text-sm text-black/65 font-medium">{s.specialties.join(" · ")}</p>
              </div>
            </div>

            <label className="block space-y-1.5 mb-3.5">
              <span className="text-sm text-black/70 font-medium">Bio</span>
              <textarea
                className="w-full rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black min-h-24 resize-y transition-colors"
                value={s.bio}
                onChange={e => setStylists(c => c.map(x => x.id === s.id ? { ...x, bio: e.target.value } : x))}
              />
            </label>

            <label className="block space-y-1.5 mb-4">
              <span className="text-sm text-black/70 font-medium">Working Hours</span>
              <input
                className="w-full rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black transition-colors"
                value={s.workingHours}
                onChange={e => setStylists(c => c.map(x => x.id === s.id ? { ...x, workingHours: e.target.value } : x))}
              />
            </label>

            <label className="flex items-center gap-2.5 text-base text-black/80 cursor-pointer">
              <input
                type="checkbox"
                checked={s.active}
                onChange={e => setStylists(c => c.map(x => x.id === s.id ? { ...x, active: e.target.checked } : x))}
                className="h-4 w-4 accent-black"
              />
              Active for booking
            </label>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
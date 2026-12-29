import { useState } from "react";
import { motion } from "motion/react";
import { useSalon } from "../../context/SalonContext";
import { Category, Service } from "../../lib/types";
import { categoryOrder } from "../../lib/constants";
import { formatPrice, getColomboDateKey } from "../../lib/utils";

export function AdminServices() {
  const { services, setServices, appointments } = useSalon();
  const today = getColomboDateKey();
  const [catFilter, setCatFilter] = useState<Category | "All">("All");
  const [draft, setDraft] = useState({ name: "", category: "Hair Care" as Category, description: "", duration: "60", price: "2500", image: "/images/service-hair.jpg" });
  const [notice, setNotice] = useState("");

  const filtered = catFilter === "All" ? services : services.filter(s => s.category === catFilter);

  const addService = (e: React.FormEvent) => {
    e.preventDefault();
    const dur = Number(draft.duration);
    const pr = Number(draft.price);
    if (!draft.name.trim() || !draft.description.trim() || dur <= 0 || pr <= 0) { setNotice("Fill all fields correctly."); return; }
    const slug = draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `s-${Date.now()}`;
    const created: Service = { id: slug, name: draft.name.trim(), category: draft.category, description: draft.description.trim(), duration: dur, price: pr, image: draft.image.trim() || "/images/service-hair.jpg", active: true, featured: false };
    setServices(c => [created, ...c]);
    setDraft({ name: "", category: "Hair Care", description: "", duration: "60", price: "2500", image: "/images/service-hair.jpg" });
    setNotice(`${created.name} added.`);
  };

  const deleteService = (s: Service) => {
    const hasBookings = appointments.some(a => a.serviceId === s.id && a.date >= today && a.status !== "Cancelled");
    if (hasBookings) {
      setServices(c => c.map(x => x.id === s.id ? { ...x, active: false } : x));
      setNotice(`${s.name} has upcoming bookings — hidden instead.`);
    } else {
      if (!confirm(`Delete ${s.name}?`)) return;
      setServices(c => c.filter(x => x.id !== s.id));
      setNotice(`${s.name} deleted.`);
    }
  };

  return (
    <div className="space-y-6 bg-white text-black rounded-2xl p-6 sm:p-8 border border-black/15">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-black">Services</h1>
        <select
          className="rounded-xl border border-black/20 bg-white px-4 py-3 text-base text-black outline-none focus:border-black sm:w-56 transition-colors"
          value={catFilter}
          onChange={e => setCatFilter(e.target.value as Category | "All")}
        >
          <option value="All">All categories</option>
          {categoryOrder.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {notice && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-neutral-100 border border-black/20 px-4 py-3.5 text-base font-medium text-black"
        >
          {notice}
        </motion.div>
      )}

      <form onSubmit={addService} className="rounded-2xl bg-neutral-50 border border-black/15 p-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-semibold text-black mb-4">Add New Service</h2>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          <input
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black placeholder:text-black/45 transition-colors"
            placeholder="Service name"
            value={draft.name}
            onChange={e => setDraft({ ...draft, name: e.target.value })}
          />
          <select
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black transition-colors"
            value={draft.category}
            onChange={e => setDraft({ ...draft, category: e.target.value as Category })}
          >
            {categoryOrder.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black placeholder:text-black/45 transition-colors"
            placeholder="Image URL"
            value={draft.image}
            onChange={e => setDraft({ ...draft, image: e.target.value })}
          />
          <input
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black placeholder:text-black/45 transition-colors"
            type="number"
            min={30}
            placeholder="Duration (min)"
            value={draft.duration}
            onChange={e => setDraft({ ...draft, duration: e.target.value })}
          />
          <input
            className="rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black placeholder:text-black/45 transition-colors"
            type="number"
            min={100}
            placeholder="Price (LKR)"
            value={draft.price}
            onChange={e => setDraft({ ...draft, price: e.target.value })}
          />
          <button
            type="submit"
            className="rounded-xl bg-black px-4 py-3.5 text-base font-semibold text-white hover:bg-neutral-800 transition-colors"
          >
            Add Service
          </button>
        </div>
        <textarea
          className="mt-3.5 w-full rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-black outline-none focus:border-black placeholder:text-black/45 min-h-24 resize-y transition-colors"
          placeholder="Description"
          value={draft.description}
          onChange={e => setDraft({ ...draft, description: e.target.value })}
        />
      </form>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className={`rounded-2xl bg-neutral-50 border border-black/15 p-5 sm:p-6 shadow-sm ${!s.active ? "opacity-50" : ""}`}
          >
            <div className="flex justify-between items-start gap-3">
              <div>
                <h3 className="font-semibold text-black text-lg">{s.name}</h3>
                <p className="text-sm text-black/60 font-medium mt-0.5">{s.category}</p>
              </div>
              <button
                className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
                onClick={() => deleteService(s)}
              >
                Delete
              </button>
            </div>
            <p className="text-base text-black/70 mt-2.5 leading-6 line-clamp-2">{s.description}</p>
            <div className="mt-3.5 flex items-center gap-3 text-base">
              <span className="text-black/65">{s.duration} min</span>
              <span className="text-black font-semibold">{formatPrice(s.price)}</span>
            </div>
            <div className="mt-4 flex items-center gap-5">
              <label className="flex items-center gap-2 text-sm sm:text-base text-black/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={s.active}
                  onChange={e => setServices(c => c.map(x => x.id === s.id ? { ...x, active: e.target.checked } : x))}
                  className="h-4 w-4 accent-black"
                />
                Visible
              </label>
              <label className="flex items-center gap-2 text-sm sm:text-base text-black/75 cursor-pointer">
                <input
                  type="checkbox"
                  checked={s.featured}
                  onChange={e => setServices(c => c.map(x => x.id === s.id ? { ...x, featured: e.target.checked } : x))}
                  className="h-4 w-4 accent-black"
                />
                Featured
              </label>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
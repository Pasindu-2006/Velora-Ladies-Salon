import { motion } from "motion/react";
import { useSalon } from "../../context/SalonContext";

export function AdminMessages() {
  const { messages, setMessages } = useSalon();

  return (
    <div className="space-y-6 bg-white text-black rounded-2xl p-6 sm:p-8 border border-black/15">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-black">Messages</h1>
        <span className="text-base text-black/65 font-medium">
          {messages.filter(m => !m.read).length} unread
        </span>
      </div>

      <div className="space-y-3.5">
        {messages.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className={`rounded-2xl border p-5 sm:p-6 shadow-sm ${
              m.read
                ? "bg-white border-black/15"
                : "bg-neutral-50 border-black/35"
            }`}
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <h2 className="font-semibold text-black text-lg">{m.name}</h2>
                  {!m.read && <span className="inline-flex h-2.5 w-2.5 rounded-full bg-black" />}
                </div>
                <p className="text-sm sm:text-base text-black/65">
                  {m.phone || "No phone"}{m.email ? ` · ${m.email}` : ""}
                </p>
                <p className="text-base text-black/85 leading-7 mt-2">{m.message}</p>
                <p className="text-sm text-black/50 mt-2">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  className="rounded-lg border border-black/25 bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-neutral-100 transition-colors"
                  onClick={() => setMessages(c => c.map(x => x.id === m.id ? { ...x, read: !x.read } : x))}
                >
                  {m.read ? "Mark Unread" : "Mark Read"}
                </button>
                {m.phone && (
                  <a
                    href={`https://wa.me/${m.phone.replace(/\D/g, "")}`}
                    className="rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 transition-colors"
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
        {messages.length === 0 && (
          <p className="text-center text-base text-black/60 py-12">No messages yet.</p>
        )}
      </div>
    </div>
  );
}
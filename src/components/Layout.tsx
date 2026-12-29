import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { SALON_ADDRESS, SALON_EMAIL, SALON_PHONE, SALON_WHATSAPP } from "../lib/constants";

export function SalonImage({ src, alt, className, loading = "lazy" }: { src: string; alt: string; className: string; loading?: "eager" | "lazy" }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div aria-label={alt} className={`${className} flex items-center justify-center bg-sand/60 text-center text-sm font-semibold tracking-[0.2em] text-cocoa uppercase`} role="img">
        Velora
      </div>
    );
  }
  return <img alt={alt} className={className} loading={loading} onError={() => setFailed(true)} src={src} />;
}

export function StatusBadge({ status }: { status: string }) {
  const cn =
    status === "Confirmed" ? "badge badge-success"
    : status === "Completed" ? "badge badge-neutral"
    : status === "Cancelled" ? "badge badge-danger"
    : "badge badge-warning";
  return <span className={cn}>{status}</span>;
}

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "About Us", path: "/about" },
  { label: "Book", path: "/book" },
  { label: "Contact", path: "/contact" },
];

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator === "undefined" ? true : navigator.onLine);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const h = () => setIsOnline(window.navigator.onLine);
    window.addEventListener("online", h);
    window.addEventListener("offline", h);
    return () => { window.removeEventListener("online", h); window.removeEventListener("offline", h); };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-cream text-espresso flex flex-col">
      {!isOnline && (
        <div className="sticky top-0 z-50 border-b border-cocoa/20 bg-cocoa px-4 py-3 text-sm text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <p>You are offline.</p>
            <button className="btn-secondary !border-white/25 !bg-white/10 !px-4 !py-2 !text-white" onClick={() => window.location.reload()}>Retry</button>
          </div>
        </div>
      )}

      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "bg-cream/95 backdrop-blur-xl shadow-[0_1px_0_rgba(139,74,43,0.1)]" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="group text-left">
            <p className="font-heading text-[1.75rem] font-semibold tracking-[0.08em] text-cocoa transition-colors group-hover:text-chestnut">Velora</p>
            <p className="text-[0.65rem] uppercase tracking-[0.38em] text-chestnut/70">Ladies Salon</p>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = location.pathname === link.path || (link.path !== "/" && location.pathname.startsWith(link.path));
              return (
                <Link key={link.path} to={link.path} className={`relative px-4 py-2 rounded-full text-[0.9rem] font-medium transition-all duration-200 ${active ? "text-chestnut" : "text-espresso/70 hover:text-espresso"}`}>
                  {link.label}
                  {active && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-chestnut/8 -z-10" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/book" className="btn-primary !py-2.5 !px-5 !text-[0.85rem]">Book Appointment</Link>
          </div>

          <button aria-label="Toggle navigation" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cocoa/10 bg-white/60 backdrop-blur-sm lg:hidden hover:bg-white transition-colors" onClick={() => setMobileMenuOpen(c => !c)}>
            <motion.span animate={{ rotate: mobileMenuOpen ? 90 : 0 }} className="text-lg text-cocoa">
              {mobileMenuOpen ? "✕" : "☰"}
            </motion.span>
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" as const }}
              className="overflow-hidden border-t border-cocoa/8 bg-cream/98 backdrop-blur-xl px-4 pb-5 lg:hidden"
            >
              <nav className="mx-auto flex max-w-7xl flex-col gap-1 pt-3">
                {navLinks.map((link, i) => (
                  <motion.div key={link.path} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                    <Link to={link.path} className={`block rounded-xl px-4 py-3 text-[0.95rem] font-medium transition-colors ${location.pathname === link.path ? "bg-chestnut/8 text-chestnut" : "hover:bg-white/60"}`}>{link.label}</Link>
                  </motion.div>
                ))}
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <Link to="/book" className="btn-primary mt-3 w-full !text-[0.9rem]">Book Appointment</Link>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" as const }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-16 bg-cocoa px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-heading text-3xl font-semibold tracking-[0.08em]">Velora</p>
              <p className="mt-1.5 text-[0.7rem] uppercase tracking-[0.4em] text-white/50">Ladies Salon</p>
              <p className="mt-5 max-w-xs text-[0.9rem] leading-7 text-white/65">
                Modern salon care for women in Kandy — hair, skin, nails and bridal services in a calm, friendly setting.
              </p>
              <div className="mt-5 flex gap-3">
                {[
                  { href: `https://wa.me/${SALON_WHATSAPP.replace(/\D/g, "")}`, label: "W" },
                  { href: "https://www.instagram.com/velora.salon.sample", label: "I" },
                  { href: "https://www.facebook.com/", label: "F" },
                ].map(s => (
                  <a key={s.label} href={s.href} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[0.75rem] font-semibold text-white/60 transition-colors hover:bg-white/10 hover:text-white">{s.label}</a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-white/45">Quick links</p>
              <div className="mt-4 flex flex-col gap-2.5 text-[0.88rem] text-white/65">
                {navLinks.map(l => <Link key={l.path} to={l.path} className="hover:text-white transition-colors">{l.label}</Link>)}
              </div>
            </div>
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-white/45">Contact</p>
              <div className="mt-4 space-y-2.5 text-[0.88rem] leading-7 text-white/65">
                <p>{SALON_PHONE}</p>
                <p>{SALON_EMAIL}</p>
                <p className="text-white/55">{SALON_ADDRESS}</p>
              </div>
            </div>
            <div>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.25em] text-white/45">Hours</p>
              <div className="mt-4 space-y-2 text-[0.88rem] text-white/65">
                <p>Mon – Sat · 9 AM – 7 PM</p>
                <p>Sunday · 9 AM – 4 PM</p>
              </div>
              <div className="mt-5 space-y-2">
                <details className="text-[0.82rem] text-white/50 group">
                  <summary className="cursor-pointer hover:text-white/80 transition-colors">Privacy Policy</summary>
                  <p className="mt-2 leading-6 text-white/45">Velora collects only data needed for bookings and enquiries. Data retained up to 12 months. Contact {SALON_EMAIL} for access or deletion requests.</p>
                </details>
                <details className="text-[0.82rem] text-white/50 group">
                  <summary className="cursor-pointer hover:text-white/80 transition-colors">Terms &amp; Conditions</summary>
                  <p className="mt-2 leading-6 text-white/45">Bookings subject to confirmation. Cancel 24 hours before. Prices in LKR, payable at the salon. Laws of Sri Lanka apply.</p>
                </details>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-[0.78rem] text-white/40 sm:flex-row sm:justify-between">
            <p>© 2027 Velora Ladies Salon. All rights reserved.</p>
            <p>Sample project · Demo use only</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } }
};

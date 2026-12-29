import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useSalon } from "../context/SalonContext";
import { DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD } from "../lib/constants";

const sidebarLinks = [
  { label: "Dashboard", path: "/admin" },
  { label: "Appointments", path: "/admin/appointments" },
  { label: "Services", path: "/admin/services" },
  { label: "Stylists", path: "/admin/stylists" },
  { label: "Blocked Dates", path: "/admin/blocked" },
  { label: "Messages", path: "/admin/messages" },
];

export function AdminLayout() {
  const { adminLoggedIn, setAdminLoggedIn, messages } = useSalon();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState(DEMO_ADMIN_EMAIL);
  const [loginPass, setLoginPass] = useState(DEMO_ADMIN_PASSWORD);
  const [loginError, setLoginError] = useState("");

  const unread = messages.filter(m => !m.read).length;

  useEffect(() => { setSidebarOpen(false); }, [location.pathname]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail.trim().toLowerCase() === DEMO_ADMIN_EMAIL && loginPass === DEMO_ADMIN_PASSWORD) {
      setAdminLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid email or password.");
    }
  };

  if (!adminLoggedIn) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-block">
              <p className="font-heading text-3xl font-semibold text-white tracking-[0.08em]">Velora</p>
              <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/60">Admin Portal</p>
            </Link>
          </div>

          <form onSubmit={handleLogin} className="rounded-2xl bg-neutral-950 border border-white/15 p-8 shadow-2xl">
            <h1 className="font-heading text-2xl font-semibold text-white">Sign In</h1>
            <p className="mt-2 text-sm text-white/60">Demo access uses prefilled credentials below.</p>

            <div className="mt-6 space-y-4">
              <label className="block space-y-2">
                <span className="text-sm font-medium text-white/80">Email</span>
                <input className="w-full rounded-xl border border-white/20 bg-black px-4 py-3 text-white outline-none focus:border-white transition-colors" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} type="email" />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-white/80">Password</span>
                <input className="w-full rounded-xl border border-white/20 bg-black px-4 py-3 text-white outline-none focus:border-white transition-colors" value={loginPass} onChange={e => setLoginPass(e.target.value)} type="password" />
              </label>
            </div>

            {loginError && <p className="mt-4 text-sm text-white underline">{loginError}</p>}

            <button type="submit" className="mt-6 w-full rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition-colors hover:bg-white/90 shadow-lg">
              Sign In
            </button>

            <div className="mt-5 text-center">
              <Link to="/" className="text-sm text-white/50 hover:text-white transition-colors">← Back to website</Link>
            </div>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-black border-r border-white/15 fixed h-full z-30">
        <div className="p-6 border-b border-white/15">
          <Link to="/">
            <p className="font-heading text-2xl font-semibold text-white tracking-[0.08em]">Velora</p>
            <p className="text-[0.6rem] uppercase tracking-[0.4em] text-white/55 mt-0.5">Admin Portal</p>
          </Link>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {sidebarLinks.map(link => {
            const active = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path} className={`flex items-center px-4 py-3 rounded-xl text-[0.88rem] font-medium transition-all duration-200 ${active ? "bg-white text-black" : "text-white/65 hover:text-white hover:bg-white/10"}`}>
                <span>{link.label}</span>
                {link.label === "Messages" && unread > 0 && (
                  <span className={`ml-auto inline-flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem] font-semibold ${active ? "bg-black text-white" : "bg-white text-black"}`}>{unread}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/15">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center text-xs font-semibold">A</div>
            <div className="flex-1 min-w-0">
              <p className="text-[0.78rem] text-white truncate">Admin</p>
              <p className="text-[0.68rem] text-white/50 truncate">{DEMO_ADMIN_EMAIL}</p>
            </div>
          </div>
          <button onClick={() => { setAdminLoggedIn(false); navigate("/admin"); }} className="w-full rounded-lg border border-white/25 px-3 py-2 text-[0.78rem] text-white/80 hover:bg-white hover:text-black transition-all">
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-black border-b border-white/15 flex items-center justify-between px-4 h-14">
        <Link to="/">
          <span className="font-heading text-xl text-white font-semibold tracking-[0.06em]">Velora</span>
          <span className="text-[0.55rem] uppercase tracking-[0.3em] text-white/55 ml-2">Admin</span>
        </Link>
        <button onClick={() => setSidebarOpen(o => !o)} className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
          {sidebarOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/75 z-30 lg:hidden" />
            <motion.aside initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }} transition={{ type: "spring", bounce: 0, duration: 0.3 }} className="fixed left-0 top-0 h-full w-64 bg-black border-r border-white/15 z-40 lg:hidden flex flex-col">
              <div className="p-5 border-b border-white/15">
                <p className="font-heading text-xl text-white font-semibold">Velora Admin</p>
              </div>
              <nav className="flex-1 py-4 px-3 space-y-1">
                {sidebarLinks.map(link => {
                  const active = location.pathname === link.path;
                  return (
                    <Link key={link.path} to={link.path} className={`flex items-center px-4 py-3 rounded-xl text-[0.88rem] font-medium transition-all ${active ? "bg-white text-black" : "text-white/65 hover:text-white hover:bg-white/10"}`}>
                      <span>{link.label}</span>
                      {link.label === "Messages" && unread > 0 && (
                        <span className={`ml-auto inline-flex h-5 w-5 items-center justify-center rounded-full text-[0.65rem] font-semibold ${active ? "bg-black text-white" : "bg-white text-black"}`}>{unread}</span>
                      )}
                    </Link>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-white/15">
                <button onClick={() => { setAdminLoggedIn(false); navigate("/admin"); }} className="w-full rounded-lg border border-white/25 px-3 py-2 text-[0.78rem] text-white/80 hover:bg-white hover:text-black transition-all">Sign Out</button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 lg:ml-64 min-h-screen">
        <div className="pt-14 lg:pt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="p-4 sm:p-6 lg:p-8"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
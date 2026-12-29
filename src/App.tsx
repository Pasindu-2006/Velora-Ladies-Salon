import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SalonProvider } from "./context/SalonContext";
import { Layout } from "./components/Layout";
import { AdminLayout } from "./components/AdminLayout";
import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { About } from "./pages/About";
import { Book } from "./pages/Book";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";
import { Dashboard } from "./pages/admin/Dashboard";
import { Appointments } from "./pages/admin/Appointments";
import { AdminServices } from "./pages/admin/AdminServices";
import { AdminStylists } from "./pages/admin/Stylists";
import { AdminBlockedDates } from "./pages/admin/BlockedDates";
import { AdminMessages } from "./pages/admin/Messages";

export default function App() {
  return (
    <SalonProvider>
      <BrowserRouter>
        <Routes>
          {/* Public site */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="about" element={<About />} />
            <Route path="book" element={<Book />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin portal — separate layout */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="stylists" element={<AdminStylists />} />
            <Route path="blocked" element={<AdminBlockedDates />} />
            <Route path="messages" element={<AdminMessages />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SalonProvider>
  );
}

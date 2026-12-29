import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSalon } from "../context/SalonContext";
import { SALON_PHONE, SALON_WHATSAPP, SALON_ADDRESS } from "../lib/constants";
import { fadeUp, staggerContainer } from "../components/Layout";
import { ContactMessage } from "../lib/types";

const faqItems = [
  { question: "How do I book?", answer: "Choose a service, stylist, date and time in the booking section, then enter your details and confirm." },
  { question: "Is my booking confirmed immediately?", answer: "No. Your booking is marked Pending first. The salon confirms it by WhatsApp." },
  { question: "Do I need an account?", answer: "No. Velora does not require a customer account for bookings in this first version." },
  { question: "Can I choose my stylist?", answer: "Yes. You can select a specific stylist or choose Any available." },
  { question: "How do I cancel or reschedule?", answer: "Please call or WhatsApp us at least 24 hours before your time and share your reference number." },
  { question: "How do I pay?", answer: "Payment is made at the salon. No online payment is taken on this website." },
  { question: "What if I have allergies or sensitive skin?", answer: "Tell us before the service. A patch test may be advised depending on the treatment." },
];

export function Contact() {
  const { setMessages } = useSalon();
  
  const [contactForm, setContactForm] = useState({ name: "", phone: "", email: "", message: "", honeypot: "" });
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [contactSaving, setContactSaving] = useState(false);
  const [contactSuccess, setContactSuccess] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactSuccess("");
    if (contactForm.honeypot.trim()) {
      setContactSuccess("Thank you. Your message has been received.");
      return;
    }

    const nextErrors: Record<string, string> = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\+?[0-9\s]{0,20}$/;

    if (!contactForm.name.trim()) nextErrors.name = "Please enter your name.";
    if (!contactForm.message.trim()) nextErrors.message = "Please enter your message.";
    if (contactForm.email.trim() && !emailPattern.test(contactForm.email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (contactForm.phone.trim() && !phonePattern.test(contactForm.phone.trim())) nextErrors.phone = "Please enter a valid phone number.";

    setContactErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setContactSaving(true);
    try {
      const message: ContactMessage = {
        id: `msg-${Date.now()}`,
        name: contactForm.name.trim(),
        phone: contactForm.phone.trim(),
        email: contactForm.email.trim(),
        message: contactForm.message.trim(),
        createdAt: new Date().toISOString(),
        read: false,
      };
      setMessages((current) => [message, ...current]);
      setContactForm({ name: "", phone: "", email: "", message: "", honeypot: "" });
      setContactErrors({});
      setContactSuccess("Message sent. Our team will get back to you soon.");
    } catch {
      setContactSuccess("We could not send your message right now. Please try again later.");
    } finally {
      setContactSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-16 pb-16">
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="section-label">Contact us</span>
            <h1 className="font-heading mt-3 text-[2.5rem] font-semibold text-[var(--color-cocoa)] sm:text-5xl">
              Visit, call or message Velora Ladies Salon.
            </h1>
          </motion.div>

          <div className="grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="space-y-8">
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid gap-5 sm:grid-cols-2"
              >
                <motion.article variants={fadeUp} className="card-surface rounded-[1.6rem] p-6 transition-transform hover:-translate-y-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-chestnut)]">Phone</p>
                  <p className="mt-3 text-lg font-semibold text-[var(--color-cocoa)]">{SALON_PHONE}</p>
                  <p className="mt-2 text-sm text-[rgba(42,26,20,0.72)]">For bookings, reschedules and salon enquiries.</p>
                </motion.article>
                <motion.article variants={fadeUp} className="card-surface rounded-[1.6rem] p-6 transition-transform hover:-translate-y-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-chestnut)]">WhatsApp</p>
                  <a className="mt-3 block text-lg font-semibold text-[var(--color-cocoa)] hover:text-[var(--color-chestnut)] transition-colors" href={`https://wa.me/${SALON_WHATSAPP.replace(/\D/g, "")}`}>
                    {SALON_WHATSAPP}
                  </a>
                  <p className="mt-2 text-sm text-[rgba(42,26,20,0.72)]">Pending bookings are confirmed by WhatsApp.</p>
                </motion.article>
                <motion.article variants={fadeUp} className="card-surface rounded-[1.6rem] p-6 sm:col-span-2 transition-transform hover:-translate-y-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-chestnut)]">Address</p>
                  <p className="mt-3 text-lg font-semibold text-[var(--color-cocoa)]">{SALON_ADDRESS}</p>
                  <div className="mt-4 grid gap-2 text-sm text-[rgba(42,26,20,0.74)] sm:grid-cols-2">
                    <p>Monday to Saturday · 9.00 AM - 7.00 PM</p>
                    <p>Sunday · 9.00 AM - 4.00 PM</p>
                  </div>
                </motion.article>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="overflow-hidden rounded-[1.8rem] shadow-soft"
              >
                <iframe
                  allowFullScreen
                  className="h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Kandy%2C%20Sri%20Lanka&z=14&output=embed"
                  title="Velora Ladies Salon map"
                />
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card-surface rounded-[2rem] p-6 sm:p-10 shadow-soft"
            >
              <h2 className="font-heading text-3xl font-semibold text-[var(--color-cocoa)]">Send a message</h2>
              <p className="mt-3 text-[0.98rem] leading-7 text-[rgba(42,26,20,0.74)]">
                Ask about bridal consultations, availability, packages or anything else.
              </p>
              <form className="mt-8 space-y-5" onSubmit={handleContactSubmit}>
                <label className="space-y-2 block">
                  <span className="text-sm font-semibold">Name</span>
                  <input
                    className="field"
                    maxLength={80}
                    onChange={(event) => setContactForm((current) => ({ ...current, name: event.target.value }))}
                    placeholder="Your name"
                    value={contactForm.name}
                  />
                  {contactErrors.name && <p className="text-sm text-[#8a342b]">{contactErrors.name}</p>}
                </label>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="space-y-2 block">
                    <span className="text-sm font-semibold">Phone</span>
                    <input
                      className="field"
                      maxLength={20}
                      onChange={(event) => setContactForm((current) => ({ ...current, phone: event.target.value }))}
                      placeholder="Optional"
                      value={contactForm.phone}
                    />
                    {contactErrors.phone && <p className="text-sm text-[#8a342b]">{contactErrors.phone}</p>}
                  </label>
                  <label className="space-y-2 block">
                    <span className="text-sm font-semibold">Email</span>
                    <input
                      className="field"
                      maxLength={120}
                      onChange={(event) => setContactForm((current) => ({ ...current, email: event.target.value }))}
                      placeholder="Optional"
                      type="email"
                      value={contactForm.email}
                    />
                    {contactErrors.email && <p className="text-sm text-[#8a342b]">{contactErrors.email}</p>}
                  </label>
                </div>
                <label className="hidden">
                  <span>Leave this field empty</span>
                  <input onChange={(event) => setContactForm((current) => ({ ...current, honeypot: event.target.value }))} tabIndex={-1} value={contactForm.honeypot} />
                </label>
                <label className="space-y-2 block">
                  <span className="text-sm font-semibold">Message</span>
                  <textarea
                    className="field min-h-36 resize-y"
                    maxLength={1000}
                    onChange={(event) => setContactForm((current) => ({ ...current, message: event.target.value }))}
                    placeholder="How can we help?"
                    value={contactForm.message}
                  />
                  {contactErrors.message && <p className="text-sm text-[#8a342b]">{contactErrors.message}</p>}
                </label>
                
                <AnimatePresence>
                  {contactSuccess && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-2xl border border-[rgba(139,74,43,0.12)] bg-[#f4faf4] px-4 py-3 text-sm text-[#2f5f31] font-medium"
                    >
                      {contactSuccess}
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <button className="btn-primary w-full shadow-lg" disabled={contactSaving} type="submit">
                  {contactSaving ? "Sending..." : "Send Message"}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="section-label">FAQ</span>
            <h2 className="font-heading mt-3 text-[2rem] font-semibold text-[var(--color-cocoa)] sm:text-4xl">
              Helpful answers before you book.
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="card-surface rounded-[1.4rem] overflow-hidden"
              >
                <button 
                  className="w-full text-left p-5 md:px-6 md:py-5 flex justify-between items-center outline-none"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="text-lg font-semibold text-[var(--color-cocoa)] pr-4">{item.question}</span>
                  <span className={`text-[var(--color-chestnut)] transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}>▼</span>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0 text-[0.98rem] leading-7 text-[rgba(42,26,20,0.74)]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

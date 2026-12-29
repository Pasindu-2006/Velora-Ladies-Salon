import { Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useSalon } from "../context/SalonContext";
import { SalonImage, fadeUp, staggerContainer } from "../components/Layout";
import { formatPrice } from "../lib/utils";
import { SALON_WHATSAPP } from "../lib/constants";

const features = [
  { icon: "✦", title: "Expert Stylists", text: "Trained specialists in hair, skin, nails and bridal care — personal attention for every visit." },
  { icon: "◈", title: "Premium Products", text: "Safe, carefully selected products chosen with your hair type and skin sensitivity in mind." },
  { icon: "◇", title: "Transparent Pricing", text: "Clear prices in LKR before we begin. No surprises, no hidden charges." },
  { icon: "○", title: "Online Booking", text: "Pick your service, stylist, date and time online — receive your reference instantly." },
];

const stats = [
  { value: "15+", label: "Beauty Services" },
  { value: "4", label: "Specialist Stylists" },
  { value: "7", label: "Days Open" },
  { value: "500+", label: "Happy Clients" },
];

export function Home() {
  const { services, stylists } = useSalon();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featuredServices = services.filter((s) => s.active && s.featured).slice(0, 4);
  const activeStylists = stylists.filter(s => s.active);

  return (
    <div className="flex flex-col">
      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-center overflow-hidden">
        {/* Parallax background image */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 -top-[10%] -bottom-[10%]">
          <SalonImage src="/images/hero-banner.jpg" alt="Velora Ladies Salon hero" className="h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-cocoa/85 via-cocoa/60 to-cocoa/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/40 via-transparent to-transparent" />
        </motion.div>

        {/* Decorative floating circles */}
        <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute right-[12%] top-[18%] h-32 w-32 rounded-full border border-white/10 hidden xl:block" />
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute right-[22%] bottom-[22%] h-20 w-20 rounded-full border border-caramel/20 hidden xl:block" />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-28">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-heading italic text-caramel text-[0.95rem] tracking-[0.15em] uppercase"
            >
              Where Beauty Meets Confidence
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-heading mt-5 text-[3rem] sm:text-[4rem] xl:text-[4.5rem] leading-[1.05] font-semibold text-white"
            >
              Your Beauty,{" "}
              <span className="relative">
                Our Passion
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" as const }}
                  className="absolute -bottom-1 left-0 right-0 h-[3px] bg-caramel origin-left rounded-full"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-7 max-w-lg text-[1.05rem] leading-8 text-white/80"
            >
              Professional hair, skin, nail and bridal care in Kandy.
              A calm, modern salon designed for women who deserve to feel their best.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link to="/book" className="btn-primary !py-3.5 !px-7 !text-[0.95rem] !shadow-[0_20px_50px_rgba(139,74,43,0.4)]">
                Book Your Experience
                <span className="ml-1">→</span>
              </Link>
              <Link to="/services" className="btn-secondary !border-white/25 !bg-white/10 !text-white hover:!bg-white/20 !py-3.5 !px-7">
                View Services
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-12 flex items-center gap-5"
            >
              <div className="flex -space-x-3">
                {["/images/team-stylist.jpg", "/images/client-testimonial.jpg", "/images/team-stylist.jpg"].map((src, i) => (
                  <SalonImage key={i} src={src} alt="" className="h-10 w-10 rounded-full border-2 border-cocoa object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-caramel text-sm">★★★★★</div>
                <p className="text-[0.78rem] text-white/60 mt-0.5">Loved by 500+ clients · 4.9/5</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center pt-1.5">
            <div className="w-1 h-1.5 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-1 rounded-[1.5rem] bg-white/90 backdrop-blur-xl shadow-[0_30px_80px_rgba(74,38,24,0.12)] border border-cocoa/8 overflow-hidden"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="text-center py-7 px-4"
            >
              <p className="text-3xl sm:text-4xl font-semibold text-cocoa">{stat.value}</p>
              <p className="mt-1.5 text-[0.78rem] text-espresso/55 uppercase tracking-[0.12em]">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-2xl mx-auto">
            <span className="section-label">Why Velora</span>
            <h2 className="font-heading mt-3 text-[2rem] sm:text-[2.6rem] font-semibold text-cocoa leading-tight">
              Crafted for your comfort and confidence.
            </h2>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map((item) => (
              <motion.article variants={fadeUp} key={item.title} className="group relative card-surface rounded-[1.5rem] p-7 transition-all duration-300 hover:shadow-[0_30px_70px_rgba(74,38,24,0.14)] hover:-translate-y-1.5 overflow-hidden">
                <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-chestnut to-caramel group-hover:w-full transition-all duration-500 rounded-t-[1.5rem]" />
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-chestnut/8 text-xl text-chestnut transition-all duration-300 group-hover:bg-chestnut group-hover:text-white group-hover:scale-110">
                  {item.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold text-cocoa">{item.title}</h3>
                <p className="mt-3 text-[0.9rem] leading-7 text-espresso/65">{item.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── POPULAR SERVICES ─── */}
      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="section-label">Our Services</span>
              <h2 className="font-heading mt-3 text-[2rem] sm:text-[2.6rem] leading-tight font-semibold text-cocoa">
                Luxury Care For Every You
              </h2>
              <p className="mt-4 text-[0.95rem] leading-7 text-espresso/65">From precision cuts to transformative colour, we bring out the best in you.</p>
            </div>
            <Link to="/services" className="text-chestnut font-semibold text-[0.9rem] hover:underline underline-offset-4 shrink-0">View all services →</Link>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredServices.map((service) => (
              <motion.article
                variants={fadeUp}
                key={service.id}
                className="group card-surface overflow-hidden rounded-[1.5rem] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_35px_80px_rgba(74,38,24,0.15)]"
              >
                <div className="relative overflow-hidden">
                  <SalonImage alt={service.name} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110" src={service.image} />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-400">
                    <button className="btn-primary w-full !py-2.5 !text-[0.85rem]" onClick={() => navigate(`/book?service=${service.id}`)}>
                      Book Now →
                    </button>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge badge-neutral">{service.duration} min</span>
                    <span className="font-semibold text-chestnut text-[0.9rem]">{formatPrice(service.price)}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-cocoa line-clamp-1">{service.name}</h3>
                  <p className="text-[0.82rem] leading-6 text-espresso/60 line-clamp-2">{service.description}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── ABOUT PREVIEW ─── */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-cocoa p-8 md:p-12 text-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] overflow-hidden relative"
        >
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full border border-white/5" />
          <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full border border-caramel/10" />

          <div className="relative flex flex-col justify-center">
            <span className="section-label !text-caramel/80">More Than a Salon</span>
            <h2 className="font-heading mt-4 text-[2.2rem] sm:text-[2.8rem] font-semibold leading-[1.1]">
              It&apos;s Your Time.{" "}
              <span className="text-caramel">It&apos;s Your Glow.</span>
            </h2>
            <p className="mt-5 text-[0.95rem] leading-8 text-white/70 max-w-md">
              We create beautiful hair and moments of self-care that stay with you. Velora was created as a calm, friendly space where women feel at ease.
            </p>
            <Link to="/about" className="btn-secondary !border-white/20 !bg-white/8 !text-white hover:!bg-white/15 mt-7 w-fit">
              Our Story →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl">
              <SalonImage src="/images/about-salon-interior.jpg" alt="Salon interior" className="h-full w-full object-cover aspect-[3/4] hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden rounded-2xl mt-8">
              <SalonImage src="/images/products.jpg" alt="Products" className="h-full w-full object-cover aspect-[3/4] hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ─── TEAM ─── */}
      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-xl mx-auto">
            <span className="section-label">Meet the Team</span>
            <h2 className="font-heading mt-3 text-[2rem] sm:text-[2.4rem] font-semibold text-cocoa">Skilled hands, warm hearts.</h2>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {activeStylists.map(stylist => (
              <motion.article variants={fadeUp} key={stylist.id} className="group text-center">
                <div className="relative mx-auto w-36 h-36 rounded-full overflow-hidden border-[3px] border-sand shadow-sm transition-all duration-300 group-hover:border-chestnut group-hover:shadow-lg">
                  <SalonImage src={stylist.photo} alt={stylist.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-cocoa mt-5">{stylist.name}</h3>
                <p className="text-[0.78rem] text-chestnut mt-1">{stylist.specialties.join(" · ")}</p>
                <p className="text-[0.82rem] text-espresso/60 mt-2 leading-6 max-w-[18rem] mx-auto">{stylist.bio}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── TESTIMONIAL ─── */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex h-20 w-20 mx-auto rounded-full overflow-hidden border-[3px] border-sand shadow-sm">
            <SalonImage src="/images/client-testimonial.jpg" alt="Client" className="h-full w-full object-cover" />
          </div>
          <p className="font-heading text-[1.6rem] sm:text-[2rem] font-semibold text-cocoa leading-snug mt-7">
            &ldquo;A calm space and friendly staff. I always leave feeling beautiful and confident.&rdquo;
          </p>
          <p className="mt-4 text-[0.85rem] text-espresso/55">Sample Client · <span className="italic">Replace with a real testimonial before launch</span></p>
          <div className="flex justify-center gap-1 mt-3 text-caramel text-sm">★★★★★</div>
        </motion.div>
      </section>

      {/* ─── BRIDAL OFFER ─── */}
      <section className="px-4 py-6 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-7xl rounded-[2rem] overflow-hidden relative"
        >
          <SalonImage src="/images/offer-banner.jpg" alt="Bridal offer" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-cocoa/90 via-cocoa/70 to-cocoa/30" />
          <div className="relative px-8 py-16 md:px-14 md:py-20 max-w-xl">
            <span className="badge badge-neutral !bg-caramel/25 !text-caramel">Sample Offer</span>
            <h2 className="font-heading mt-5 text-[2rem] sm:text-[2.6rem] font-semibold text-white leading-tight">
              Bridal Season is Here
            </h2>
            <p className="mt-4 text-[0.95rem] leading-8 text-white/75">Book a bridal consultation and plan your look in a calm, personalised way.</p>
            <Link to="/contact" className="btn-primary mt-7 !bg-white !text-cocoa hover:!bg-cream">Ask About Bridal Packages →</Link>
          </div>
        </motion.div>
      </section>

      {/* ─── CTA ─── */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center rounded-[2rem] bg-gradient-to-br from-cocoa via-[#3d2015] to-cocoa p-10 md:p-16 relative overflow-hidden"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute -right-20 -top-20 h-60 w-60 rounded-full border border-white/5" />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full border border-caramel/8" />

          <span className="section-label !text-caramel/70 relative z-10">Ready for your visit?</span>
          <h2 className="font-heading mt-4 text-[2rem] sm:text-[2.8rem] font-semibold text-white leading-tight relative z-10">
            Book Your Appointment Today
          </h2>
          <p className="mt-5 text-[0.95rem] leading-8 text-white/65 max-w-xl mx-auto relative z-10">
            Enjoy professional care in a calm Kandy salon setting. Choose your time — we&apos;ll take care of the rest.
          </p>
          <div className="mt-9 flex flex-col gap-3 justify-center sm:flex-row relative z-10">
            <Link to="/book" className="btn-primary !bg-white !text-cocoa hover:!bg-cream !py-3.5 !px-8">Book Now →</Link>
            <a href={`https://wa.me/${SALON_WHATSAPP.replace(/\D/g, "")}`} className="btn-secondary !border-white/20 !bg-white/8 !text-white hover:!bg-white/15 !py-3.5 !px-8">WhatsApp Us</a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

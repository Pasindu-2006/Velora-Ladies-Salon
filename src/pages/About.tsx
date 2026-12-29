import { motion } from "motion/react";
import { useSalon } from "../context/SalonContext";
import { SalonImage, fadeUp, staggerContainer } from "../components/Layout";

export function About() {
  const { stylists } = useSalon();

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-16 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="section-label">About us</span>
            <h1 className="font-heading text-[2.5rem] font-semibold leading-tight text-[var(--color-cocoa)] sm:text-5xl">
              A calm salon where women can take time for themselves.
            </h1>
            <p className="text-[1rem] leading-8 text-[rgba(42,26,20,0.78)]">
              Velora was created as a modern, friendly space where women can enjoy professional
              beauty care and leave feeling polished, comfortable and confident. Our team focuses
              on personal attention, safe products and fair pricing that suits everyday care as
              well as milestone moments.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-5 sm:grid-cols-2"
          >
            <motion.article variants={fadeUp} className="card-surface rounded-[1.6rem] p-6 transition-all hover:shadow-lg">
              <h2 className="font-heading text-2xl font-semibold text-[var(--color-cocoa)]">Vision</h2>
              <p className="mt-3 text-sm leading-7 text-[rgba(42,26,20,0.74)]">
                To be the most trusted and loved ladies&apos; salon in Sri Lanka, where every woman
                feels confident and beautiful.
              </p>
            </motion.article>
            <motion.article variants={fadeUp} className="card-surface rounded-[1.6rem] p-6 transition-all hover:shadow-lg">
              <h2 className="font-heading text-2xl font-semibold text-[var(--color-cocoa)]">Mission</h2>
              <p className="mt-3 text-sm leading-7 text-[rgba(42,26,20,0.74)]">
                To deliver high-quality beauty services using safe products, skilled stylists and
                personal care at fair prices.
              </p>
            </motion.article>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-5 md:grid-cols-2"
          >
            <motion.div variants={fadeUp} className="overflow-hidden rounded-[1.7rem] shadow-soft">
              <SalonImage
                alt="Velora salon interior with styling chairs and mirrors"
                className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105"
                src="/images/about-salon-interior.jpg"
              />
            </motion.div>
            <motion.div variants={fadeUp} className="overflow-hidden rounded-[1.7rem] shadow-soft">
              <SalonImage
                alt="Velora salon products including amber bottles and cream jars"
                className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105"
                src="/images/products.jpg"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-surface rounded-[1.8rem] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="section-label">Our stylists</span>
                <h2 className="font-heading mt-2 text-3xl font-semibold text-[var(--color-cocoa)]">
                  Meet the Velora team
                </h2>
              </div>
              <span className="badge badge-neutral hidden sm:inline-flex">Sample team</span>
            </div>
            
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 grid gap-5 sm:grid-cols-2"
            >
              {stylists.filter((stylist) => stylist.active).map((stylist) => (
                <motion.article variants={fadeUp} className="rounded-[1.5rem] border border-[rgba(139,74,43,0.12)] bg-white/65 p-5 transition-colors hover:bg-white" key={stylist.id}>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <SalonImage
                      alt={stylist.name}
                      className="h-16 w-16 rounded-full object-cover shadow-sm shrink-0"
                      src={stylist.photo}
                    />
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-[var(--color-cocoa)]">
                        {stylist.name}
                      </h3>
                      <p className="mt-1 text-[0.8rem] text-[var(--color-chestnut)] line-clamp-1">
                        {stylist.specialties.join(" · ")}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[rgba(42,26,20,0.74)]">{stylist.bio}</p>
                  <p className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-[rgba(42,26,20,0.56)]">
                    {stylist.workingHours}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-surface rounded-[1.8rem] p-6 sm:p-8"
          >
            <span className="section-label">Sample customer review</span>
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
              <SalonImage
                alt="Happy Velora salon customer portrait"
                className="h-24 w-24 rounded-full object-cover shrink-0"
                src="/images/client-testimonial.jpg"
              />
              <div>
                <p className="font-heading text-2xl font-semibold leading-tight text-[var(--color-cocoa)]">
                  “A calm space and friendly staff.”
                </p>
                <p className="mt-3 text-sm text-[rgba(42,26,20,0.68)]">
                  Sample Client · Replace with a real testimonial before launch
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

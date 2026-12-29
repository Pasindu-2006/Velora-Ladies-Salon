import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useSalon } from "../context/SalonContext";
import { SalonImage, fadeUp, staggerContainer } from "../components/Layout";
import { formatPrice } from "../lib/utils";
import { categoryOrder } from "../lib/constants";

export function Services() {
  const { services } = useSalon();
  
  const activeServices = services.filter((service) => service.active);
  const groupedServices = categoryOrder.map((category) => ({
    category,
    services: activeServices.filter((service) => service.category === category),
  })).filter(group => group.services.length > 0);

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="section-label">Service menu</span>
          <h1 className="font-heading mt-3 text-[2.5rem] font-semibold text-[var(--color-cocoa)] sm:text-5xl">
            Services and prices in Sri Lankan Rupees.
          </h1>
          <p className="mt-4 text-[1rem] leading-7 text-[rgba(42,26,20,0.76)]">
            Explore our professional treatments across hair, skin, nails, and bridal care. 
            Clear pricing before we begin, with no confusing service menus.
          </p>
        </motion.div>

        <div className="space-y-16">
          {groupedServices.map((group) => (
            <motion.section 
              key={group.category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="mb-8 flex items-center justify-between gap-4">
                <h2 className="font-heading text-3xl font-semibold text-[var(--color-cocoa)]">
                  {group.category}
                </h2>
                <div className="hidden h-px flex-1 bg-[rgba(139,74,43,0.15)] md:block" />
              </motion.div>
              
              <div className="grid gap-6 lg:grid-cols-2">
                {group.services.map((service) => (
                  <motion.article 
                    variants={fadeUp}
                    className="card-surface grid gap-5 rounded-[1.75rem] p-5 md:grid-cols-[170px_minmax(0,1fr)] transition-all hover:shadow-lg" 
                    key={service.id}
                  >
                    <div className="overflow-hidden rounded-[1.25rem]">
                      <SalonImage
                        alt={service.name}
                        className="aspect-[4/5] h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                        src={service.image}
                      />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-heading text-2xl font-semibold text-[var(--color-cocoa)]">
                            {service.name}
                          </h3>
                          <p className="mt-2 text-[0.97rem] leading-7 text-[rgba(42,26,20,0.74)]">
                            {service.description}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-[rgba(230,211,193,0.55)] px-4 py-3 text-right shrink-0">
                          <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-chestnut)]">Price</p>
                          <p className="mt-1 text-lg font-semibold text-[var(--color-cocoa)]">
                            {formatPrice(service.price)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <span className="badge badge-neutral">{service.duration} min</span>
                        <span className="badge badge-neutral">{group.category}</span>
                      </div>
                      <div className="mt-auto pt-5">
                        <Link to={`/book?service=${service.id}`} className="btn-primary">
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}

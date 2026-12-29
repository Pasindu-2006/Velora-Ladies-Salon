import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <div className="px-4 py-24 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-lg text-center">
        <p className="text-7xl font-heading font-semibold text-cocoa/20">404</p>
        <h1 className="font-heading mt-4 text-3xl font-semibold text-cocoa">Page not found</h1>
        <p className="mt-3 text-espresso/60">The page you're looking for doesn't exist or has been moved.</p>
        <div className="mt-8 flex flex-col gap-3 justify-center sm:flex-row">
          <Link to="/" className="btn-primary">Back to Home</Link>
          <Link to="/contact" className="btn-secondary">Contact Us</Link>
        </div>
      </motion.div>
    </div>
  );
}

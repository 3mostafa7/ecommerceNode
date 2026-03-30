import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <img
          src={heroBanner}
          alt="Curated lifestyle goods"
          width={1920}
          height={1024}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </motion.div>
      <div className="relative container flex flex-col items-start justify-center min-h-[70vh] md:min-h-[80vh] py-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-xs md:text-sm uppercase tracking-[0.2em] text-primary-foreground/80 mb-4"
        >
          New Collection
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl font-semibold text-primary-foreground leading-[1.1] max-w-2xl mb-6"
        >
          Goods for
          <br />
          Everyday Living
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="font-body text-sm md:text-base text-primary-foreground/80 max-w-md mb-8 leading-relaxed"
        >
          Thoughtfully designed essentials crafted from honest materials. Made to last, made to love.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <Link
            to="/products"
            className="inline-block bg-primary-foreground text-foreground px-8 py-3 rounded-md text-sm font-medium hover:opacity-90 transition-all hover:shadow-lg hover:-translate-y-0.5 duration-300"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

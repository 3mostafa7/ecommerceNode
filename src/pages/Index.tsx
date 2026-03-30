import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Link } from "react-router-dom";

const featured = products.filter((p) => p.featured).slice(0, 8);

const categoryShowcase = [
  { name: "Men", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80" },
  { name: "Women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80" },
  { name: "Kids", image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80" },
];

export default function Index() {
  return (
    <>
      <Hero />

      {/* Category Showcase */}
      <section className="container py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Shop By</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold">Categories</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categoryShowcase.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link
                to={`/products?category=${cat.name}`}
                className="group relative block aspect-[3/4] rounded-lg overflow-hidden"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4 md:p-6">
                  <motion.h3
                    className="font-display text-xl md:text-2xl font-semibold text-primary-foreground"
                    whileHover={{ x: 4 }}
                  >
                    {cat.name}
                  </motion.h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Curated Selection</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">Featured Products</h2>
          </div>
          <Link to="/products" className="hidden md:inline-block text-sm text-primary hover:underline">
            View All →
          </Link>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-card border-y"
      >
        <div className="container py-16 md:py-24 text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3"
          >
            Our Promise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-display text-2xl md:text-4xl font-semibold max-w-xl mx-auto mb-6"
          >
            Fewer, better things for a more intentional life
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-16 h-[2px] bg-primary mx-auto"
          />
        </div>
      </motion.section>
    </>
  );
}

import { motion } from "framer-motion";

export default function About() {
  const paragraphs = [
    "Maison was born from a simple belief: everyday objects deserve to be beautiful. We partner with independent artisans and small-batch makers to curate a collection of goods that are honest in their materials, intentional in their design, and built to last.",
    "Every product in our store is selected with care. We prioritize natural materials—full-grain leather, organic cotton, solid wood, hand-thrown ceramics—because we believe quality you can feel is quality worth paying for.",
    "We're a small team passionate about thoughtful consumption. We'd rather you own fewer, better things. That's the Maison way.",
  ];

  return (
    <section className="container py-16 md:py-24 max-w-3xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2"
      >
        Our Story
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="font-display text-4xl md:text-5xl font-semibold mb-8"
      >
        About Maison
      </motion.h1>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-16 h-[2px] bg-primary mb-10 origin-left"
      />
      <div className="space-y-6 text-muted-foreground leading-relaxed text-sm md:text-base">
        {paragraphs.map((text, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
          >
            {text}
          </motion.p>
        ))}
      </div>
    </section>
  );
}

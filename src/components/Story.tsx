import { motion } from 'framer-motion';

const Story = () => {
  return (
    <section id="story" className="py-28 bg-brand-cream/30 overflow-hidden relative">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-gold/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
            className="relative"
          >
            {/* Rotated accent */}
            <div className="absolute -inset-4 bg-brand-gold/10 rounded-3xl -rotate-3 transform" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-espresso/15">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
                alt="Koy Cafe Interior"
                className="w-full h-[550px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-brand-espresso text-brand-cream p-6 rounded-2xl shadow-xl"
            >
              <p className="font-serif text-3xl font-bold">Since</p>
              <p className="text-brand-gold font-serif text-4xl font-bold">2020</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <span className="text-brand-caramel font-medium tracking-widest uppercase text-sm mb-4 block">
              — Our Story —
            </span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-brand-espresso mb-8 leading-tight">
              Where Every Cup <br /> Tells a Story
            </h2>
            <div className="space-y-5 text-brand-dark/70 text-lg leading-relaxed">
              <p>
                At Koy Cafe, every cup is crafted with warmth, passion, and attention to detail. We believe coffee is more than a drink — it is a moment of comfort, creativity, and connection.
              </p>
              <p>
                From rich espresso to delicate desserts, Koy Cafe is designed to be your peaceful escape in the middle of a busy day. Our beans are ethically sourced, roasted to perfection, and brewed by master baristas who treat every pour as an art form.
              </p>
            </div>
            <div className="mt-10 p-6 rounded-2xl bg-brand-cream/50 border-l-4 border-brand-caramel">
              <p className="font-serif text-xl text-brand-espresso italic leading-relaxed">
                "More than a cafe, it's a feeling. A warm embrace wrapped in the aroma of freshly ground beans."
              </p>
              <p className="text-sm text-brand-dark/50 mt-3 font-medium">— The Koy Cafe Team</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Story;

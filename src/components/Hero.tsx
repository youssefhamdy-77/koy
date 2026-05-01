import { motion } from 'framer-motion';

const letterVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.6 + i * 0.06,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const floatBeans = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  left: `${10 + Math.random() * 80}%`,
  top: `${10 + Math.random() * 80}%`,
  size: 8 + Math.random() * 16,
  delay: Math.random() * 4,
  duration: 5 + Math.random() * 5,
}));

const Hero = () => {
  const brandName = 'Koy Cafe';

  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Warm gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-cream via-brand-white to-brand-cream" />

      {/* Decorative circles */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-brand-gold/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-caramel/10 rounded-full blur-3xl" />

      {/* Floating coffee beans */}
      {floatBeans.map((bean) => (
        <motion.div
          key={bean.id}
          className="absolute rounded-full bg-brand-espresso/20"
          style={{
            left: bean.left,
            top: bean.top,
            width: bean.size,
            height: bean.size,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 360],
          }}
          transition={{
            duration: bean.duration,
            delay: bean.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: Text */}
        <div className="text-center lg:text-left order-2 lg:order-1">
          {/* Brand Name with letter-by-letter reveal */}
          <div className="mb-4 overflow-hidden">
            <div className="flex flex-wrap justify-center lg:justify-start">
              {brandName.split('').map((char, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className={`text-7xl sm:text-8xl md:text-9xl font-serif font-bold ${
                    char === ' ' ? 'w-6' : ''
                  } text-brand-espresso inline-block`}
                  style={{
                    textShadow: '0 4px 30px rgba(58, 36, 23, 0.15)',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <p className="text-lg md:text-xl text-brand-dark/70 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Discover the art of premium coffee and delicate desserts. Your peaceful escape in the middle of a busy day.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#menu"
                className="btn-primary shadow-lg shadow-brand-espresso/20 text-lg px-8 py-4"
              >
                View Menu
              </a>
              <a href="#play" className="btn-outline text-lg px-8 py-4">
                Play With Us
              </a>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="flex gap-10 mt-14 justify-center lg:justify-start"
          >
            {[
              { val: '100%', label: 'Arabica Beans' },
              { val: '15+', label: 'Unique Drinks' },
              { val: '5★', label: 'Customer Rated' },
            ].map((s, i) => (
              <div key={i} className="text-center lg:text-left">
                <p className="font-serif text-2xl font-bold text-brand-espresso">{s.val}</p>
                <p className="text-xs text-brand-dark/50 mt-1 tracking-wide uppercase">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative order-1 lg:order-2"
        >
          {/* Glow behind image */}
          <div className="absolute inset-0 bg-brand-gold/20 rounded-[2.5rem] blur-2xl scale-95 translate-y-4" />

          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-brand-espresso/20 aspect-[4/5] lg:aspect-[3/4]">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop"
              alt="Koy Cafe Premium Coffee"
              className="w-full h-full object-cover animate-float"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 via-transparent to-transparent" />
          </div>

          {/* Floating glassmorphism badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2, duration: 0.6 }}
            className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 glass-card p-5 rounded-2xl bg-brand-white/80 backdrop-blur-xl border border-brand-cream shadow-lg"
          >
            <p className="font-serif font-bold text-3xl text-brand-espresso">★ 4.9</p>
            <p className="text-xs text-brand-dark/60 font-medium mt-1">2,400+ Reviews</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-brand-dark/40 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-brand-dark/20 rounded-full flex items-start justify-center pt-1"
        >
          <div className="w-1 h-2 bg-brand-dark/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

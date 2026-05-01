import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, label: 'Visit Us', value: '123 Coffee Lane, Downtown District' },
  { icon: Clock, label: 'Hours', value: 'Mon — Sat: 7AM – 10PM  |  Sun: 8AM – 8PM' },
  { icon: Phone, label: 'Call', value: '+1 (555) 123-4567' },
  { icon: Mail, label: 'Email', value: 'hello@koycafe.com' },
];

const Contact = () => {
  return (
    <section id="contact" className="py-28 bg-brand-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-cream/60 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-brand-caramel font-medium tracking-widest uppercase text-sm mb-4"
            >
              — Get In Touch —
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-serif font-bold text-brand-espresso mb-6"
            >
              Visit Koy Cafe
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-brand-dark/60 text-lg mb-12 max-w-md"
            >
              We'd love to welcome you. Stop by for a cup, a chat, or just a quiet moment with your thoughts.
            </motion.p>

            <div className="space-y-6">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-cream flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-brand-espresso" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-brand-dark/40 mb-1">{item.label}</p>
                    <p className="text-brand-dark font-medium">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-brand-cream/40 rounded-3xl p-8 md:p-10 border border-brand-cream"
          >
            <h3 className="font-serif text-2xl font-bold text-brand-espresso mb-6">Send a Message</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-brand-dark/60 mb-2 font-medium">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-brand-white border border-brand-cream focus:border-brand-caramel focus:outline-none transition-colors text-brand-dark"
                />
              </div>
              <div>
                <label className="block text-sm text-brand-dark/60 mb-2 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-brand-white border border-brand-cream focus:border-brand-caramel focus:outline-none transition-colors text-brand-dark"
                />
              </div>
              <div>
                <label className="block text-sm text-brand-dark/60 mb-2 font-medium">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us what's on your mind..."
                  className="w-full px-4 py-3 rounded-xl bg-brand-white border border-brand-cream focus:border-brand-caramel focus:outline-none transition-colors resize-none text-brand-dark"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-primary text-center py-4 text-lg"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

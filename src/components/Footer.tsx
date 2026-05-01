import { Coffee } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-espresso text-brand-cream relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Coffee className="w-8 h-8 text-brand-gold" />
              <span className="font-serif text-3xl font-bold text-brand-cream">Koy Cafe</span>
            </div>
            <p className="text-brand-cream/50 max-w-sm leading-relaxed">
              Crafted with warmth and passion. Every cup at Koy Cafe is a moment of comfort, creativity, and connection.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-brand-gold mb-6">Explore</h4>
            <ul className="space-y-3">
              {['Menu', 'Our Story', 'Play With Us', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/ /g, '')}`}
                    className="text-brand-cream/50 hover:text-brand-gold transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-brand-gold mb-6">Follow Us</h4>
            <ul className="space-y-3">
              {['Instagram', 'Twitter', 'Facebook', 'TikTok'].map((social) => (
                <li key={social}>
                  <a
                    href="#"
                    className="text-brand-cream/50 hover:text-brand-gold transition-colors text-sm"
                  >
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-brand-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-cream/30 text-sm">
            &copy; {new Date().getFullYear()} Koy Cafe. All rights reserved.
          </p>
          <div className="flex gap-6 text-brand-cream/30 text-sm">
            <a href="#" className="hover:text-brand-cream/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cream/60 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

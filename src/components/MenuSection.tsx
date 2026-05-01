import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = {
  Cold: [
    { id: 'p1', name: 'Iced Latte', desc: 'Smooth espresso with cold milk and ice', price: 4.50, img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600&auto=format&fit=crop' },
    { id: 'p2', name: 'Cold Brew', desc: 'Slow-steeped for 24 hours', price: 5.00, img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600&auto=format&fit=crop' },
    { id: 'p3', name: 'Iced Matcha', desc: 'Premium matcha green tea over ice', price: 5.50, img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop' },
    { id: 'p4', name: 'Caramel Frappe', desc: 'Blended coffee with caramel swirl', price: 6.00, img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop' },
    { id: 'p5', name: 'Iced Spanish Latte', desc: 'Condensed milk with espresso & ice', price: 5.50, img: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?q=80&w=600&auto=format&fit=crop' },
  ],
  Hot: [
    { id: 'p6', name: 'Espresso', desc: 'Rich and bold single origin', price: 3.00, img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=600&auto=format&fit=crop' },
    { id: 'p7', name: 'Cappuccino', desc: 'Espresso with steamed milk foam', price: 4.50, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=600&auto=format&fit=crop' },
    { id: 'p8', name: 'Flat White', desc: 'Micro-foamed milk over espresso', price: 4.50, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop' },
    { id: 'p9', name: 'Hot Chocolate', desc: 'Rich dark chocolate with milk', price: 4.00, img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=600&auto=format&fit=crop' },
    { id: 'p10', name: 'Turkish Coffee', desc: 'Traditional finely ground & brewed', price: 3.50, img: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop' },
  ],
  Dessert: [
    { id: 'p11', name: 'Chocolate Cake', desc: 'Decadent multi-layer chocolate', price: 6.50, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop' },
    { id: 'p12', name: 'Cheesecake', desc: 'New York style with berry compote', price: 7.00, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop' },
    { id: 'p13', name: 'Croissant', desc: 'Flaky and buttery French classic', price: 4.00, img: 'https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?q=80&w=600&auto=format&fit=crop' },
    { id: 'p14', name: 'Tiramisu', desc: 'Coffee-soaked ladyfingers and mascarpone', price: 7.50, img: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=600&auto=format&fit=crop' },
    { id: 'p15', name: 'Brownie', desc: 'Fudgy dark chocolate with walnut', price: 5.00, img: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?q=80&w=600&auto=format&fit=crop' },
  ]
};

type Category = 'Cold' | 'Hot' | 'Dessert';

const categoryLabels: Record<Category, string> = {
  Cold: 'Cold Drinks',
  Hot: 'Hot Drinks',
  Dessert: 'Desserts',
};

const MenuSection = () => {
  const [activeTab, setActiveTab] = useState<Category>('Hot');
  const [isOrdering, setIsOrdering] = useState(false);

  const handleOrder = (item: any) => {
    setIsOrdering(true);
    
    // Simulate table number from URL or default
    const urlParams = new URLSearchParams(window.location.search);
    const tableNum = urlParams.get('table') || '1';

    // Get existing orders from shared LocalStorage key
    const existingOrdersJson = localStorage.getItem('koy_cafe_orders');
    const existingOrders = existingOrdersJson ? JSON.parse(existingOrdersJson) : [];

    const newOrder = {
      id: `ord_${Date.now()}`,
      tableNumber: tableNum,
      items: [{ ...item, quantity: 1 }],
      total: item.price,
      status: 'Pending',
      timestamp: new Date().toISOString(),
      type: 'QR_ORDER'
    };

    existingOrders.push(newOrder);
    localStorage.setItem('koy_cafe_orders', JSON.stringify(existingOrders));

    setTimeout(() => {
      setIsOrdering(false);
      alert(`Order for ${item.name} placed successfully from Table ${tableNum}! Our staff will serve it shortly.`);
    }, 1500);
  };

  return (
    <section id="menu" className="py-28 bg-brand-white relative">
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-brand-cream/60 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-brand-caramel font-medium tracking-widest uppercase text-sm mb-4"
          >
            — The Menu —
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-serif font-bold text-brand-espresso mb-6"
          >
            Curated Selection
          </motion.h2>
        </div>

        <div className="flex justify-center gap-3 mb-16">
          {(Object.keys(menuItems) as Category[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-8 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                activeTab === tab 
                  ? 'bg-brand-espresso text-brand-cream shadow-lg shadow-brand-espresso/30' 
                  : 'bg-brand-cream text-brand-espresso hover:bg-brand-espresso/10'
              }`}
            >
              {categoryLabels[tab]}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          <AnimatePresence mode="popLayout">
            {menuItems[activeTab].map((item, index) => (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
              >
                <div className="h-52 overflow-hidden relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 right-3 bg-brand-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="font-semibold text-brand-espresso text-sm">${item.price.toFixed(2)}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-serif font-bold text-lg text-brand-espresso mb-1">{item.name}</h3>
                  <p className="text-xs text-brand-dark/60 mb-5 leading-relaxed">{item.desc}</p>
                  <button 
                    disabled={isOrdering}
                    onClick={() => handleOrder(item)}
                    className="w-full py-2.5 border border-brand-espresso/20 text-brand-espresso rounded-xl text-sm font-medium hover:bg-brand-espresso hover:text-brand-cream disabled:opacity-50 transition-colors duration-300 cursor-pointer"
                  >
                    {isOrdering ? 'Processing...' : 'Order Now'}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;

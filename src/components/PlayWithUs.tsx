import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

const InteractiveBlob = ({ color }: { color: string }) => {
  const meshRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2.5}>
      <Sphere
        ref={meshRef}
        args={[1, 64, 64]}
        scale={hovered ? 1.25 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <MeshDistortMaterial
          color={color}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0}
          metalness={0.6}
          roughness={0.15}
          distort={hovered ? 0.6 : 0.4}
          speed={2}
        />
      </Sphere>
    </Float>
  );
};

type Mood = 'cozy' | 'energized' | 'refreshed' | 'indulgent';

interface MoodOption {
  id: Mood;
  emoji: string;
  label: string;
  color: string;
  blobColor: string;
  drink: string;
  desc: string;
}

const moods: MoodOption[] = [
  { id: 'cozy', emoji: '☕', label: 'Cozy & Warm', color: 'from-amber-900/30 to-orange-800/20', blobColor: '#8B4513', drink: 'Hot Chocolate', desc: 'Rich dark chocolate with velvety steamed milk. Perfect for slow mornings.' },
  { id: 'energized', emoji: '⚡', label: 'Energized', color: 'from-yellow-700/30 to-amber-600/20', blobColor: '#D8B26E', drink: 'Double Espresso', desc: 'Bold, intense, and unforgettable. The pure essence of coffee.' },
  { id: 'refreshed', emoji: '❄️', label: 'Cool & Refreshed', color: 'from-teal-800/20 to-cyan-700/20', blobColor: '#4A9E8E', drink: 'Iced Matcha Latte', desc: 'Premium matcha with cold milk over ice. Clean energy, pure calm.' },
  { id: 'indulgent', emoji: '🍫', label: 'Indulgent', color: 'from-pink-900/20 to-rose-800/20', blobColor: '#C88A4A', drink: 'Caramel Frappe', desc: 'Blended espresso with caramel swirl and whipped cream. Treat yourself.' },
];

const PlayWithUs = () => {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentMood = moods.find(m => m.id === selectedMood);

  const handleMoodClick = (mood: Mood) => {
    setShowResult(false);
    setSelectedMood(mood);
    setTimeout(() => setShowResult(true), 600);
  };

  return (
    <section id="play" className="py-28 bg-brand-dark text-brand-white relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-gold/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-caramel/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-brand-gold/80 font-medium tracking-widest uppercase text-sm mb-4"
            >
              — Interactive —
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-serif font-bold text-brand-gold mb-6"
            >
              Play With Us
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-brand-cream/60 text-lg mb-10 max-w-md"
            >
              Choose your mood and let us find your perfect cup. Touch the orb to see it react!
            </motion.p>

            {/* Mood selector */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {moods.map((mood) => (
                <motion.button
                  key={mood.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleMoodClick(mood.id)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                    selectedMood === mood.id
                      ? 'border-brand-gold/60 bg-brand-gold/10'
                      : 'border-brand-cream/10 hover:border-brand-cream/30 bg-white/5'
                  }`}
                >
                  <span className="text-2xl mb-2 block">{mood.emoji}</span>
                  <span className={`text-sm font-medium ${
                    selectedMood === mood.id ? 'text-brand-gold' : 'text-brand-cream/80'
                  }`}>
                    {mood.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Result card */}
            <AnimatePresence mode="wait">
              {showResult && currentMood && (
                <motion.div
                  key={currentMood.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${currentMood.color} border border-brand-cream/10 backdrop-blur-sm`}
                >
                  <p className="text-brand-gold/60 text-xs uppercase tracking-widest mb-2">Your Match</p>
                  <h3 className="font-serif text-2xl font-bold text-brand-cream mb-2">{currentMood.drink}</h3>
                  <p className="text-brand-cream/60 text-sm leading-relaxed">{currentMood.desc}</p>
                  <button className="mt-4 px-6 py-2.5 bg-brand-gold text-brand-dark rounded-full text-sm font-semibold hover:bg-brand-cream transition-colors cursor-pointer">
                    Order This
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[400px] lg:h-[550px]"
          >
            <Canvas camera={{ position: [0, 0, 3.5] }}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <directionalLight position={[-10, -10, -5]} intensity={0.4} color="#D8B26E" />
              <pointLight position={[0, 0, 2]} intensity={0.3} color="#FFF9F2" />
              <InteractiveBlob color={currentMood?.blobColor ?? '#3A2417'} />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
            </Canvas>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PlayWithUs;

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import Story from './components/Story';
import PlayWithUs from './components/PlayWithUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-white">
      <Navbar />
      <Hero />
      <MenuSection />
      <PlayWithUs />
      <Story />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Sections
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Problema from './sections/Problema';
import Servicios from './sections/Servicios';
import Paquetes from './sections/Paquetes';
import Portafolio from './sections/Portafolio';
import Proceso from './sections/Proceso';
import CTAFinal from './sections/CTAFinal';
import Footer from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <Servicios />
        <Paquetes />
        <Portafolio />
        <Proceso />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CTAFinal = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.cta-button',
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.7)',
          delay: 0.3,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/cta-bg.jpg"
          alt="Hermosillo Sonora"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      </div>

      {/* Content */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="cta-content">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/40 mb-8">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-sm text-orange-300 font-medium">
                Disponible en Hermosillo y todo México
              </span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
              ¿Listo para transformar tu{' '}
              <span className="text-gradient">marca?</span>
            </h2>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
              Contáctanos ahora y descubre cómo la inteligencia artificial puede
              llevar tu negocio al siguiente nivel. Respuesta en menos de 1 hora.
            </p>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/525578060181"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button group inline-flex items-center space-x-4 px-10 py-5 bg-gradient-to-r from-green-500 to-green-600 text-white text-lg font-bold rounded-full hover:from-green-400 hover:to-green-500 transition-all duration-300 shadow-[0_0_40px_rgba(34,197,94,0.4)] hover:shadow-[0_0_60px_rgba(34,197,94,0.6)]"
            >
              <MessageCircle size={28} className="group-hover:scale-110 transition-transform" />
              <span>Escríbenos por WhatsApp</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                55 7806 0181
              </span>
            </a>

            {/* Contact Info */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/60">
              <div className="flex items-center space-x-2">
                <MapPin size={18} className="text-orange-400" />
                <span className="text-sm">
                  Lázaro Mercado 71, Valle Dorado, Hermosillo, Sonora
                </span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-white/20" />
              <div className="flex items-center space-x-2">
                <Phone size={18} className="text-orange-400" />
                <span className="text-sm">+52 55 7806 0181</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl" />
    </section>
  );
};

export default CTAFinal;

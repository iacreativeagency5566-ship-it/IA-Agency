import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, Layout, Share2, Bot } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Servicios = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      icon: Palette,
      title: 'Branding & Identidad',
      description:
        'Creamos identidades de marca memorables con diseño profesional y estrategia visual que conecta con tu audiencia.',
      image: '/images/servicio-branding.jpg',
      features: ['Logo con IA', 'Manual de marca', 'Papelería corporativa'],
    },
    {
      icon: Layout,
      title: 'UI/UX Design',
      description:
        'Diseñamos interfaces intuitivas y atractivas para aplicaciones, sitios web y plataformas digitales.',
      image: '/images/servicio-uiux.jpg',
      features: ['Diseño de interfaces', 'Prototipos', 'User Research'],
    },
    {
      icon: Share2,
      title: 'Contenido Social Media',
      description:
        'Generamos contenido visual de alto impacto para tus redes sociales con imágenes hiperrealistas.',
      image: '/images/servicio-social.jpg',
      features: ['Posts Instagram', 'Stories', 'Feed coordinado'],
    },
    {
      icon: Bot,
      title: 'Chatbots con IA',
      description:
        'Automatiza la atención al cliente con chatbots inteligentes disponibles 24/7 para tu negocio.',
      image: '/images/servicio-chatbot.jpg',
      features: ['WhatsApp API', 'Respuestas automáticas', 'Leads qualificados'],
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.servicios-header',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.servicio-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.servicios-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-neutral-950"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="servicios-header text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Soluciones digitales con{' '}
            <span className="text-gradient">Inteligencia Artificial</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            Combinamos creatividad humana con el poder de la IA para crear
            contenido excepcional que destaca tu marca.
          </p>
        </div>

        {/* Services Grid */}
        <div className="servicios-grid grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="servicio-card group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-amber-400/50 transition-all duration-500 hover:shadow-gold-lg"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
                
                {/* Icon Badge */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-orange-500/20 group-hover:border-orange-500/50 transition-all duration-300">
                  <service.icon className="w-6 h-6 text-orange-400" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, fIndex) => (
                    <span
                      key={fIndex}
                      className="px-3 py-1 text-xs font-medium text-white/70 bg-white/5 rounded-full border border-white/10 group-hover:border-amber-400/30 group-hover:text-amber-400/80 transition-all"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 via-transparent to-orange-500/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicios;

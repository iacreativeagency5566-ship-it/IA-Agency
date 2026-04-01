import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Sparkles, Star, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Paquetes = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const packages = [
    {
      name: 'Emprendedor',
      price: '2,500',
      description: 'Perfecto para comenzar tu presencia digital',
      image: '/images/paquete-emprendedor.jpg',
      icon: Zap,
      features: [
        '10 imágenes con IA',
        'Diseño de 5 posts',
        '2 historias animadas',
        '1 propuesta de logo',
        'Entrega en 48h',
      ],
      cta: 'Comenzar Ahora',
      popular: false,
    },
    {
      name: 'Negocio',
      price: '5,000',
      description: 'Ideal para negocios en crecimiento',
      image: '/images/paquete-negocio.jpg',
      icon: Star,
      features: [
        '25 imágenes con IA',
        'Diseño de 12 posts',
        '5 historias animadas',
        'Branding básico',
        'Chatbot simple',
        'Entrega en 72h',
      ],
      cta: 'Elegir Plan',
      popular: true,
    },
    {
      name: 'Premium',
      price: '9,500',
      description: 'Para marcas que quieren destacar',
      image: '/images/paquete-premium.jpg',
      icon: Sparkles,
      features: [
        '50 imágenes con IA',
        'Diseño ilimitado de posts',
        '10 historias animadas',
        'Branding completo',
        'Chatbot avanzado',
        'Mockups de campaña',
        'Entrega prioritaria',
      ],
      cta: 'Ir Premium',
      popular: false,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.paquetes-header',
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
        '.paquete-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.paquetes-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="paquetes"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-neutral-950"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="paquetes-header text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            Paquetes
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Elige el plan perfecto para tu{' '}
            <span className="text-gradient">negocio</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            Desde emprendedores hasta empresas establecidas, tenemos un plan
            que se adapta a tus necesidades y presupuesto.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="paquetes-grid grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`paquete-card relative rounded-2xl overflow-hidden transition-all duration-500 ${
                pkg.popular
                  ? 'bg-gradient-to-b from-orange-500/20 to-neutral-900 border-2 border-orange-500 scale-105 z-10'
                  : 'bg-neutral-900 border border-white/10 hover:border-white/30'
              }`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center py-2 text-sm font-semibold">
                  Más Popular
                </div>
              )}

              {/* Image */}
              <div className={`relative h-40 overflow-hidden ${pkg.popular ? 'mt-8' : ''}`}>
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Icon & Name */}
                <div className="flex items-center space-x-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      pkg.popular
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-white/10 text-white/70'
                    }`}
                  >
                    <pkg.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                    <p className="text-white/50 text-xs">{pkg.description}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline space-x-1">
                    <span className="text-white/50 text-lg">$</span>
                    <span className="text-4xl font-bold text-white">
                      {pkg.price}
                    </span>
                    <span className="text-white/50">MXN</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start space-x-3">
                      <Check
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          pkg.popular ? 'text-orange-400' : 'text-white/50'
                        }`}
                      />
                      <span className="text-white/70 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a
                  href="https://wa.me/525578060181"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-3 rounded-xl font-semibold transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-400 hover:to-orange-500 shadow-glow'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {pkg.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Personal Package Note */}
        <div className="mt-12 text-center">
          <p className="text-white/50 text-sm">
            ¿Necesitas algo más personalizado?{' '}
            <a
              href="https://wa.me/525578060181"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 underline"
            >
              Paquete Personal: $250 MXN por imagen
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Paquetes;

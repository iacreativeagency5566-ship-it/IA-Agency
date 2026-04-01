import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, Clock, TrendingDown, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Problema = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const painPoints = [
    {
      icon: Clock,
      title: 'Falta de Tiempo',
      description:
        'No tienes tiempo para crear contenido de calidad consistente para tus redes sociales.',
    },
    {
      icon: TrendingDown,
      title: 'Bajo Alcance',
      description:
        'Tus publicaciones no llegan a tu público objetivo y no generan engagement.',
    },
    {
      icon: AlertCircle,
      title: 'Imagen Desactualizada',
      description:
        'Tu marca no refleja la calidad de tus productos o servicios.',
    },
    {
      icon: Users,
      title: 'Pérdida de Clientes',
      description:
        'La competencia con mejor presencia digital te está quitando clientes.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.problema-title',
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
        '.problema-card',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.problema-cards',
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.problema-image',
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.problema-image',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problema"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-neutral-950"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <div className="problema-title mb-12">
              <span className="text-orange-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
                El Desafío
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                ¿Te resulta{' '}
                <span className="text-gradient">familiar?</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Muchos negocios en Hermosillo y todo México enfrentan estos
                desafíos digitales todos los días. La buena noticia es que
                tenemos la solución.
              </p>
            </div>

            {/* Pain Points */}
            <div className="problema-cards space-y-4">
              {painPoints.map((point, index) => (
                <div
                  key={index}
                  className="problema-card group flex items-start space-x-4 p-5 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                    <point.icon className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">
                      {point.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="problema-image relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/images/problema-bg.jpg"
                alt="Empresario enfrentando desafíos"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-neutral-900 border border-white/10 rounded-xl p-5 shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-white font-semibold">-40%</div>
                  <div className="text-white/50 text-sm">Engagement</div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problema;

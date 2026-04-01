import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, Lightbulb, Wand2, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Proceso = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Consulta',
      description:
        'Nos contactas por WhatsApp y conversamos sobre tus necesidades, objetivos y visión de marca.',
    },
    {
      number: '02',
      icon: Lightbulb,
      title: 'Estrategia',
      description:
        'Analizamos tu mercado, competencia y audiencia para crear una estrategia personalizada.',
    },
    {
      number: '03',
      icon: Wand2,
      title: 'Creación',
      description:
        'Nuestro equipo + IA genera contenido de alta calidad basado en la estrategia definida.',
    },
    {
      number: '04',
      icon: Rocket,
      title: 'Entrega',
      description:
        'Recibes tus archivos listos para usar en el formato que necesites, con revisiones incluidas.',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.proceso-header',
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
        '.proceso-step',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.proceso-steps',
            start: 'top 80%',
          },
        }
      );

      // Animate the timeline line
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.proceso-steps',
              start: 'top 80%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="proceso"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-neutral-950"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="proceso-header text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            Nuestro Proceso
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            De la idea a la{' '}
            <span className="text-gradient">realidad</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            Un proceso simple y eficiente para llevar tu marca al siguiente
            nivel con la ayuda de la inteligencia artificial.
          </p>
        </div>

        {/* Timeline */}
        <div className="proceso-steps relative max-w-4xl mx-auto">
          {/* Vertical Line - Desktop */}
          <div
            ref={lineRef}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-400 to-orange-500 origin-top"
          />

          {/* Steps */}
          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`proceso-step relative md:grid md:grid-cols-2 md:gap-8 ${
                  index % 2 === 0 ? '' : 'md:text-right'
                }`}
              >
                {/* Content */}
                <div
                  className={`${
                    index % 2 === 0
                      ? 'md:pr-12 md:text-right'
                      : 'md:col-start-2 md:pl-12'
                  }`}
                >
                  <div
                    className={`bg-neutral-900/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300 ${
                      index % 2 === 0 ? '' : ''
                    }`}
                  >
                    <div
                      className={`flex items-center space-x-3 mb-4 ${
                        index % 2 === 0 ? 'md:flex-row-reverse md:space-x-reverse' : ''
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-orange-400" />
                      </div>
                      <span className="text-3xl font-bold text-white/10">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center Dot - Desktop */}
                <div
                  className={`hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 ${
                    index % 2 === 0 ? '' : 'md:left-1/2'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-orange-500 border-4 border-neutral-950 shadow-glow" />
                </div>

                {/* Mobile Timeline */}
                <div className="md:hidden absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-amber-400">
                  <div className="absolute top-6 -left-1.5 w-4 h-4 rounded-full bg-orange-500 border-4 border-neutral-950" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://wa.me/525578060181"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-full hover:from-orange-400 hover:to-orange-500 transition-all duration-300 shadow-glow hover:shadow-glow-lg"
          >
            <MessageSquare size={20} />
            <span>Comienza tu proyecto hoy</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Proceso;

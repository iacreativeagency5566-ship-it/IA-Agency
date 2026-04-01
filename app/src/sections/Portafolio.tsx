import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Camera, Briefcase, RefreshCw, Monitor } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Portafolio = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('social');

  const categories = [
    {
      id: 'social',
      name: 'Social Media',
      icon: Instagram,
      description: 'Lifestyle, Stories, Selfies, Feed',
      images: [
        { src: '/images/portfolio-social1.jpg', alt: 'Lifestyle content' },
        { src: '/images/portfolio-social2.jpg', alt: 'Instagram story' },
        { src: '/images/servicio-social.jpg', alt: 'Social feed' },
      ],
    },
    {
      id: 'travel',
      name: 'Travel & Experience',
      icon: Camera,
      description: 'Destinos, Hoteles, Aventuras, Gastronomía',
      images: [
        { src: '/images/portfolio-travel1.jpg', alt: 'Luxury hotel' },
        { src: '/images/portfolio-travel2.jpg', alt: 'Gourmet food' },
        { src: '/images/hero-bg.jpg', alt: 'Restaurant experience' },
      ],
    },
    {
      id: 'business',
      name: 'Negocios & Marketing',
      icon: Briefcase,
      description: 'Negocios locales, Corporativos, Productos',
      images: [
        { src: '/images/portfolio-negocio1.jpg', alt: 'Barbershop' },
        { src: '/images/portfolio-negocio2.jpg', alt: 'Product photography' },
        { src: '/images/paquete-emprendedor.jpg', alt: 'Food truck' },
      ],
    },
    {
      id: 'transform',
      name: 'Transformación',
      icon: RefreshCw,
      description: 'Antes/Después, Crecimiento, Renovación de marca',
      images: [
        { src: '/images/portfolio-transform1.jpg', alt: 'Brand transformation' },
        { src: '/images/servicio-branding.jpg', alt: 'New branding' },
        { src: '/images/paquete-negocio.jpg', alt: 'Business growth' },
      ],
    },
    {
      id: 'digital',
      name: 'Digital & Web',
      icon: Monitor,
      description: 'UI/UX, Mockups, Landing Pages, Dashboards',
      images: [
        { src: '/images/portfolio-digital1.jpg', alt: 'Website mockup' },
        { src: '/images/portfolio-digital2.jpg', alt: 'Dashboard' },
        { src: '/images/servicio-uiux.jpg', alt: 'UI design' },
      ],
    },
  ];

  const activeCategory = categories.find((cat) => cat.id === activeTab);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portafolio-header',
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
        '.portafolio-tabs',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portafolio-tabs',
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo(
      '.portafolio-image',
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
      }
    );
  }, [activeTab]);

  return (
    <section
      id="portafolio"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-neutral-950"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="portafolio-header text-center max-w-3xl mx-auto mb-12">
          <span className="text-orange-400 text-sm font-semibold tracking-wider uppercase mb-4 block">
            Portafolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Trabajos creados con{' '}
            <span className="text-gradient">IA</span>
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            Explora nuestras categorías y descubre el potencial de la
            inteligencia artificial para tu marca.
          </p>
        </div>

        {/* Tabs */}
        <div className="portafolio-tabs flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeTab === category.id
                  ? 'bg-orange-500 text-white shadow-glow'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <category.icon className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">
                {category.name}
              </span>
            </button>
          ))}
        </div>

        {/* Category Info */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-white mb-2">
            {activeCategory?.name}
          </h3>
          <p className="text-white/50 text-sm">
            {activeCategory?.description}
          </p>
        </div>

        {/* Images Grid */}
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {activeCategory?.images.map((image, index) => (
            <div
              key={index}
              className="portafolio-image group relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-900"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-orange-500/90 flex items-center justify-center">
                  <Camera className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="px-6 py-3 bg-white/5 text-white/70 rounded-full hover:bg-white/10 hover:text-white transition-all duration-300 text-sm font-medium">
            Ver más imágenes
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portafolio;

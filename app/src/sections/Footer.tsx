import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      href: 'https://www.facebook.com/share/1Y71JUHmXB/',
    },
    {
      name: 'Instagram',
      icon: Instagram,
      href: '#',
    },
  ];

  const quickLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Paquetes', href: '#paquetes' },
    { name: 'Portafolio', href: '#portafolio' },
    { name: 'Proceso', href: '#proceso' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <footer className="relative bg-neutral-950 border-t border-white/10">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/images/logo.png"
              alt="IA Creative Agency"
              className="h-14 w-auto object-contain mb-6"
            />
            <p className="text-white/60 text-sm leading-relaxed max-w-md mb-6">
              Agencia de contenido digital con inteligencia artificial en
              Hermosillo, Sonora. Creamos imágenes hiperrealistas, branding
              profesional y chatbots automatizados para llevar tu marca al
              siguiente nivel.
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-orange-500/20 hover:border-orange-500/50 hover:text-orange-400 transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-orange-400 transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-400 mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">
                  Lázaro Mercado 71,
                  <br />
                  Valle Dorado, Hermosillo, Sonora
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-orange-400 flex-shrink-0" />
                <a
                  href="tel:+525578060181"
                  className="text-white/60 text-sm hover:text-orange-400 transition-colors"
                >
                  +52 55 7806 0181
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-orange-400 flex-shrink-0" />
                <a
                  href="mailto:hola@iacreative.agency"
                  className="text-white/60 text-sm hover:text-orange-400 transition-colors"
                >
                  hola@iacreative.agency
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
            <p className="text-white/40 text-sm text-center md:text-left">
              {currentYear} IA Creative Agency. Todos los derechos reservados.
            </p>
            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-white/40 text-sm hover:text-white/60 transition-colors"
              >
                Política de Privacidad
              </a>
              <a
                href="#"
                className="text-white/40 text-sm hover:text-white/60 transition-colors"
              >
                Términos de Servicio
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

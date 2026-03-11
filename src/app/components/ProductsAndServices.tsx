import { ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const services = [
  {
    id: 'industriales',
    title: 'Puertas Industriales',
    description: 'Soluciones robustas y de alto rendimiento diseñadas para satisfacer cualquier exigencia. Cubrimos desde aplicaciones de trabajo liviano en bodegas hasta operación intensiva 24/7 en centros de distribución, garantizando siempre la máxima seguridad.',
    features: [
      'Sistema libre de resortes',
      'Para uso liviano hasta intensivo 24/7',
      'Sistemas anticaída integrados',
      'Acabado en pintura electrostática',
      'Controles inteligentes SafeDrive',
      'Para vanos extra anchos y altos'
    ],
    image: 'https://www.dropbox.com/scl/fi/tjuft7caoyx757ac96r98/IMG_8041.JPEG?rlkey=spybu53gx4b3dijras8hl1q1n&raw=1',
    cta: 'Explore puertas industriales'
  },
  {
    id: 'comerciales',
    title: 'Puertas Ligeras',
    description: 'Estética y protección en perfecta armonía. Proteja su local comercial o garaje con diseños modernos que se adaptan a su fachada.',
    features: ['Microperforadas o troqueladas', 'Acabados en pintura electrostática', 'Operación silenciosa y eficiente', 'Diseños a medida'],
    image: 'https://www.dropbox.com/scl/fi/bkris6cpcfag461fzobe6/IMG_3259.JPG?rlkey=26wg892wwpqft3i7s2g00pdhh&raw=1',
    cta: 'Vea opciones comerciales'
  },
  {
    id: 'servicios',
    title: 'Servicios de instalación',
    description: 'Nuestro equipo técnico altamente capacitado asegura que su puerta quede instalada perfectamente y funcionando al 100%.',
    features: ['Técnicos certificados', 'Mantenimiento preventivo', 'Respuesta rápida a emergencias', 'Cobertura nacional'],
    image: 'https://www.dropbox.com/scl/fi/vnkpmce88wwmg7fftk1gm/IMG_9378.JPEG?rlkey=tfo5id2e1hwfzyib7opzr4rzf&raw=1',
    cta: 'Conozca nuestros servicios'
  }
];

export function ProductsAndServices() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-16 text-center tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
          Descubra más acerca de nuestros productos
        </h2>
        
        <div className="space-y-24 md:space-y-32">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <div key={index} className="relative w-full flex flex-col md:flex-row items-center group">
                
                {/* Background Image (Absolute on Desktop, filling half) */}
                <div className={`w-full md:absolute md:top-0 md:bottom-0 md:w-[60%] lg:w-[65%] h-80 md:h-auto bg-gray-200 z-0 overflow-hidden ${
                  isEven ? 'md:right-0' : 'md:left-0'
                }`}>
                  <ImageWithFallback 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Foreground Card */}
                <div className={`relative z-10 w-full md:w-[60%] lg:w-[45%] bg-white flex flex-col -mt-8 md:mt-8 md:my-16 overflow-hidden ${
                  isEven ? 'md:mr-auto md:ml-4 lg:ml-8' : 'md:ml-auto md:mr-4 lg:mr-8'
                } rounded border border-gray-200 shadow-[0_1px_4px_rgba(0,0,0,0.5)]`}>
                  
                  {/* Top: Header & Description */}
                  <div className="p-8 md:p-10 pb-6 md:pb-8">
                    <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-900 text-base leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                      {service.description}
                    </p>
                  </div>

                  {/* Middle: Features */}
                  <div className="bg-[#f2f2f2] px-8 py-8 md:px-10 border-y border-gray-200/80">
                    <h4 className="text-gray-900 mb-5 tracking-tight text-base font-black" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Características Principales</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          {/* Cuadrado Sólido */}
                          <div className="w-2 h-2 bg-[#2B5BA6] mr-2.5 flex-shrink-0 mt-1.5"></div>
                          <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom: CTA */}
                  <div className="p-6 md:p-8 bg-white">
                    <button 
                      onClick={() => window.dispatchEvent(new CustomEvent('open-products-dropdown', { detail: { category: service.id } }))}
                      className="w-full bg-[#2B5BA6] hover:bg-[#00A3E0] text-white font-bold py-4 px-8 rounded-sm transition-colors text-center text-base shadow-md cursor-pointer" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                      {service.cta}
                    </button>
                  </div>
                </div>
                
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
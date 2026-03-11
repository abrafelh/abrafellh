import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useDropdown } from '../contexts/DropdownContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { QuoteModal } from '../components/QuoteModal';

// Galería de imágenes del 5020HD
const galleryImages = [
  {
    src: 'https://www.dropbox.com/scl/fi/b8jxcveaurmenjym4dxy8/IMG_8039.JPEG?rlkey=4h9p781d3a5js4gvb2cqbpqy0&raw=1',
    alt: 'Modelo 5020HD Vista 1'
  },
  {
    src: 'https://www.dropbox.com/scl/fi/ajycqvt8hqe960b1ueke4/IMG_0072.JPEG?rlkey=5cgoqde4ghy2fz81vlim7imnq&raw=1',
    alt: 'Modelo 5020HD Vista 2'
  },
  {
    src: 'https://www.dropbox.com/scl/fi/kfzd2cuc328cz4unvkz02/IMG_0076.JPEG?rlkey=h1a9dojd7v6dyb4o5ffxq6e0j&raw=1',
    alt: 'Modelo 5020HD Vista 3'
  },
  {
    src: 'https://www.dropbox.com/scl/fi/dnaf7r727vbh1oneyu8yc/IMG_8061.JPG?rlkey=l10zlpx9evqgr4c6hbzji5mag&raw=1',
    alt: 'Modelo 5020HD Vista 4'
  },
  {
    src: 'https://www.dropbox.com/scl/fi/kdfz9d5564dbtqdxda3kx/IMG_9852.jpg?rlkey=r4r5xgkhzv813b8sapc5a5dk4&raw=1',
    alt: 'Modelo 5020HD Vista 5'
  },
  {
    src: 'https://www.dropbox.com/scl/fi/b2o2e29xevd3si6pr3jsj/IMG_9857.jpg?rlkey=1fzzey7idzs7n6kp3vdbkuvwb&raw=1',
    alt: 'Modelo 5020HD Vista 6'
  },
  {
    src: 'https://www.dropbox.com/scl/fi/hgthka2k5o43m556lcnl5/IMG_9876.jpg?rlkey=ogeh3c4k0sxub2lk4tjqz6n93&raw=1',
    alt: 'Modelo 5020HD Vista 7'
  },
];

export default function Product5020HD() {
  const [activeSection, setActiveSection] = useState('resumen');
  const [selectedImage, setSelectedImage] = useState(0);
  const { activeDropdown } = useDropdown();
  const [scrolled, setScrolled] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Ocultar el header especial cuando el dropdown de productos está abierto
  const isDropdownOpen = activeDropdown === 'productos' || activeDropdown === 'productos-scroll';

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['resumen', 'galeria', 'especificaciones', 'beneficios'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
      
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 180;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Sub-navigation Bar (Sticky) */}
      {!isDropdownOpen && (
        <div className={`sticky top-[64px] z-[60] bg-[#f4f4f4] border-b border-gray-300 shadow-sm w-full transition-all ${scrolled ? 'bg-white' : ''}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between h-auto md:h-14 py-2 md:py-0">
              {/* Nav Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-900" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('resumen');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'resumen' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Modelo 5020HD
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('galeria');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'galeria' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Galería
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('especificaciones');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'especificaciones' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Especificaciones
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('beneficios');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'beneficios' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Beneficios
                </button>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-4 mt-2 md:mt-0 pb-2 md:pb-0">
                <a 
                  href="https://www.dropbox.com/scl/fi/eal6eg6upgpssyzxwtdbc/Abrafelh-Puerta-Enrollable-5020HD.pdf?rlkey=y75loo849xcsk5os7rgnh3b2x&dl=1"
                  download
                  className="bg-[#2B5BA6] hover:bg-[#00A3E0] text-white text-sm font-semibold py-2 px-4 transition-colors rounded-sm shadow-sm flex items-center gap-2" 
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <Download className="w-4 h-4" />
                  Descargar Ficha Técnica
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero / Overview Section */}
      <section id="resumen" className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm text-gray-900 mb-6 font-medium flex items-center gap-2 tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
            <a href="/" className="hover:text-[#2B5BA6]">Puertas Industriales</a>
            <span>/</span>
            <span className="text-[#2B5BA6]">Serie 5000</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            {/* Product Image */}
            <div className="w-full lg:w-3/5">
              <div className="relative aspect-[4/3] bg-white rounded-sm overflow-hidden">
                <img
                  src="https://www.dropbox.com/scl/fi/ili4qgv0dij4nmgfuywxy/IMG_2735.JPEG?rlkey=dgba58l9ampfhnvwe4gxpk3rl&raw=1"
                  alt="Modelo 5020HD - Trabajo Intensivo"
                  className="w-full h-full object-cover drop-shadow-xl"
                  style={{ objectPosition: 'center center' }}
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="w-full lg:w-2/5 flex flex-col">
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Modelo 5020HD Trabajo Intensivo
              </h1>
              
              <div className="w-16 h-1.5 bg-[#2B5BA6] mb-8"></div>
              
              <p className="text-base text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Diseñada para operaciones continuas <strong>24/7</strong>, la puerta enrollable <strong>Modelo 5020HD</strong> es la solución de alto rendimiento para aplicaciones industriales de trabajo intensivo en centros de distribución y plantas de producción.
              </p>
              
              <p className="text-base text-gray-900 mb-10 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Con su sistema de operación libre de resortes reforzado, construcción extra robusta y tecnología anticaída SafeDrive, esta puerta garantiza seguridad absoluta en vanos extra anchos y condiciones de industria pesada, operando sin interrupciones en los entornos más exigentes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <button
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="flex-1 border-2 border-[#2B5BA6] bg-white px-4 rounded transition-all group hover:bg-[#2B5BA6] hover:shadow-md h-[72px] flex items-center justify-center"
                >
                  <span className="font-bold text-[#2B5BA6] text-[15px] group-hover:text-white transition-colors leading-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                    Solicitar Cotización
                  </span>
                  <ChevronRight className="w-5 h-5 text-[#2B5BA6] group-hover:text-white opacity-0 group-hover:opacity-100 transition-all flex-shrink-0 ml-2" />
                </button>
                <button className="flex-1 border-2 border-[#2B5BA6] bg-white px-4 rounded transition-all group hover:bg-[#2B5BA6] hover:shadow-md h-[72px] flex items-center justify-center">
                  <span className="font-bold text-[#2B5BA6] text-[15px] group-hover:text-white transition-colors leading-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                    Acerca de Nosotros
                  </span>
                  <ChevronRight className="w-5 h-5 text-[#2B5BA6] group-hover:text-white opacity-0 group-hover:opacity-100 transition-all flex-shrink-0 ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-12 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
            Galería de Aplicaciones
          </h2>
        </div>
        
        {/* Carousel Container - Full Width */}
        <div className="relative h-[550px] overflow-hidden bg-gray-100 w-full">
          <div className="relative w-full h-full flex items-center justify-center gap-4">
            {/* Previous Image Preview (Cropped Left) */}
            <div 
              className="h-full w-[25%] cursor-pointer transition-all hover:brightness-110 overflow-hidden"
              onClick={() => setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)}
              style={{ zIndex: 1 }}
            >
              <ImageWithFallback 
                src={galleryImages[(selectedImage - 1 + galleryImages.length) % galleryImages.length].src}
                alt="Anterior"
                className="w-full h-full object-cover scale-[2.2]"
                style={{ objectPosition: '80% center' }}
              />
            </div>

            {/* Current Image (Center) */}
            <div 
              className="relative h-full w-[45%] bg-white shadow-2xl"
              style={{ zIndex: 10 }}
            >
              <ImageWithFallback 
                src={galleryImages[selectedImage].src} 
                alt={galleryImages[selectedImage].alt} 
                className="w-full h-full object-cover" 
              />
              
              {/* Navigation Arrows */}
              <button
                onClick={() => setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)}
                className="absolute bottom-4 left-4 bg-white/90 hover:bg-white text-gray-800 p-3 shadow-lg transition-all hover:scale-110"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={() => setSelectedImage((selectedImage + 1) % galleryImages.length)}
                className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-gray-800 p-3 shadow-lg transition-all hover:scale-110"
                aria-label="Siguiente imagen"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Next Image Preview (Cropped Right) */}
            <div 
              className="h-full w-[25%] cursor-pointer transition-all hover:brightness-110 overflow-hidden"
              onClick={() => setSelectedImage((selectedImage + 1) % galleryImages.length)}
              style={{ zIndex: 1 }}
            >
              <ImageWithFallback 
                src={galleryImages[(selectedImage + 1) % galleryImages.length].src}
                alt="Siguiente"
                className="w-full h-full object-cover scale-[2.2]"
                style={{ objectPosition: '20% center' }}
              />
            </div>
          </div>
        </div>

        {/* Thumbnail Selector */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="flex gap-3 justify-center overflow-x-auto pb-2">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative flex-shrink-0 w-20 h-14 bg-gray-200 overflow-hidden border-2 transition-all ${
                  selectedImage === index 
                    ? 'border-[#2B5BA6] ring-2 ring-[#2B5BA6] ring-offset-2' 
                    : 'border-gray-300 hover:border-[#00A3E0]'
                }`}
              >
                <ImageWithFallback 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-full object-cover" 
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section id="especificaciones" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Especificaciones Técnicas
              </h2>
              <p className="text-[15px] text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Diseñada para operación intensiva 24/7 en centros de distribución y muelles de carga.
              </p>
              <p className="text-[15px] text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Sistema de alto rendimiento con accionamiento SafeDrive para trabajo continuo y máxima seguridad.
              </p>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Ofrece velocidad optimizada, dimensiones máximas extendidas y construcción robusta para tráfico intensivo.
              </p>
            </div>
            
            <div className="lg:w-2/3">
              <div className="bg-white border border-gray-200 shadow-sm rounded-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Ancho Máximo</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Hasta 9 metros (29.5 ft)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Alto Máximo</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Hasta 8 metros (26 ft)</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Material de Cortina</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Acero Galvanizado Calibre 22 (0.70mm)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Sistema de Operación</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Motor a eje directo SafeDrive con sistema de paracaidas integrado</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Acabado Estándar</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Pintura Electrostática en Polvo (Colores RAL)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Velocidad de Apertura</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>0.08-0.05 segundos por centímetro de altura de la cortina.</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Ciclos de uso</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>25 ciclos</td>
                    </tr>                 
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Beneficios
            </h2>
            <p className="text-base text-gray-900 tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Diseñada para entornos de alto tráfico con máxima productividad, seguridad operativa y mínimo mantenimiento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Beneficio 1 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Operación intensiva
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Diseñada para entornos de alto tráfico, soportando operación 24/7 con hasta 10,000 ciclos o más al año en movimiento continuo. Ideal para centros de distribución y muelles de carga intensivos.
              </p>
            </div>
            
            {/* Beneficio 2 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Accionamiento SafeDrive
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Motor de puerta enrollable SafeDrive con alto par, marcadores de seguridad y freno automático. Control avanzado mediante operaciones SafeDrive: arranques y paradas suaves, mantiene velocidad de apertura estable.
              </p>
            </div>

            {/* Beneficio 3 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Sistema sin resortes
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Al eliminar los resortes, se erradica el punto de falla más peligroso. La puerta permanece en óptimas condiciones, evitando paradas inesperadas y reduciendo costos de mantenimiento a largo plazo.
              </p>
            </div>

            {/* Beneficio 4 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Acabado profesional
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Recubrimiento en polvo electrostático con acabado profesional. El polvo de poliéster, diseñado y especificado especialmente para aplicaciones al aire libre, garantiza una puerta con óptimas condiciones incluso en ambientes extremos.
              </p>
            </div>

            {/* Beneficio 5 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Dimensiones extendidas
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Capacidad para vanos extra anchos de hasta 9-10 metros con velocidad optimizada. Perfecta para aplicaciones logísticas que requieren accesos amplios para vehículos de gran tamaño.
              </p>
            </div>

            {/* Beneficio 6 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Seguridad total integrada
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Freno de seguridad integrado en la caja reductora cumple con normativas europeas DIN EN12604/12605 y colombiana NTC204x. Garantiza seguridad operativa y protección contra emergencias.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  );
}
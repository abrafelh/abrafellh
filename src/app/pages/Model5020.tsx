import { useState, useEffect, useRef } from 'react';
import { Download, CheckCircle2, ChevronRight, FileText, ChevronLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useDropdown } from '../contexts/DropdownContext';
import { QuoteModal } from '../components/QuoteModal';

export function Model5020() {
  const [activeSection, setActiveSection] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const { activeDropdown } = useDropdown();
  const [scrolled, setScrolled] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Ocultar el header especial cuando el dropdown de productos está abierto
  const isDropdownOpen = activeDropdown === 'productos' || activeDropdown === 'productos-scroll';

  const galleryImages = [
    {
      src: "https://www.dropbox.com/scl/fi/7z9qz38gcpgw8ob07btms/IMG_2555.jpg?rlkey=8rkjrs5dvvpwlyzskr23km5qe&raw=1",
      alt: "Instalación 1"
    },
    {
      src: "https://www.dropbox.com/scl/fi/i1yrs8eoy6imla1zsjfvd/IMG_6667.JPEG?rlkey=0h7yqhxyrsyle06o984jdkv3w&raw=1",
      alt: "Instalación 2"
    },
    {
      src: "https://www.dropbox.com/scl/fi/8n7s7bsu7mzz4swkl4psj/IMG_3439.JPEG?rlkey=9dffwux9s9qtkhhyaadmtew6n&raw=1",
      alt: "Instalación 3"
    },
    {
      src: "https://www.dropbox.com/scl/fi/8bsigpojxblyh35c9g0cx/IMG_6657.JPEG?rlkey=ykux2wsu30izvjmoxv3qpb25k&raw=1",
      alt: "Instalación 4"
    },
    {
      src: "https://www.dropbox.com/scl/fi/1713hq43godvaxg1dmoc1/IMG_8637.JPG?rlkey=g9o13m7giz8l6ccjgw66tzxub&raw=1",
      alt: "Instalación 5"
    },
    {
      src: "https://www.dropbox.com/scl/fi/i4hi4qh82ulgpgyfi4308/IMG_9666.JPG?rlkey=vazkq86igzyu60sbppn6ddmx8&raw=1",
      alt: "Instalación 6"
    },
    {
      src: "https://www.dropbox.com/scl/fi/yhsq6nxh8o4bnohyq06mn/IMG_9760.JPEG?rlkey=i2uqpdw8cjnajfy89apv51qe8&raw=1",
      alt: "Instalación 7"
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) {
      return;
    }
    
    // Update active section
    setActiveSection(id);
    
    // Calculate position
    const headerOffset = 130;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const handleScroll = () => {
      const sections = ['overview', 'gallery', 'specs', 'benefits'];
      let current = 'overview';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
          }
        }
      }
      setActiveSection(current);
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Sub-navigation Bar (Sticky) */}
      {!isDropdownOpen && (
        <div className="sticky top-[64px] z-[60] bg-[#f4f4f4] border-b border-gray-300 shadow-sm w-full transition-all">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between h-auto md:h-14 py-2 md:py-0">
              {/* Nav Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-900" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('overview');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'overview' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Modelo 5020
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('gallery');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'gallery' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Galería
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('specs');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'specs' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Especificaciones
                </button>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    scrollToSection('benefits');
                  }}
                  className={`hover:text-[#2B5BA6] transition-colors py-2 border-b-2 cursor-pointer ${activeSection === 'benefits' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent'}`}
                >
                  Beneficios
                </button>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-4 mt-2 md:mt-0 pb-2 md:pb-0">
                <a 
                  href="https://www.dropbox.com/scl/fi/yp2kwyrqhnbyq7rex7dy6/Abrafelh-Puerta-Enrollable-5020.pdf?rlkey=zgkwn96umh8q55ue1omysgnzf&dl=1"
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
      <section id="overview" className="py-8 md:py-12">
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
                <ImageWithFallback 
                  src="https://www.dropbox.com/scl/fi/ha5s7uaogl0z3ltv21jsr/IMG_2719.jpg?rlkey=6d93m52wgx0s0g5cvv91ehxw2&raw=1" 
                  alt="Modelo 5020 Estándar"
                  className="w-full h-full object-cover drop-shadow-xl"
                  style={{ objectPosition: 'center top' }}
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="w-full lg:w-2/5 flex flex-col">
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Modelo 5020 Estandar
              </h1>
              
              <div className="w-16 h-1.5 bg-[#2B5BA6] mb-8"></div>
              
              <p className="text-base text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Diseñada para el trabajo duro del día a día, la puerta enrollable <strong>Modelo 5020</strong> es la solución definitiva para aplicaciones industriales de ciclo estándar en bodegas y centros de distribución.
              </p>
              
              <p className="text-base text-gray-900 mb-10 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Equipada con nuestro innovador sistema de operación libre de resortes, esta puerta elimina los mantenimientos costosos y previene accidentes, garantizando una operación suave, segura y confiable año tras año. Perfecta para asegurar sus instalaciones sin complicaciones.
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
      <section id="gallery" className="py-12 bg-gray-50 border-y border-gray-200">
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
      <section id="specs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Especificaciones Técnicas
              </h2>
              <p className="text-[15px] text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Diseñada para aplicaciones de dimensiones medianas y grandes.
              </p>
              <p className="text-[15px] text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Ideal para accesos de frecuencia baja, donde la puerta permanece mayor tiempo abierta o cerrada.
              </p>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Ofrece una solución robusta, segura y confiable para entornos industriales, comerciales y logísticos.
              </p>
            </div>
            
            <div className="lg:w-2/3">
              <div className="bg-white border border-gray-200 shadow-sm rounded-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Ancho Máximo</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Hasta 8.00 metros (26 ft)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Alto Máximo</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Hasta 7.50 metros (24 ft)</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Material de Lámina</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Acero Galvanizado Calibre 22 (0.70mm)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Sistema de Operación</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Motor con sistema de transmisión de cadenas (sin resortes) con paracaídas externo</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Acabado Estándar</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Pintura Electrostática (Colores RAL)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Velocidad de Apertura</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>0.2 - 0.3 metros por segundo</td>
                    </tr>
                    <tr className="hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Ciclos de uso hora</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>1 ciclo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Beneficios
            </h2>
            <p className="text-base text-gray-900 tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Diseñada pensando en la seguridad del operador y el ahorro a largo plazo de la empresa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Benefit 1 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Libre de resortes
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Al eliminar los resortes de torsión, se erradica el punto de falla más común y peligroso en las puertas tradicionales, reduciendo drásticamente los costos de mantenimiento.
              </p>
            </div>
            
            {/* Benefit 2 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Máxima seguridad
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Incorpora un sistema paracaídas (Safety Catch) integrado directamente en el motor que previene la caída accidental de la cortina en caso de falla mecánica.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Alta durabilidad
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Guías robustas de acero estructural y cortina reforzada diseñada para resistir impactos leves y condiciones ambientales adversas, previniendo la corrosión.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Operación suave
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Transmisión directa que asegura un movimiento continuo y silencioso, mejorando el entorno de trabajo y prolongando la vida útil del motor y los componentes.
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
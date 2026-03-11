import { useState, useEffect, useRef } from 'react';
import { Download, CheckCircle2, ChevronRight, FileText, ChevronLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useDropdown } from '../contexts/DropdownContext';
import { QuoteModal } from '../components/QuoteModal';

export function Product5020Res() {
  const [activeSection, setActiveSection] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const { activeDropdown } = useDropdown();
  const [scrolled, setScrolled] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Ocultar el header especial cuando el dropdown de productos está abierto
  const isDropdownOpen = activeDropdown === 'productos' || activeDropdown === 'productos-scroll';

  const galleryImages = [
    {
      src: "https://www.dropbox.com/scl/fi/131jd10vhud1zg4rnyoln/Imagen-de-WhatsApp-2025-07-14-a-las-15.24.50_b4ee5866.jpg?rlkey=2uonyuq5t5fmkity15rv98yap&raw=1",
      alt: "Aplicación 1",
      position: "65% center",
      rotation: -1
    },
    {
      src: "https://www.dropbox.com/scl/fi/yz2oq3kjny3wsalojw35g/Imagen-de-WhatsApp-2025-07-15-a-las-14.52.39_12d5e832.jpg?rlkey=tkgnrnsgru5ba9mq9zbi05b0h&raw=1",
      alt: "Aplicación 2",
      position: "center center",
      rotation: 0
    },
    {
      src: "https://www.dropbox.com/scl/fi/5nbiwg6z5tilwxt79h1t6/image.png?rlkey=airh8sisd74owbec49g2q0oh3&raw=1",
      alt: "Aplicación 3",
      position: "35% center",
      rotation: 0
    },
    {
      src: "https://www.dropbox.com/scl/fi/cbbeowgh9my93tekp6qzj/Imagen-de-WhatsApp-2025-07-16-a-las-09.49.02_1c3cd5f8.jpg?rlkey=17d5gnkxnspyw1gyor9lmm3tj&raw=1",
      alt: "Aplicación 4",
      position: "center 70%",
      rotation: 0
    },
    {
      src: "https://www.dropbox.com/scl/fi/q0kpxgmy8u0m0rkyi8nof/Imagen-de-WhatsApp-2025-07-14-a-las-15.33.37_8f36eb90.jpg?rlkey=fk8suwrpp8rl6me70ngmj6kp9&raw=1",
      alt: "Aplicación 5",
      position: "center 70%",
      rotation: 0
    },
    {
      src: "https://www.dropbox.com/scl/fi/vfwxtgq6wvxxs7xidooop/Imagen-de-WhatsApp-2025-07-14-a-las-16.57.49_ad504e9d.jpg?rlkey=5n0vdbo9ak4quf6dolw6glhwj&raw=1",
      alt: "Aplicación 6",
      position: "center center",
      rotation: -1
    },
    {
      src: "https://www.dropbox.com/scl/fi/sftxvu5e1lezonqqdq3q0/image-2.png?rlkey=u7hxq8jnxh4bmdyzlhupiai2l&raw=1",
      alt: "Aplicación 7",
      position: "center center",
      rotation: 0
    },
    {
      src: "https://www.dropbox.com/scl/fi/evmt8vnw4w9hd9ckwofsw/image-1.png?rlkey=pd0lfr7m83vdffrj2c802g3ju&raw=1",
      alt: "Aplicación 8",
      position: "center center",
      rotation: 0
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
                  Modelo 5020Res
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
                  href="https://www.dropbox.com/scl/fi/jfxjj82hoye5d4duka9az/Abrafelh-Puerta-Enrollable-5020Res.pdf?rlkey=3gt5cazx4jl6lcc1c4ijfaqsa&dl=1"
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
            <a href="/" className="hover:text-[#2B5BA6]">Puertas Ligeras</a>
            <span>/</span>
            <span className="text-[#2B5BA6]">Serie 5000</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            {/* Product Image */}
            <div className="w-full lg:w-3/5">
              <div className="relative aspect-[4/3] bg-white rounded-sm overflow-hidden">
                <ImageWithFallback 
                  src="https://www.dropbox.com/scl/fi/i3zjvu49yoaf43e3i6vu1/IMG_5499.jpg?rlkey=wobul7gaa5l6wp3uziojb07pn&raw=1" 
                  alt="Modelo 5020Res"
                  className="w-full h-full object-cover drop-shadow-xl"
                  style={{ objectPosition: 'center top' }}
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="w-full lg:w-2/5 flex flex-col">
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Modelo 5020Res
              </h1>
              
              <div className="w-16 h-1.5 bg-[#2B5BA6] mb-8"></div>
              
              <p className="text-base text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                La puerta enrollable perfecta para su hogar o negocio. El <strong>Modelo 5020Res</strong> combina seguridad reforzada con un diseño compacto y elegante, ideal para cocheras residenciales y locales comerciales de hasta 7 metros de ancho.
              </p>
              
              <p className="text-base text-gray-900 mb-10 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Fabricada en láminas de acero galvanizado de alta resistencia, esta puerta no solo protege sus espacios, sino que también ofrece acabados personalizables en múltiples colores para complementar su estilo. Su sistema sin resortes garantiza máxima seguridad y cero mantenimiento complicado.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <button 
                  className="flex-1 border-2 border-[#2B5BA6] bg-white px-4 rounded transition-all group hover:bg-[#2B5BA6] hover:shadow-md h-[72px] flex items-center justify-center"
                  onClick={() => setIsQuoteModalOpen(true)}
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
                style={{ 
                  objectPosition: galleryImages[selectedImage].position,
                  transform: `rotate(${galleryImages[selectedImage].rotation}deg)`
                }}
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
                Fabricación a la medida exacta para su hogar o negocio.
              </p>
              <p className="text-[15px] text-gray-900 mb-6 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Ideal para cocheras residenciales y locales comerciales que requieren seguridad sin comprometer el espacio.
              </p>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Ofrece una solución compacta, segura y confiable con acabados personalizables.
              </p>
            </div>
            
            <div className="lg:w-2/3">
              <div className="bg-white border border-gray-200 shadow-sm rounded-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Ancho Máximo</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Hasta 7.00 metros (23 ft)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Alto Máximo</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Hasta 2.60 metros (8.5 ft)</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Material de Lámina</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Acero Galvanizado Calibre 22 (0.70mm)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Sistema de Operación</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Motor con sistema de transmisión de cadenas (sin resortes)</td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Acabado Estándar</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>	Pintura Electrostática (Colores RAL)</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Velocidad de Apertura</th>
                      <td className="py-4 px-6 text-gray-900 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>0.2 - 0.3 metros por segundo</td>
                    </tr>
                    <tr className="hover:bg-gray-100 transition-colors">
                      <th className="py-4 px-6 font-semibold text-gray-900 w-1/3 text-[15px]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>Ciclos de uso por hora</th>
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
              Diseñada pensando en la seguridad del hogar y el confort de su familia o negocio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Benefit 1 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Seguridad Reforzada
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Fabricada con láminas de acero galvanizado de alta resistencia que cumplen con estándares EN 12604. Sistema de clip anti-caída previene accidentes y ofrece tranquilidad total.
              </p>
            </div>
            
            {/* Benefit 2 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Optimización de Espacio
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Se enrolla en un compacto tamaño de solo 45cm, sin invadir espacio en el techo ni la entrada del garaje. Perfecto para viviendas con techos bajos o espacios reducidos.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Sistema sin Resortes
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Al eliminar resortes, cables y guayas, se erradica el punto de falla más común en puertas tradicionales, garantizando mayor seguridad y menos mantenimiento a lo largo de los años.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-white border border-gray-200 p-8 rounded-md shadow-md hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Durabilidad y Personalización
              </h3>
              <p className="text-[15px] text-gray-900 leading-relaxed tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Pintura poliéster de alta resistencia al exterior que requiere mantenimiento mínimo. Disponible en múltiples colores lisos, texturados y especiales bajo pedido.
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
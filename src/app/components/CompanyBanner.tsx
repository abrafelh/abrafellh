import { ImageWithFallback } from './figma/ImageWithFallback';

export function CompanyBanner() {
  return (
    <section className="relative overflow-hidden mt-8 mb-4">
      <div className="bg-[#2B5BA6] shadow-lg flex flex-col md:flex-row">
        
        {/* Contenedor interno con max-width */}
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row">
          
          {/* Imagen a la izquierda - Marco más pequeño */}
          <div className="w-full md:w-[28%]">
            <div className="relative overflow-hidden h-40 md:h-48">
              <ImageWithFallback
                src="https://www.dropbox.com/scl/fi/rmfxwb8qmezzeom0rq7hp/WhatsApp-Image-2026-03-09-at-11.11.43-AM.jpeg?rlkey=u6q99rwx8hzikxz1w5w0gfdm8&raw=1"
                alt="ABRAFELH - Fabricación con calidad"
                className="w-full h-full object-cover"
                style={{ 
                  objectPosition: '35% 60%',
                  imageRendering: '-webkit-optimize-contrast',
                  WebkitBackfaceVisibility: 'hidden',
                  backfaceVisibility: 'hidden',
                  transform: 'translateZ(0)'
                }}
              />
              {/* Overlay diagonal (estilo DHL) */}
              <div className="hidden md:block absolute top-0 right-0 bottom-0 w-16 bg-[#2B5BA6]" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}></div>
            </div>
          </div>

          {/* Texto a la derecha - 72% del espacio */}
          <div className="w-full md:w-[72%] p-8 md:p-10 flex flex-col justify-center">
            <h2 
              className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4 tracking-tight leading-tight" 
              style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
            >
              Pasión y Calidad en Cada Puerta
            </h2>
            <p 
              className="text-white/90 text-base leading-relaxed tracking-tight max-w-2xl" 
              style={{ fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Somos una empresa familiar con 15 años de experiencia en Montería, Córdoba. Fabricamos puertas de alta calidad para el hogar, comercio e industria, respaldando su inversión desde la materia prima hasta la instalación final.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
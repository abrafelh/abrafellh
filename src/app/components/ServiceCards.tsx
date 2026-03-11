import { FileText, Handshake } from 'lucide-react';
import { useState } from 'react';
import { QuoteModal } from './QuoteModal';
import { BusinessAccountModal } from './BusinessAccountModal';

export function ServiceCards() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isBusinessAccountModalOpen, setIsBusinessAccountModalOpen] = useState(false);

  return (
    <>
      <div className="relative -mt-12 z-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contenedor principal sin gap, esquinas ligeramente redondeadas */}
        <div className="flex flex-col md:flex-row bg-white rounded-sm shadow-md overflow-hidden border border-gray-200 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          
          {/* Card 1: Obtenga una Cotización */}
          <div 
            className="flex-1 py-6 px-4 group hover:bg-gray-50 transition-colors cursor-pointer relative"
            onClick={() => setIsQuoteModalOpen(true)}
          >
            {/* Línea de color de separación / acento en hover */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-[#00A3E0] transition-colors"></div>
            
            <div className="flex justify-center mb-3">
              <FileText className="w-8 h-8 text-[#2B5BA6] group-hover:text-[#00A3E0] transition-colors" />
            </div>
            <h3 className="text-center font-bold text-base mb-1 text-gray-900 group-hover:text-[#00A3E0] transition-colors" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Obtenga una Cotización
            </h3>
            <p className="text-center text-xs text-gray-900 tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Calcule el costo, comparte y compare opciones
            </p>
          </div>

          {/* Card 2: Solicitar una cuenta de empresa */}
          <div 
            className="flex-1 py-6 px-4 group hover:bg-gray-50 transition-colors cursor-pointer relative"
            onClick={() => setIsBusinessAccountModalOpen(true)}
          >
            {/* Línea de color de separación / acento en hover */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-[#00A3E0] transition-colors"></div>

            <div className="flex justify-center mb-3">
              <Handshake className="w-8 h-8 text-[#2B5BA6] group-hover:text-[#00A3E0] transition-colors" />
            </div>
            <h3 className="text-center font-bold text-base mb-1 text-gray-900 group-hover:text-[#00A3E0] transition-colors" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Solicitar cuenta de empresa
            </h3>
            <p className="text-center text-xs text-gray-900 tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              ¿Proyectos regulares o frecuentes? Más información sobre descuentos
            </p>
          </div>

        </div>
      </div>

      {/* Modal de Cotización */}
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />

      {/* Modal de Cuenta de Empresa */}
      <BusinessAccountModal 
        isOpen={isBusinessAccountModalOpen} 
        onClose={() => setIsBusinessAccountModalOpen(false)} 
      />
    </>
  );
}
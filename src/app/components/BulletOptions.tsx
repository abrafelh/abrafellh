import { CheckCircle2, Check, ChevronRight, Circle } from 'lucide-react';

/**
 * Component to showcase different bullet/icon alternatives for feature lists
 * You can choose one of these designs and replace the current bullets
 */

export function BulletOptions() {
  const features = [
    "Sistema libre de resortes",
    "Para uso liviano hasta intensivo 24/7",
    "Sistemas anticaída integrados",
    "Acabado en pintura electrostática",
    "Controles inteligentes SafeDrive",
    "Para vanos extra anchos y altos"
  ];

  return (
    <div className="w-full bg-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
          Alternativas de Bullets para Características
        </h1>
        <p className="text-base text-gray-600 mb-12" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
          Elige el diseño que mejor se adapte al estilo corporativo de ABRAFELH
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Option 1: Current Design - Box with inner dot */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 1: Diseño Actual
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Cuadrito con punto interno (original)
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-5 h-5 rounded-sm bg-[#00A3E0]/20 flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 bg-[#2B5BA6] rounded-sm"></div>
                  </div>
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Option 2: Checkmark with circle background */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 2: Check con Círculo
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Marca de verificación moderna
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-5 h-5 rounded-full bg-[#2B5BA6] flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white stroke-[3]" />
                  </div>
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Option 3: CheckCircle2 icon from lucide */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 3: Icono Check Circular
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Icono completo con borde circular
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[#2B5BA6] mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Option 4: Simple dot (círculo sólido) */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 4: Punto Sólido
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Círculo simple y minimalista
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-[#2B5BA6] mr-4 flex-shrink-0 mt-1.5"></div>
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Option 5: Square solid */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 5: Cuadrado Sólido
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Cuadrado lleno en azul royal
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-2 h-2 bg-[#2B5BA6] mr-4 flex-shrink-0 mt-1.5"></div>
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Option 6: ChevronRight icon */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 6: Flecha Chevron
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Chevron dinámico hacia la derecha
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <ChevronRight className="w-5 h-5 text-[#00A3E0] mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Option 7: Gradient circle */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 7: Círculo con Gradiente
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Círculo con degradado de colores corporativos
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-2 h-2 rounded-full mr-4 flex-shrink-0 mt-1.5" style={{ background: 'linear-gradient(135deg, #2B5BA6 0%, #00A3E0 100%)' }}></div>
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Option 8: Double square (modern) */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Opción 8: Doble Cuadrado
            </h3>
            <p className="text-sm text-gray-600 mb-6" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Cuadrados superpuestos con colores corporativos
            </p>
            <ul className="space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <div className="relative w-5 h-5 mr-3 flex-shrink-0 mt-0.5">
                    <div className="absolute w-4 h-4 bg-[#00A3E0]/30 rounded-sm"></div>
                    <div className="absolute w-2.5 h-2.5 bg-[#2B5BA6] rounded-sm top-1.5 left-1.5"></div>
                  </div>
                  <span className="text-sm text-gray-900 font-medium leading-snug tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
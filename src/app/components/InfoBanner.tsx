import { ImageWithFallback } from './figma/ImageWithFallback';

export function InfoBanner() {
  return (
    <section className="bg-gray-100 py-12 border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#2B5BA6] rounded-sm overflow-hidden shadow-lg flex flex-col md:flex-row relative">
          
          {/* Imagen (Opcional - estilo banner DHL) */}
          <div className="w-full md:w-1/3 h-48 md:h-auto relative">
             <ImageWithFallback 
                src="https://images.unsplash.com/photo-1771153511650-095180992e08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlcHJpbnQlMjBhYnN0cmFjdCUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3Mjk4NzQ1Nnww&ixlib=rb-4.1.0&q=80&w=1080" 
                alt="Config-ur-door" 
                className="w-full h-full object-cover"
              />
              {/* Overlay diagonal (estilo DHL) */}
              <div className="hidden md:block absolute top-0 right-0 bottom-0 w-16 bg-[#2B5BA6]" style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}></div>
          </div>

          {/* Contenido */}
          <div className="p-8 md:p-12 flex-1 flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              Exclusivo para Distribuidores: Config-ur-door
            </h2>
            <p className="text-white/90 text-base md:text-lg mb-8 max-w-2xl tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Agilice sus cotizaciones y pedidos. Nuestra nueva herramienta le permite configurar modelos, medidas y accesorios en tiempo real, obteniendo precios instantáneos para sus clientes.
            </p>
            <button className="self-start bg-[#00A3E0] hover:bg-white hover:text-[#00A3E0] text-white font-bold py-3 px-8 rounded-sm transition-colors border border-transparent hover:border-[#00A3E0]" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Acceder al Configurador
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
}
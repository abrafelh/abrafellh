export function About() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ml-[6.75%]">
        
        {/* Título simple */}
        <div className="mb-12">
          <h1 
            className="text-4xl md:text-5xl text-[#2B5BA6] tracking-tight" 
            style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
          >
            Acerca de Nosotros
          </h1>
        </div>

        {/* Contenido Principal */}
        <div className="space-y-4 mb-16 max-w-4xl">
          <p 
            className="text-base text-black"
            style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
          >
            Nos mueve la pasión por fabricar puertas bien hechas con calidad, cada trabajo que realizamos nos permite respaldar y proteger la inversión y el patrimonio del cliente con seguridad y confianza. Detrás de cada puerta que hacemos, estamos nosotros
          </p>

          <p 
            className="text-base text-black"
            style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
          >
            Somos una empresa familiar ubicada en la ciudad de Montería, Cordoba y desde hace 15 años hemos estado trabajando en puertas de garaje para el hogar, para el comercio y la industria
          </p>

          <p 
            className="text-base text-black"
            style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
          >
            Creemos que es posible hacer puertas que faciliten la vida de las personas y embellezcan sus construcciones, nos esforzamos diariamente por que los productos que fabricamos sean de alta calidad desde que transformamos la materia prima hasta que instalamos el producto terminado en el sitio de trabajo
          </p>
        </div>

        {/* Video Player */}
        <div className="max-w-4xl mt-12">
          <div className="rounded-lg overflow-hidden shadow-lg border-4 border-[#2B5BA6]">
            <div className="relative" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/HGOlkurzhDE?rel=0&modestbranding=1&showinfo=0&controls=1"
                title="Video ABRAFELH"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        </div>
      </div>
    </div>
  );
}
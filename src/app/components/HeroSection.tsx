export function HeroSection() {
  return (
    <section className="relative min-h-[400px] flex items-center overflow-hidden py-16">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://www.dropbox.com/scl/fi/dg058d5mjclx7aor723q8/IMG_2555.jpg?rlkey=qkseng494kjpkt63yrrwwlfa9&raw=1"
          alt="Puertas enrollables ABRAFELH"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl pb-8">
          <h1 className="text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-4 drop-shadow-lg tracking-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 700 }}>
            Fabricamos Puertas Enrollables de Seguridad
          </h1>
          <p className="text-white/95 text-base md:text-lg max-w-2xl drop-shadow-md tracking-tight" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
            Calidad, resistencia y diseño para proteger tu patrimonio
          </p>
        </div>
      </div>
    </section>
  );
}
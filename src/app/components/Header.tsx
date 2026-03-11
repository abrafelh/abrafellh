import { Search, MapPin, Globe, ChevronDown, ChevronRight, X } from 'lucide-react';
import logoImage from '../../assets/952c993256c303354f63bfc9526b618628e4234c.png';
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { useDropdown } from '../contexts/DropdownContext';

const categories = [
  {
    id: 'industriales',
    name: 'Puertas Industriales',
    description: 'Soluciones robustas y de alto rendimiento diseñadas para satisfacer cualquier exigencia. Cubrimos desde aplicaciones de trabajo liviano en bodegas hasta operación intensiva 24/7 en centros de distribución, garantizando siempre la máxima seguridad con sistemas libres de resortes y tecnología anticaída.',
    models: [
      {
        name: 'Modelo 5020 Estandar',
        image: 'https://www.dropbox.com/scl/fi/ha5s7uaogl0z3ltv21jsr/IMG_2719.jpg?rlkey=6d93m52wgx0s0g5cvv91ehxw2&raw=1',
        application: 'Ideal para aplicaciones industriales de trabajo liviano a medio en bodegas, con operación de ciclo estándar.'
      },
      {
        name: 'Modelo 5020HD Trabajo Intensivo',
        image: 'https://www.dropbox.com/scl/fi/kdfz9d5564dbtqdxda3kx/IMG_9852.jpg?rlkey=r4r5xgkhzv813b8sapc5a5dk4&raw=1',
        application: 'Diseñada para uso continuo 24/7, vanos extra anchos y exigencias de industria pesada sin interrupciones.'
      }
    ]
  },
  {
    id: 'comerciales',
    name: 'Puertas Ligeras',
    description: 'La puerta perfecta para su hogar o negocio. Seguridad reforzada con acero galvanizado de alta resistencia, sistema sin resortes para máximo confort y diseño compacto que se enrolla en solo 45 cm de altura. Disponible a la medida hasta 7.00 metros de ancho por 2.60 metros de alto con acabados personalizables en múltiples colores.',
    models: [
      {
        name: 'Modelo 5020Res',
        image: 'https://www.dropbox.com/scl/fi/i3zjvu49yoaf43e3i6vu1/IMG_5499.jpg?rlkey=wobul7gaa5l6wp3uziojb07pn&raw=1',
        application: 'Ideal para uso residencial o comercial de hasta 7.00 metros de ancho por 2.60 metros de alto.'
      }
    ]
  },
  {
    id: 'servicios',
    name: 'Instalacion y Servicios',
    description: 'Nuestro equipo técnico altamente capacitado asegura que su puerta quede instalada perfectamente y funcionando al 100%. Ofrecemos planes integrales para extender la vida útil de su inversión y responder rápidamente a cualquier eventualidad.',
    models: [
      {
        name: 'Instalación Certificada',
        image: 'https://images.unsplash.com/photo-1719050817004-c76eb7c75c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JrZXIlMjBpbnN0YWxsaW5nJTIwbWV0YWwlMjBkb29yfGVufDF8fHx8MTc3Mjk4NzQ0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
        application: 'Montaje profesional garantizando el ajuste perfecto, calibración de motores y operación segura.'
      },
      {
        name: 'Mantenimiento Preventivo',
        image: 'https://images.unsplash.com/photo-1615746363486-92cd8c5e0a90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWNoYW5pYyUyMHRlY2huaWNpYW4lMjBjbGlwYm9hcmR8ZW58MXx8fHwxNzcyOTg5ODAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
        application: 'Revisiones periódicas para lubricación, ajuste de componentes y prevención de desgaste prematuro.'
      }
    ]
  }
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { activeDropdown, setActiveDropdown } = useDropdown();
  const [activeTab, setActiveTab] = useState('industriales');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [forceScrolledMode, setForceScrolledMode] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Cerrar dropdown de ubicación al hacer scroll
      if (isLocationOpen) {
        setIsLocationOpen(false);
      }
      
      // Solo actualizar scrolled basado en scroll si no está forzado el modo scrolled
      if (!forceScrolledMode) {
        if (currentScrollY > 50) {
          setScrolled(true);
        } else {
          setScrolled(false);
        }
      }
    };

    const handleOpenMenu = (e: Event) => {
      const customEvent = e as CustomEvent;
      
      // Forzar el modo scrolled ANTES de hacer scroll
      setForceScrolledMode(true);
      setScrolled(true);
      
      // Configurar la pestaña
      if (customEvent.detail?.category) {
        setActiveTab(customEvent.detail.category);
      }
      
      // Abrir el dropdown en versión scrolled
      setActiveDropdown('productos-scroll');
      
      // Hacer scroll instantáneo después (esto ya no afectará el estado scrolled)
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('open-products-dropdown', handleOpenMenu);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('open-products-dropdown', handleOpenMenu);
    };
  }, [forceScrolledMode, isLocationOpen]);

  const toggleDropdown = (menu: string) => {
    if (activeDropdown === menu) {
      setActiveDropdown(null);
      // Resetear el modo forzado cuando se cierra
      setForceScrolledMode(false);
    } else {
      setActiveDropdown(menu);
      // Cuando se abre el dropdown, establecer la pestaña correspondiente
      if (menu === 'productos' || menu === 'productos-scroll') {
        setActiveTab('industriales');
      } else if (menu === 'servicios' || menu === 'servicios-scroll') {
        setActiveTab('servicios');
      }
    }
  };

  const ProductosDropdown = () => {
    const activeCategory = categories.find((c) => c.id === activeTab) || categories[0];
    const isScrolledState = activeDropdown === 'productos-scroll';
    const navigate = useNavigate();

    const handleModelClick = (modelName: string) => {
      if (modelName.includes('5020HD')) {
        navigate('/producto/5020hd');
        setActiveDropdown(null);
        setForceScrolledMode(false);
      } else if (modelName.includes('5020Res')) {
        navigate('/producto/5020res');
        setActiveDropdown(null);
        setForceScrolledMode(false);
      } else if (modelName.includes('5020')) {
        navigate('/producto/5020');
        setActiveDropdown(null);
        setForceScrolledMode(false);
      }
    };

    return (
      <div 
        className="absolute top-full left-0 right-0 bg-white z-50 text-gray-800 border-t border-gray-200" 
        style={{ 
          cursor: 'default', 
          height: isScrolledState ? 'calc(100vh - 64px)' : 'calc(100vh - 120px)',
          overflow: 'hidden'
        }}
      >
        <div className="w-full h-full flex bg-white">
            
            {/* Menu Lateral (Izquierda) */}
            <div className="w-1/4 py-10 pr-6 pl-8 border-r border-gray-200 flex flex-col bg-gray-50/50 h-full">
              <div className="flex flex-col space-y-3 max-w-[1400px] mx-auto w-full">
                {categories.map((category) => {
                  const isActive = activeTab === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={(e) => { e.stopPropagation(); setActiveTab(category.id); }}
                      className={`text-left py-5 px-6 text-[15px] transition-all rounded border flex items-center justify-between group ${
                        isActive
                          ? 'bg-white text-[#2B5BA6] border-gray-200 shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                          : 'bg-white text-gray-700 border-gray-200 shadow-md hover:shadow-[0_1px_4px_rgba(0,0,0,0.5)] hover:text-[#2B5BA6]'
                      }`}
                      style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                    >
                      <span className="font-semibold">{category.name}</span>
                      <ChevronRight className={`w-5 h-5 transition-colors ${isActive ? 'text-[#2B5BA6]' : 'text-gray-400 group-hover:text-[#2B5BA6]'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contenido Dinámico (Derecha) - Fondo blanco fijo */}
            <div className="w-3/4 h-full bg-white relative" style={{ overflow: 'hidden' }}>
              
              {/* Renderizar TODAS las pestañas simultáneamente */}
              {categories.map((category) => (
                <div 
                  key={category.id}
                  className="absolute inset-0 bg-white"
                  style={{ 
                    display: activeTab === category.id ? 'block' : 'none',
                    overflow: 'auto'
                  }}
                >
                  <div className="py-10 pl-12 pr-8">
                    {/* Header del contenido activo */}
                    <div className="mb-8 max-w-4xl">
                      <h4 className="text-[22px] font-semibold text-gray-900 mb-3" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                        {category.name}
                      </h4>
                      <p className="text-[15px] text-gray-900 leading-relaxed" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                        {category.description}
                      </p>
                    </div>

                    {/* Grid de Modelos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
                      {category.models.map((model, index) => (
                        <div key={index} onClick={() => handleModelClick(model.name)} className="flex flex-col group cursor-pointer">
                          {/* Contenedor de Imagen con Efecto Hover */}
                          <div className="relative w-full h-52 bg-gray-100 overflow-hidden rounded-sm border border-gray-200 mb-4">
                            <img 
                              src={model.image} 
                              alt={model.name} 
                              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                                model.name.includes('5020') && !model.name.includes('5020HD') ? 'object-[center_10%]' : 
                                model.name.includes('5020') ? 'object-[center_55%]' : ''
                              }`}
                            />
                            
                            {/* Tooltip superpuesto oscuro en hover */}
                            <div className="absolute inset-0 bg-[#2B5BA6]/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                              <p className="text-white text-[14px] leading-relaxed text-center drop-shadow-sm" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                                {model.application}
                              </p>
                            </div>
                          </div>
                          
                          {/* Nombre del modelo */}
                          <div className="border-2 border-[#2B5BA6] bg-white px-4 rounded transition-all group-hover:bg-[#2B5BA6] group-hover:shadow-md h-[72px] flex items-center">
                            <h5 className="font-bold text-[#2B5BA6] text-[15px] group-hover:text-white transition-colors flex items-center justify-between w-full leading-tight" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                              <span>{model.name}</span>
                              <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2" />
                            </h5>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Header normal - dos franjas - se desliza hacia arriba al hacer scroll */}
      <div className={`bg-white relative transition-transform duration-500 ease-out ${
        scrolled ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}>
        {/* Header superior blanco - versión normal */}
        <div className="text-gray-700 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center">
                <Link to="/">
                  <img 
                    src={logoImage}
                    alt="ABRAFELH Logo" 
                    className="h-[50px]"
                  />
                </Link>
              </div>

              {/* Right side navigation */}
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-1 hover:text-[#00A3E0] transition-colors" onClick={() => setIsLocationOpen(!isLocationOpen)}>
                  <MapPin className="w-4 h-4" />
                  <span className="text-[15px]">Nuestra Ubicación</span>
                </button>
                <button className="hover:text-[#00A3E0] transition-colors">
                  <Search className="w-5 h-5" />
                </button>
                <button className="flex items-center gap-1 hover:text-[#00A3E0] transition-colors">
                  <Globe className="w-4 h-4" />
                  <span className="text-[15px]">Colombia</span>
                </button>
                <div className="flex gap-2">
                  <button className="text-[15px] hover:text-[#00A3E0] transition-colors">EN</button>
                  <button className="text-[15px] font-semibold text-[#2B5BA6]">ES</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de navegación azul royal - versión normal */}
        <nav className="bg-[#2B5BA6] text-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <div className="flex items-center gap-8 h-full">
                <button 
                  onClick={() => toggleDropdown('productos')}
                  className={`flex items-center gap-1 text-[15px] transition-colors h-full px-2 border-b-4 ${activeDropdown === 'productos' ? 'border-white text-white' : 'border-transparent text-white/90 hover:text-white'}`}
                >
                  Productos
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'productos' ? 'rotate-180' : ''}`} />
                </button>
                <button 
                  onClick={() => toggleDropdown('servicios')}
                  className={`flex items-center gap-1 text-[15px] transition-colors h-full px-2 border-b-4 ${activeDropdown === 'servicios' ? 'border-white text-white' : 'border-transparent text-white/90 hover:text-white'}`}
                >
                  Servicios
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'servicios' ? 'rotate-180' : ''}`} />
                </button>
                <Link 
                  to="/acerca-de-nosotros"
                  className="text-[15px] hover:text-white text-white/90 transition-colors h-full px-2 border-b-4 border-transparent hover:border-white flex items-center"
                >
                  Acerca de Nosotros
                </Link>
                <Link 
                  to="/contacto"
                  className="text-[15px] hover:text-white text-white/90 transition-colors h-full px-2 border-b-4 border-transparent hover:border-white flex items-center"
                >
                  Contacto
                </Link>
              </div>

              {/* Botón Ingrese al portal de clientes con Dropdown */}
              <div className="relative">
                <button 
                  className="flex items-center gap-1 text-[15px] hover:text-gray-200 transition-colors"
                  onClick={() => setIsLoginOpen(!isLoginOpen)}
                >
                  Ingrese al portal de clientes
                  <ChevronDown className={`w-4 h-4 transition-transform ${isLoginOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Login */}
                {isLoginOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl z-[60] p-6">
                    <h3 
                      className="text-xl text-[#2B5BA6] mb-4"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    >
                      Portal de Clientes
                    </h3>
                    
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                      <div>
                        <label 
                          htmlFor="email" 
                          className="block text-sm text-gray-700 mb-1"
                          style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                        >
                          Correo electrónico
                        </label>
                        <input
                          type="email"
                          id="email"
                          placeholder="correo@ejemplo.com"
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                          style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                        />
                      </div>

                      <div>
                        <label 
                          htmlFor="password" 
                          className="block text-sm text-gray-700 mb-1"
                          style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                        >
                          Contraseña
                        </label>
                        <input
                          type="password"
                          id="password"
                          placeholder="••••••••"
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                          style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#2B5BA6] text-white py-2.5 rounded-md hover:bg-[#1e4278] transition-colors"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      >
                        Ingresar
                      </button>

                      <div className="text-center">
                        <a 
                          href="#" 
                          className="text-sm text-[#00A3E0] hover:underline"
                          style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                        >
                          ¿Olvidaste tu contraseña?
                        </a>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
          {/* Dropdown flotante */}
          {!scrolled && (activeDropdown === 'productos' || activeDropdown === 'servicios') && <ProductosDropdown />}

          {/* Overlay para cerrar el dropdown de login */}
          {isLoginOpen && (
            <div 
              className="fixed inset-0 z-[55]" 
              onClick={() => setIsLoginOpen(false)}
            />
          )}
        </nav>
      </div>

      {/* Versión scrolled - baja como persiana con altura compacta - se oculta hacia arriba al volver */}
      <div 
        className={`absolute top-0 left-0 right-0 z-10 bg-white border-b border-gray-200 shadow-md transition-all duration-500 ease-out ${
          scrolled ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between h-16">
            {/* Logo + Navegación juntos */}
            <div className="flex items-center gap-8 h-full">
              <Link to="/">
                <img 
                  src={logoImage}
                  alt="ABRAFELH Logo" 
                  className="h-[50px]"
                />
              </Link>
              <button 
                onClick={() => toggleDropdown('productos-scroll')}
                className={`flex items-center gap-1 text-[15px] transition-colors h-full px-2 border-b-4 ${activeDropdown === 'productos-scroll' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent text-gray-700 hover:text-[#2B5BA6]'}`}
              >
                Productos
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'productos-scroll' ? 'rotate-180' : ''}`} />
              </button>
              <button 
                onClick={() => toggleDropdown('servicios-scroll')}
                className={`flex items-center gap-1 text-[15px] transition-colors h-full px-2 border-b-4 ${activeDropdown === 'servicios-scroll' ? 'border-[#2B5BA6] text-[#2B5BA6]' : 'border-transparent text-gray-700 hover:text-[#2B5BA6]'}`}
              >
                Servicios
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'servicios-scroll' ? 'rotate-180' : ''}`} />
              </button>
              <Link 
                to="/acerca-de-nosotros"
                className="text-[15px] hover:text-[#2B5BA6] transition-colors h-full px-2 border-b-4 border-transparent hover:border-[#2B5BA6] flex items-center"
              >
                Acerca de Nosotros
              </Link>
              <Link 
                to="/contacto"
                className="text-[15px] hover:text-[#2B5BA6] transition-colors h-full px-2 border-b-4 border-transparent hover:border-[#2B5BA6] flex items-center"
              >
                Contacto
              </Link>
            </div>

            {/* Botón Ingrese al portal de clientes con Dropdown - versión scrolled */}
            <div className="relative">
              <button 
                className="flex items-center gap-1 text-[15px] text-[#2B5BA6] hover:text-[#00A3E0] transition-colors"
                onClick={() => setIsLoginOpen(!isLoginOpen)}
              >
                Ingrese al portal de clientes
                <ChevronDown className={`w-4 h-4 transition-transform ${isLoginOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Login */}
              {isLoginOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl z-[60] p-6">
                  <h3 
                    className="text-xl text-[#2B5BA6] mb-4"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  >
                    Portal de Clientes
                  </h3>
                  
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div>
                      <label 
                        htmlFor="email-scrolled" 
                        className="block text-sm text-gray-700 mb-1"
                        style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      >
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        id="email-scrolled"
                        placeholder="correo@ejemplo.com"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                        style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      />
                    </div>

                    <div>
                      <label 
                        htmlFor="password-scrolled" 
                        className="block text-sm text-gray-700 mb-1"
                        style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      >
                        Contraseña
                      </label>
                      <input
                        type="password"
                        id="password-scrolled"
                        placeholder="••••••••"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                        style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#2B5BA6] text-white py-2.5 rounded-md hover:bg-[#1e4278] transition-colors"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    >
                      Ingresar
                    </button>

                    <div className="text-center">
                      <a 
                        href="#" 
                        className="text-sm text-[#00A3E0] hover:underline"
                        style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      >
                        ¿Olvidaste tu contraseña?
                      </a>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Dropdown flotante para versión scrolleada - fuera del max-w para ocupar todo el ancho */}
        {(activeDropdown === 'productos-scroll' || activeDropdown === 'servicios-scroll') && <ProductosDropdown />}
        
        {/* Overlay para cerrar el dropdown de login */}
        {isLoginOpen && (
          <div 
            className="fixed inset-0 z-[55]" 
            onClick={() => setIsLoginOpen(false)}
          />
        )}
      </div>

      {/* Dropdown de Ubicación - Flota sobre todo */}
      {isLocationOpen && (
        <div className="absolute top-full left-0 right-0 z-[95] bg-white shadow-lg border-b border-gray-200 animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-start gap-6">
              {/* Mapa pequeño - Vista previa */}
              <div className="w-80 h-48 rounded overflow-hidden border border-gray-200 flex-shrink-0 relative bg-gray-100">
                <iframe
                  src="https://www.google.com/maps?q=Carrera+8+38-20,+Montería,+Córdoba,+Colombia&output=embed&z=16"
                  width="100%"
                  height="100%"
                  style={{ border: 0, pointerEvents: 'none' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación ABRAFELH"
                ></iframe>
                {/* Overlay con mensaje para interactividad */}
                <div className="absolute inset-0 bg-transparent cursor-pointer" onClick={() => window.open('https://www.google.com/maps/place/Carrera+8+%2338-20,+Montería,+Córdoba,+Colombia', '_blank')}>
                  <div className="absolute bottom-2 left-2 right-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded text-xs text-gray-700 text-center shadow-sm" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                    Haz clic para mapa interactivo
                  </div>
                </div>
              </div>

              {/* Información de contacto */}
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#2B5BA6] mb-3 flex items-center gap-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                  <MapPin className="w-5 h-5" />
                  ABRAFELH Puertas Automáticas
                </h3>
                <div className="space-y-2">
                  <p className="text-gray-700 text-sm" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                    <strong className="text-[#2B5BA6]">Dirección:</strong> Carrera 8 #38-20, Montería, Córdoba
                  </p>
                  <p className="text-gray-700 text-sm" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                    <strong className="text-[#2B5BA6]">Teléfono:</strong> 300 547 1133
                  </p>
                  <p className="text-gray-700 text-sm" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                    <strong className="text-[#2B5BA6]">Horario:</strong> Lunes a Viernes 7:30 AM - 5:00 PM | Sábados 7:30 AM - 11:30 AM
                  </p>
                </div>
                <div className="flex gap-3 mt-3">
                  <a 
                    href="https://www.google.com/maps/place/Carrera+8+%2338-20,+Montería,+Córdoba,+Colombia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm text-white bg-[#2B5BA6] hover:bg-[#1e4278] px-4 py-2 rounded transition-colors"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  >
                    Ver en Google Maps
                  </a>
                  <button
                    onClick={() => setIsLocationOpen(false)}
                    className="inline-block text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded transition-colors"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

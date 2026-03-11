import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <nav className="bg-[#2B5BA6] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <a href="#" className="text-sm hover:text-gray-200">
              Rastrear
            </a>
            <button className="flex items-center gap-1 text-sm hover:text-gray-200">
              Envío
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-1 text-sm hover:text-gray-200">
              Servicios de Logística para Empresas
              <ChevronDown className="w-4 h-4" />
            </button>
            <a href="#" className="text-sm hover:text-gray-200">
              Servicio al cliente
            </a>
          </div>

          <div className="relative">
            <button 
              className="flex items-center gap-1 text-sm hover:text-gray-200"
              onClick={() => setIsLoginOpen(!isLoginOpen)}
            >
              Ingrese al portal de clientes
              <ChevronDown className={`w-4 h-4 transition-transform ${isLoginOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Login */}
            {isLoginOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl z-50 p-6">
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

      {/* Overlay para cerrar el dropdown */}
      {isLoginOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsLoginOpen(false)}
        />
      )}
    </nav>
  );
}
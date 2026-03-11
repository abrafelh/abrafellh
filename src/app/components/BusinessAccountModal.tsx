import { X, Mail, Phone, Building2, MessageCircle, User } from 'lucide-react';
import { useState } from 'react';

interface BusinessAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BusinessAccountModal({ isOpen, onClose }: BusinessAccountModalProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    telefono: '',
    email: '',
    metodoContacto: 'whatsapp',
    tipoProyectos: '',
    mensaje: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    console.log('Solicitud de cuenta de empresa enviada:', formData);
    // Por ahora solo mostramos un alert
    alert('¡Gracias! Nos pondremos en contacto con usted pronto para configurar su cuenta de empresa.');
    onClose();
    // Resetear formulario
    setFormData({
      nombre: '',
      empresa: '',
      telefono: '',
      email: '',
      metodoContacto: 'whatsapp',
      tipoProyectos: '',
      mensaje: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-[100] animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 overflow-y-auto">
        <div 
          className="bg-white rounded-lg shadow-2xl w-full max-w-2xl my-8 animate-in zoom-in-95 fade-in duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-[#2B5BA6] text-white px-6 py-5 rounded-t-lg flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                Solicitar Cuenta de Empresa
              </h2>
              <p className="text-white/90 text-sm" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
                Acceda a descuentos especiales y condiciones preferenciales
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Fila 1: Nombre y Empresa */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label 
                  htmlFor="nombre" 
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <User className="w-4 h-4 inline mr-1 text-[#2B5BA6]" />
                  Nombre completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej: Juan Pérez"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                />
              </div>

              <div>
                <label 
                  htmlFor="empresa" 
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <Building2 className="w-4 h-4 inline mr-1 text-[#2B5BA6]" />
                  Empresa *
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  required
                  value={formData.empresa}
                  onChange={handleChange}
                  placeholder="Ej: Industrias ABC"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                />
              </div>
            </div>

            {/* Fila 2: Email y Teléfono */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <Mail className="w-4 h-4 inline mr-1 text-[#2B5BA6]" />
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="correo@empresa.com"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                />
              </div>

              <div>
                <label 
                  htmlFor="telefono" 
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <Phone className="w-4 h-4 inline mr-1 text-[#2B5BA6]" />
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  required
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="Ej: +57 300 123 4567"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                />
              </div>
            </div>

            {/* Fila 3: Método de Contacto y Tipo de Proyectos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label 
                  htmlFor="metodoContacto" 
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <MessageCircle className="w-4 h-4 inline mr-1 text-[#2B5BA6]" />
                  Método de Contacto Preferido *
                </label>
                <select
                  id="metodoContacto"
                  name="metodoContacto"
                  required
                  value={formData.metodoContacto}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <option value="whatsapp">WhatsApp</option>
                  <option value="email">Email</option>
                  <option value="telefono">Teléfono</option>
                </select>
              </div>

              <div>
                <label 
                  htmlFor="tipoProyectos" 
                  className="block text-sm font-semibold text-gray-700 mb-2"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <Building2 className="w-4 h-4 inline mr-1 text-[#2B5BA6]" />
                  Tipo de Proyectos *
                </label>
                <select
                  id="tipoProyectos"
                  name="tipoProyectos"
                  required
                  value={formData.tipoProyectos}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900"
                  style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <option value="">Seleccione una opción</option>
                  <option value="constructor">Constructor / Desarrollador</option>
                  <option value="industrial">Industrial / Manufactura</option>
                  <option value="comercial">Comercial / Retail</option>
                  <option value="distribuidor">Distribuidor / Revendedor</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
            </div>

            {/* Mensaje */}
            <div>
              <label 
                htmlFor="mensaje" 
                className="block text-sm font-semibold text-gray-700 mb-2"
                style={{ fontFamily: 'Nunito Sans, sans-serif' }}
              >
                Cuéntenos sobre su empresa y proyectos
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Ej: Realizamos proyectos de construcción industrial y necesitamos proveedores confiables para puertas de alto tráfico..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00A3E0] focus:border-transparent text-gray-900 resize-none"
                style={{ fontFamily: 'Nunito Sans, sans-serif' }}
              />
            </div>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-[#2B5BA6] hover:bg-[#1e4278] text-white font-bold py-3 px-6 rounded-md transition-colors shadow-md"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
              >
                Enviar Solicitud
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-white border-2 border-gray-300 hover:border-[#2B5BA6] text-gray-700 hover:text-[#2B5BA6] font-bold py-3 px-6 rounded-md transition-colors"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
              >
                Cancelar
              </button>
            </div>

            {/* Nota de privacidad */}
            <p className="text-xs text-gray-500 text-center mt-4" style={{ fontFamily: 'Nunito Sans, sans-serif' }}>
              Al enviar este formulario, acepta que ABRAFELH utilice sus datos para contactarlo sobre su solicitud de cuenta de empresa.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

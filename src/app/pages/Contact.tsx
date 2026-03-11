import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
    setSubmitted(true);
    
    // Reset después de 3 segundos
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ml-[6.75%]">
        
          {/* Header */}
          <div className="mb-12">
            <h1 
              className="text-4xl md:text-5xl text-[#2B5BA6] tracking-tight mb-4" 
              style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
            >
              Contáctenos
            </h1>
            <p 
              className="text-lg text-gray-900 max-w-2xl"
              style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
            >
              Estamos aquí para ayudarle. Envíenos sus preguntas y nos pondremos en contacto con usted lo antes posible.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-12 items-start max-w-6xl">
            
            {/* Información de Contacto */}
            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 
                  className="text-2xl text-[#2B5BA6] mb-6 tracking-tight" 
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                >
                  Información de Contacto
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#2B5BA6] mt-1 flex-shrink-0" />
                    <div>
                      <h3 
                        className="text-gray-900 mb-1 tracking-tight"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      >
                        Dirección
                      </h3>
                      <p 
                        className="text-gray-900"
                        style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
                      >
                        Carrera 8 No. 38-20<br />
                        Montería - Cordoba
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#2B5BA6] mt-1 flex-shrink-0" />
                    <div>
                      <h3 
                        className="text-gray-900 mb-1 tracking-tight"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      >
                        Teléfono
                      </h3>
                      <p 
                        className="text-gray-900"
                        style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
                      >
                        300 547 1133
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#2B5BA6] mt-1 flex-shrink-0" />
                    <div>
                      <h3 
                        className="text-gray-900 mb-1 tracking-tight"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      >
                        Email
                      </h3>
                      <p 
                        className="text-gray-900"
                        style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
                      >
                        ventas@abrafelh.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Horario */}
              <div className="border-t border-gray-200 pt-6">
                <h3 
                  className="text-lg text-[#2B5BA6] mb-4 tracking-tight" 
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                >
                  Horario de Atención
                </h3>
                <div 
                  className="space-y-2 text-gray-900"
                  style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
                >
                  <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
                  <p>Sábados: 8:00 AM - 1:00 PM</p>
                  <p>Domingos: Cerrado</p>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div className="md:col-span-3 border-l border-gray-200 pl-12">
              <h2 
                className="text-2xl text-[#2B5BA6] mb-8 tracking-tight" 
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
              >
                Envíenos un Mensaje
              </h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded p-8 text-center">
                  <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <h3 
                    className="text-xl text-green-700 mb-2 tracking-tight"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  >
                    ¡Mensaje Enviado!
                  </h3>
                  <p 
                    className="text-green-600"
                    style={{ fontFamily: 'Nunito Sans, sans-serif', lineHeight: '1.6' }}
                  >
                    Gracias por contactarnos. Nos pondremos en contacto con usted pronto.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label 
                      htmlFor="name" 
                      className="block text-gray-900 mb-2 tracking-tight"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    >
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:border-[#2B5BA6] focus:outline-none focus:ring-1 focus:ring-[#2B5BA6] transition-colors"
                      style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      placeholder="Ingrese su nombre"
                    />
                  </div>

                  <div>
                    <label 
                      htmlFor="email" 
                      className="block text-gray-900 mb-2 tracking-tight"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    >
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:border-[#2B5BA6] focus:outline-none focus:ring-1 focus:ring-[#2B5BA6] transition-colors"
                      style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      placeholder="su.email@ejemplo.com"
                    />
                  </div>

                  <div>
                    <label 
                      htmlFor="phone" 
                      className="block text-gray-900 mb-2 tracking-tight"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    >
                      Teléfono (Opcional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:border-[#2B5BA6] focus:outline-none focus:ring-1 focus:ring-[#2B5BA6] transition-colors"
                      style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      placeholder="300 123 4567"
                    />
                  </div>

                  <div>
                    <label 
                      htmlFor="message" 
                      className="block text-gray-900 mb-2 tracking-tight"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    >
                      Mensaje *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:border-[#2B5BA6] focus:outline-none focus:ring-1 focus:ring-[#2B5BA6] transition-colors resize-none"
                      style={{ fontFamily: 'Nunito Sans, sans-serif' }}
                      placeholder="Cuéntenos qué tipo de puerta necesita o qué servicio requiere..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#2B5BA6] text-white px-8 py-3 rounded hover:bg-[#1e4175] transition-colors flex items-center gap-2"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  >
                    <Send className="w-5 h-5" />
                    Enviar Mensaje
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
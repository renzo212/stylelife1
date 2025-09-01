import React from 'react';
import { Scissors, Palette, Sparkles, Eye, Hand, Footprints } from 'lucide-react';

const Services = () => {
  const services = [
    {
      category: 'Cabello',
      icon: <Scissors className="h-8 w-8" />,
      items: ['Corte de cabello', 'Tinte de cabello', 'Botox', 'Cirugía capilar', 'Alisados', 'Laceados', 'Peinados', 'Planchado/ondas', 'Trenzas'],
      color: 'from-amber-500 to-orange-500'
    },
    {
      category: 'Cejas y Pestañas',
      icon: <Eye className="h-8 w-8" />,
      items: ['Laminado de cejas', 'Depilación de cejas', 'Lifting de pestañas'],
      color: 'from-orange-500 to-red-400'
    },
    {
      category: 'Manos',
      icon: <Hand className="h-8 w-8" />,
      items: ['Pintado de uñas', 'Manicure spa', 'Manicure gel'],
      color: 'from-yellow-500 to-amber-500'
    },
    {
      category: 'Pies',
      icon: <Footprints className="h-8 w-8" />,
      items: ['Pedicure Express', 'Pedicure en gel'],
      color: 'from-amber-600 to-yellow-600'
    }
  ];

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            Ofrecemos una amplia gama de servicios de belleza para que luzcas espectacular en cada ocasión
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-amber-100">
                <div className={`bg-gradient-to-r ${service.color} p-6 rounded-t-2xl text-white`}>
                  <div className="flex items-center justify-center mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-center">{service.category}</h3>
                </div>
                
                <div className="p-6">
                  <ul className="space-y-3">
                    {service.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center text-amber-700">
                        <Sparkles className="h-4 w-4 text-amber-500 mr-3 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-6 pt-0">
                  <button className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300">
                    Reservar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-12 border border-amber-200">
            <h3 className="text-3xl font-bold text-amber-900 mb-4">
              ¿No encuentras lo que buscas?
            </h3>
            <p className="text-amber-700 mb-6 text-lg">
              Contáctanos y te ayudaremos a encontrar el servicio perfecto para ti
            </p>
            <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105">
              Consulta Personalizada
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
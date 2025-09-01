import React from 'react';
import { Award, Heart, Users, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="h-8 w-8" />, number: '500+', label: 'Clientes Felices' },
    { icon: <Award className="h-8 w-8" />, number: '5+', label: 'Años de Experiencia' },
    { icon: <Heart className="h-8 w-8" />, number: '100%', label: 'Satisfacción' },
    { icon: <Clock className="h-8 w-8" />, number: '24/7', label: 'Atención al Cliente' }
  ];

  return (
    <section id="sobre-nosotros" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Heart className="h-4 w-4 mr-2" />
              Sobre Stylelife
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-amber-900 mb-6">
              Transformando vidas a través de la belleza
            </h2>
            
            <p className="text-lg text-amber-700 mb-6 leading-relaxed">
              En Stylelife, creemos que la belleza es una expresión personal única. Nuestro equipo de profesionales 
              altamente capacitados se dedica a realzar tu belleza natural y ayudarte a sentirte seguro y radiante.
            </p>
            
            <p className="text-lg text-amber-700 mb-8 leading-relaxed">
              Utilizamos técnicas modernas y productos de la más alta calidad para garantizar resultados excepcionales 
              en cada servicio. Tu satisfacción es nuestra prioridad número uno.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white p-4 rounded-xl shadow-lg mb-3 inline-block">
                    <div className="text-amber-600">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-amber-900">{stat.number}</div>
                  <div className="text-sm text-amber-700">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Content */}
          <div className="relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-3xl transform -rotate-6 opacity-20"></div>
              <div className="relative bg-white p-6 rounded-3xl shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/3992856/pexels-photo-3992856.jpeg" 
                  alt="Salón de belleza Stylelife" 
                  className="w-full h-80 object-cover rounded-2xl"
                />
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <img 
                    src="https://images.pexels.com/photos/3992858/pexels-photo-3992858.jpeg" 
                    alt="Manicure profesional" 
                    className="h-24 w-full object-cover rounded-xl"
                  />
                  <img 
                    src="https://images.pexels.com/photos/3993324/pexels-photo-3993324.jpeg" 
                    alt="Cuidado de cabello" 
                    className="h-24 w-full object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-3 rounded-full">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-amber-900">Certificada</p>
                  <p className="text-sm text-amber-700">Profesional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
import React from 'react';
import { Sparkles, Calendar, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between py-20">
          {/* Text Content */}
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              Transformamos tu belleza
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-amber-900 mb-6 leading-tight">
              Descubre tu
              <span className="block text-gradient bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                nuevo estilo
              </span>
            </h1>
            
            <p className="text-xl text-amber-700 mb-8 leading-relaxed">
              En Stylelife, nos especializamos en realzar tu belleza natural con servicios de alta calidad. 
              Desde cortes de cabello hasta cuidado de uñas, estamos aquí para hacer que te veas y sientas increíble.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                <Calendar className="inline-block h-5 w-5 mr-2" />
                Reservar Cita
              </button>
              <button className="border-2 border-amber-600 text-amber-700 px-8 py-4 rounded-full font-semibold hover:bg-amber-600 hover:text-white transition-all duration-300">
                <Phone className="inline-block h-5 w-5 mr-2" />
                Contactar
              </button>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div className="lg:w-1/2 relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg" 
                  alt="Estilista profesional trabajando" 
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Sparkles className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-amber-900">500+ Clientes</p>
                      <p className="text-xs text-amber-700">Satisfechos</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
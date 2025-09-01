import React from 'react';
import { Scissors, Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-2 rounded-lg">
                <Scissors className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Stylelife</span>
            </div>
            <p className="text-amber-100 mb-6 max-w-md">
              Transformamos tu belleza con servicios profesionales de alta calidad. 
              Tu satisfacción es nuestra prioridad número uno.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Servicios Populares</h3>
            <ul className="space-y-2 text-amber-100">
              <li><a href="#servicios" className="hover:text-white transition-colors">Corte de cabello</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Tinte de cabello</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Manicure gel</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Laminado de cejas</a></li>
              <li><a href="#servicios" className="hover:text-white transition-colors">Pedicure spa</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <div className="space-y-3 text-amber-100">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">Av. Principal 123, Centro</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">+1 234 567 8900</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">info@stylelife.com</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-8 border-amber-800" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-amber-100 text-sm">
            © 2025 Stylelife. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-amber-100 hover:text-white text-sm transition-colors">
              Términos y Condiciones
            </a>
            <a href="#" className="text-amber-100 hover:text-white text-sm transition-colors">
              Política de Privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
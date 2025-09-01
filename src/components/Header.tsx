import React, { useState } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-amber-50/80 backdrop-blur-md fixed w-full top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-2 rounded-lg">
              <Scissors className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-amber-800">Stylelife</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-amber-700 hover:text-amber-900 font-medium transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="text-amber-700 hover:text-amber-900 font-medium transition-colors">
              Servicios
            </a>
            <a href="#sobre-nosotros" className="text-amber-700 hover:text-amber-900 font-medium transition-colors">
              Sobre Nosotros
            </a>
            <a href="#contacto" className="text-amber-700 hover:text-amber-900 font-medium transition-colors">
              Contacto
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-amber-700 hover:text-amber-900 hover:bg-amber-100 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-amber-200">
            <nav className="flex flex-col space-y-4">
              <a
                href="#inicio"
                onClick={toggleMenu}
                className="text-amber-700 hover:text-amber-900 font-medium transition-colors"
              >
                Inicio
              </a>
              <a
                href="#servicios"
                onClick={toggleMenu}
                className="text-amber-700 hover:text-amber-900 font-medium transition-colors"
              >
                Servicios
              </a>
              <a
                href="#sobre-nosotros"
                onClick={toggleMenu}
                className="text-amber-700 hover:text-amber-900 font-medium transition-colors"
              >
                Sobre Nosotros
              </a>
              <a
                href="#contacto"
                onClick={toggleMenu}
                className="text-amber-700 hover:text-amber-900 font-medium transition-colors"
              >
                Contacto
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
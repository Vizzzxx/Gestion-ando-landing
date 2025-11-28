import React, { useState, useEffect } from 'react';
import { Menu, X, Store } from 'lucide-react';

export const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 20;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-[#937458]/90 backdrop-blur-md shadow-lg py-3'
                    : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div className={`flex items-center gap-2 group cursor-pointer ${scrolled ? 'text-white' : 'text-[#937458]'}`}>
                    <div className={`p-2 rounded-lg transition-colors ${scrolled ? 'bg-white/10 group-hover:bg-white/20' : 'bg-[#937458]/10 group-hover:bg-[#937458]/20'}`}>
                        <Store className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">
                        Gestion-ando
                    </span>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex space-x-8">
                    {['Inicio', 'Sobre nosotros', 'Contáctanos'].map((item) => (
                        <a
                            key={item}
                            href={`#${item === 'Inicio' ? 'home' : item === 'Sobre nosotros' ? 'about' : 'contact'}`}
                            className={`font-medium transition-colors relative group ${scrolled ? 'text-white/90 hover:text-white' : 'text-gray-700 hover:text-[#937458]'}`}
                        >
                            {item}
                            <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${scrolled ? 'bg-white' : 'bg-[#937458]'}`}></span>
                        </a>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-white hover:bg-white/10' : 'text-[#937458] hover:bg-[#937458]/10'}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute w-full bg-[#937458] border-t border-[#D5BFA8]/20 shadow-xl transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="flex flex-col p-4 space-y-2">
                    {['Inicio', 'Sobre nosotros', 'Contáctanos'].map((item) => (
                        <a
                            key={item}
                            href={`#${item === 'Inicio' ? 'home' : item === 'Sobre nosotros' ? 'about' : 'contact'}`}
                            className="text-white hover:bg-white/10 px-4 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                            onClick={() => setIsOpen(false)}
                        >
                            <span className="w-1.5 h-1.5 bg-[#D5BFA8] rounded-full"></span>
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
};

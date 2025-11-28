import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { BarChart3, Package, Users, Database } from 'lucide-react';

const benefits = [
    {
        icon: <Package className="w-8 h-8" />,
        title: "Control de Inventario",
        description: "Controla el stock de tu tienda y mantén un registro exacto de tus productos."
    },
    {
        icon: <BarChart3 className="w-8 h-8" />,
        title: "Reportes de Ventas",
        description: "Genera reportes detallados de los productos adquiridos y visualiza el rendimiento."
    },
    {
        icon: <Users className="w-8 h-8" />,
        title: "Gestión de Clientes",
        description: "Registra y gestiona la información de tus clientes para una mejor atención."
    },
    {
        icon: <Database className="w-8 h-8" />,
        title: "Base de Datos SQL",
        description: "Trabaja sobre una base de datos en SQL Server para mayor seguridad y organización."
    }
];

export const Benefits = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <ScrollReveal className="text-center mb-20">
                    <span className="text-[#937458] font-semibold tracking-wider uppercase text-sm">Características Principales</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">¿Por qué elegir Gestion-ando?</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Herramientas potentes diseñadas para simplificar la gestión diaria de tu punto de venta.
                    </p>
                </ScrollReveal>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((item, index) => (
                        <ScrollReveal key={index} className="group bg-[#FFFBF8] rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(147,116,88,0.15)] border border-transparent hover:border-[#D5BFA8]/30 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D5BFA8]/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500"></div>

                            <div className="mb-6 bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm text-[#937458] group-hover:bg-[#937458] group-hover:text-white transition-colors duration-300 relative z-10">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed relative z-10">{item.description}</p>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

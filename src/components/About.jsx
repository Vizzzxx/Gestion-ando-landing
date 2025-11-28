import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { CheckCircle, XCircle, Info, Check } from 'lucide-react';

export const About = () => {
    return (
        <section id="about" className="py-24 bg-[#FFFBF8]/30 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-64 w-96 h-96 bg-[#D5BFA8]/20 rounded-full blur-[80px]"></div>
                <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-[#937458]/10 rounded-full blur-[80px]"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <ScrollReveal className="mb-16 text-center">
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">Sobre Nosotros</h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
                        Gestion-ando es un sistema de punto de venta enfocado en pequeños negocios. Es una <span className="font-semibold text-[#937458]">solución profesional integral</span>, diseñada para ofrecer mayor organización y reducción de tiempos en la gestión diaria.
                    </p>
                </ScrollReveal>

                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    <ScrollReveal className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-1 bg-[#937458] mb-6 rounded-full"></div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Misión</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Suministrar una solución tecnológica que permita al dueño de negocio tener agilidad para registrar y llevar el control de clientes, ventas e inventario.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal className="bg-[#937458] text-white p-8 rounded-3xl shadow-lg transform md:-translate-y-4">
                        <div className="w-12 h-1 bg-[#D5BFA8] mb-6 rounded-full"></div>
                        <h3 className="text-2xl font-bold mb-4">Visión</h3>
                        <p className="text-white/90 leading-relaxed">
                            Ser la herramienta de referencia para la gestión de puntos de venta en negocios locales, facilitando su crecimiento y organización.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="w-12 h-1 bg-[#937458] mb-6 rounded-full"></div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Valores</h3>
                        <ul className="space-y-3 text-gray-600">
                            {['Eficiencia', 'Transparencia', 'Innovación', 'Compromiso'].map((val, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-[#FFFBF8] flex items-center justify-center text-[#937458]">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    {val}
                                </li>
                            ))}
                        </ul>
                    </ScrollReveal>
                </div>

                {/* System Context & Limitations - Redesigned */}
                <ScrollReveal className="mt-20 border-t border-[#D5BFA8]/30 pt-12">
                    <div className="flex flex-col gap-12">
                        <div className="max-w-3xl mx-auto text-center">
                            <h4 className="text-2xl font-bold text-gray-900 mb-4">Propósito del Proyecto</h4>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Nuestro propósito es suministrar una solución tecnológica que brinde al dueño de negocio la <span className="font-semibold text-[#937458]">agilidad necesaria</span> para registrar y llevar el control de sus clientes, ventas e inventario. Queremos ser el motor que impulse la eficiencia y el crecimiento de tu comercio.
                            </p>
                        </div>

                        <div className="col-span-2">
                            <h5 className="font-bold text-gray-900 mb-8 flex items-center justify-center gap-3 text-2xl">
                                <span className="w-3 h-3 rounded-full bg-[#937458]"></span>
                                Alcance del Sistema
                                <span className="w-3 h-3 rounded-full bg-[#937458]"></span>
                            </h5>

                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Included Features */}
                                <div className="bg-white p-8 rounded-3xl shadow-xl border border-[#D5BFA8]/20 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#D5BFA8]/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-500"></div>
                                    <h6 className="font-bold text-[#937458] mb-6 text-lg flex items-center gap-2">
                                        <div className="bg-[#937458]/10 p-2 rounded-lg">
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        Funcionalidades Incluidas
                                    </h6>
                                    <ul className="space-y-4">
                                        {[
                                            "Interfaz intuitiva para gestión de clientes y productos.",
                                            "Control de créditos, pagos y compras de clientes.",
                                            "Base de datos integrada para información segura.",
                                            "Reportes personalizados de inventario y finanzas.",
                                            "Alertas de pagos pendientes y stock bajo.",
                                            "Gestión de cotizaciones (crear, eliminar, enviar)."
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#937458] mt-2 flex-shrink-0"></span>
                                                <span className="font-medium">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Excluded Features */}
                                <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200 relative overflow-hidden">
                                    <h6 className="font-bold text-gray-500 mb-6 text-lg flex items-center gap-2">
                                        <div className="bg-gray-200 p-2 rounded-lg">
                                            <XCircle className="w-5 h-5" />
                                        </div>
                                        Fuera del Alcance
                                    </h6>
                                    <ul className="space-y-4">
                                        {[
                                            "Integración con sistemas ERP externos.",
                                            "Análisis predictivo avanzado.",
                                            "Soporte multi-idioma (Solo Español).",
                                            "Funciones de comercio electrónico (E-commerce)."
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-500">
                                                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 flex-shrink-0"></span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-8 p-4 bg-orange-50 rounded-xl border border-orange-100 text-orange-800 text-sm flex gap-3">
                                        <Info className="w-5 h-5 flex-shrink-0" />
                                        <p>El sistema se enfoca en la excelencia operativa local, priorizando la estabilidad sobre la expansión compleja.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section >
    );
};

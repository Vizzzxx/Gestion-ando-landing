import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center pt-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#FFFBF8] via-[#FFFBF8] to-[#D5BFA8]/30 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#937458_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <ScrollReveal className="space-y-8">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-[#D5BFA8]/20 text-[#937458] font-semibold text-sm mb-2 border border-[#D5BFA8]/30">
                        v1.0 Disponible Ahora
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight tracking-tight">
                        Gestiona tu negocio con <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#937458] to-[#7a5e45]">
                            Gestion-ando
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                        La solución integral para el control de ventas e inventario. Diseñada para potenciar el crecimiento de tu empresa con elegancia y eficiencia.
                    </p>

                </ScrollReveal>

                <ScrollReveal className="relative perspective-1000">
                    <div className="relative z-10 bg-white p-2 rounded-3xl shadow-2xl transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-all duration-700 ease-out border border-gray-100">
                        <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
                            {/* Mockup Header */}
                            <div className="h-8 bg-white border-b border-gray-200 flex items-center px-4 gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            {/* Mockup Content */}
                            <div className="p-6 aspect-[4/3] flex flex-col gap-4">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="h-8 w-32 bg-secondary/20 rounded-lg animate-pulse"></div>
                                    <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="h-24 bg-white rounded-xl shadow-sm border border-gray-100 p-3">
                                        <div className="h-2 w-12 bg-gray-200 rounded mb-2"></div>
                                        <div className="h-6 w-16 bg-accent/20 rounded"></div>
                                    </div>
                                    <div className="h-24 bg-white rounded-xl shadow-sm border border-gray-100 p-3">
                                        <div className="h-2 w-12 bg-gray-200 rounded mb-2"></div>
                                        <div className="h-6 w-16 bg-secondary/40 rounded"></div>
                                    </div>
                                    <div className="h-24 bg-white rounded-xl shadow-sm border border-gray-100 p-3">
                                        <div className="h-2 w-12 bg-gray-200 rounded mb-2"></div>
                                        <div className="h-6 w-16 bg-green-100 rounded"></div>
                                    </div>
                                </div>
                                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-3">
                                    <div className="h-2 w-full bg-gray-100 rounded"></div>
                                    <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                                    <div className="h-2 w-4/6 bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Decorative blobs */}
                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary/20 rounded-full blur-[100px]"></div>
                    <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
                </ScrollReveal>
            </div>
        </section>
    );
};

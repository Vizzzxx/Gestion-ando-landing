import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Download, Package, FileText, Database, Monitor, HardDrive, Cpu } from 'lucide-react';

export const DownloadSection = () => {
    return (
        <section id="download" className="py-24 bg-[#937458] relative overflow-hidden text-white">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[60px] border-white rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[40px] border-white rounded-full"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <ScrollReveal direction="left">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Comienza a Gestionar tu Negocio Hoy
                        </h2>
                        <p className="text-xl text-white/90 mb-8 leading-relaxed">
                            Descarga la versión completa de Gestion-ando. Incluye todo lo necesario para instalar y configurar tu punto de venta en minutos.
                        </p>

                        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 mb-8">
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <Package className="w-5 h-5" />
                                ¿Qué incluye la descarga?
                            </h3>
                            <ul className="grid sm:grid-cols-2 gap-4">
                                {[
                                    { icon: <Monitor className="w-4 h-4" />, text: "Instalador del Sistema" },
                                    { icon: <Database className="w-4 h-4" />, text: "Script de Base de Datos" },
                                    { icon: <FileText className="w-4 h-4" />, text: "Manual de Usuario PDF" },
                                    { icon: <Package className="w-4 h-4" />, text: "Recursos y Assets" }
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                                        <div className="bg-white/20 p-1.5 rounded-lg">
                                            {item.icon}
                                        </div>
                                        {item.text}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className="w-full sm:w-auto bg-[#FFFBF8] hover:bg-white text-[#937458] px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 group">
                            <Download className="w-6 h-6 group-hover:animate-bounce" />
                            Descargar Versión 1.0
                        </button>
                        <p className="mt-4 text-sm text-white/60 text-center sm:text-left">
                            * Licencia de uso comercial incluida con tu descarga.
                        </p>
                    </ScrollReveal>

                    <div className="bg-white text-gray-900 p-8 rounded-3xl shadow-2xl">
                        <h3 className="text-2xl font-bold mb-6 text-[#937458]">Requisitos del Sistema</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-[#FFFBF8] p-3 rounded-xl text-[#937458]">
                                    <Monitor className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Sistema Operativo</h4>
                                    <p className="text-gray-600">Windows 10 o superior (64-bits)</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-[#FFFBF8] p-3 rounded-xl text-[#937458]">
                                    <Cpu className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Procesador</h4>
                                    <p className="text-gray-600">Intel Core i3 / AMD Ryzen 3 o superior</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-[#FFFBF8] p-3 rounded-xl text-[#937458]">
                                    <HardDrive className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Memoria y Almacenamiento</h4>
                                    <p className="text-gray-600">4GB RAM y 500MB de espacio libre</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                Última actualización: Noviembre 2025
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

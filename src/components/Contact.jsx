import React from 'react';
import { ScrollReveal } from './ScrollReveal';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <ScrollReveal className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Contáctanos</h2>
                    <p className="text-xl text-gray-600">
                        ¿Tienes dudas o quieres saber más? Estamos aquí para ayudarte.
                    </p>
                </ScrollReveal>

                <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto items-start">
                    {/* Contact Info */}
                    <ScrollReveal className="space-y-8 bg-[#FFFBF8]/30 p-10 rounded-3xl">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Información de Contacto</h3>
                        <div className="flex items-start gap-5 group">
                            <div className="bg-white p-4 rounded-2xl shadow-sm text-[#937458] group-hover:scale-110 transition-transform duration-300">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-gray-900">Correo Electrónico</h4>
                                <p className="text-gray-600">contacto@gestion-ando.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-5 group">
                            <div className="bg-white p-4 rounded-2xl shadow-sm text-[#937458] group-hover:scale-110 transition-transform duration-300">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-gray-900">Teléfono</h4>
                                <p className="text-gray-600">+52 (555) 123-4567</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-5 group">
                            <div className="bg-white p-4 rounded-2xl shadow-sm text-[#937458] group-hover:scale-110 transition-transform duration-300">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-gray-900">Ubicación</h4>
                                <p className="text-gray-600">Puerto Vallarta, Jalisco</p>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Contact Form */}
                    <ScrollReveal className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#937458] focus:ring-4 focus:ring-[#937458]/10 outline-none transition-all bg-gray-50 focus:bg-white"
                                        placeholder="Tu nombre"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Apellido</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#937458] focus:ring-4 focus:ring-[#937458]/10 outline-none transition-all bg-gray-50 focus:bg-white"
                                        placeholder="Tu apellido"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#937458] focus:ring-4 focus:ring-[#937458]/10 outline-none transition-all bg-gray-50 focus:bg-white"
                                    placeholder="tucorreo@ejemplo.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
                                <textarea
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#937458] focus:ring-4 focus:ring-[#937458]/10 outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                                    placeholder="¿En qué podemos ayudarte?"
                                ></textarea>
                            </div>
                            <button className="w-full bg-[#D5BFA8] hover:bg-[#c9b096] text-gray-900 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                                Enviar Mensaje
                            </button>
                        </form>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

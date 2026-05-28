import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle, Send, Globe } from "lucide-react";
// @ts-ignore
import intilabLogo from "../assets/images/intilab_logo_1779931542520.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      // Store locally to persist subscription
      localStorage.setItem("intilab_subscribed_email", email);
    }
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300">
      
      {/* Top Banner section */}
      <div className="bg-amber-500/10 border-b border-amber-500/15 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-lg font-display text-amber-400 font-bold mb-1">
              ¿Listo para dar el siguiente gran salto en innovación?
            </h3>
            <p className="text-sm text-slate-300">
              Usa nuestro Asesor IA para evaluar tu proyecto o visítanos en cualquiera de nuestras oficinas para estructurar un plan de trabajo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a 
              href="mailto:info@intilab.cl"
              className="px-5 py-2.5 bg-slate-800/95 hover:bg-slate-800 border border-slate-700 rounded-xl font-medium text-xs sm:text-sm text-white flex items-center gap-2 transition"
            >
              <Mail className="h-4 w-4 text-amber-500" />
              Escribir a info@intilab.cl
            </a>
            <a 
              href="tel:+56973791502"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2 transition"
            >
              <Phone className="h-4 w-4" />
              Llamar +56 9 73791502
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand & Mission column */}
          <div className="md:col-span-1.5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 bg-white rounded-full p-1.5 flex items-center justify-center shadow-lg transition-transform hover:scale-105">
                <img 
                  src={intilabLogo} 
                  alt="INTILAB Logo de Innovación" 
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain select-none"
                />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">INTILAB</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Agrupación sinérgica de emprendedores y empresas chilenas líderes dedicados al diseño, desarrollo e implementación de proyectos de tecnología, arquitectura inmersiva y sustentabilidad ambiental.
            </p>
            <div className="flex items-center space-x-4 pt-1">
              <span className="text-xs font-mono font-bold tracking-widest text-amber-500 uppercase">Valparaíso • Coquimbo</span>
            </div>
          </div>

          {/* Sede Serena */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold tracking-wider text-slate-200 uppercase">Sede La Serena</h4>
            <div className="space-y-3 text-sm text-slate-450 leading-loose">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Marcela Paz #561<br />La Serena, Coquimbo, Chile</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-slate-500" />
                <span>Zona Norte</span>
              </div>
            </div>
          </div>

          {/* Sede Valparaíso */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold tracking-wider text-slate-200 uppercase">Sede Valparaíso</h4>
            <div className="space-y-3 text-sm text-slate-450 leading-loose">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Avda. España # 1680<br />Edificio T - Univ. Federico Santa María<br />Valparaíso, Chile</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-slate-500" />
                <span>Región Costera / Valparaíso</span>
              </div>
            </div>
          </div>

          {/* Newsletter Subscription Column */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold tracking-wider text-slate-200 uppercase">Nuestras Novedades</h4>
            <p className="text-xs text-slate-400 leading-normal">
              Recibe reportajes, avisos de convocatorias y actualizaciones directas de nuestros últimos proyectos de innovación colaborativa.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center space-x-2 text-emerald-400 text-xs">
                <CheckCircle className="h-4 w-4 shrink-0" />
                <span>¡Te has suscrito con éxito!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Ingresa tu correo aquí"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-800/80 focus:bg-slate-800 border border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35 rounded-lg px-3 py-2 text-xs text-white grow outline-none transition"
                />
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 p-2.5 rounded-lg transition shrink-0"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="text-[10px] text-slate-500">
              *Tu mail estará seguro y no enviaremos spam.
            </p>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-12 pt-8 border-t border-slate-800 text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} INTILAB - Centro de Innovación. Todos los derechos reservados.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span>La Serena, Chile 🇨🇱</span>
            <span>•</span>
            <span>Valparaíso, Chile 🇨🇱</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

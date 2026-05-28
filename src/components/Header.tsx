import { motion } from "motion/react";
import { Sun, ShieldAlert, Award, Network, MessageSquareShare } from "lucide-react";
// @ts-ignore
import intilabLogo from "../assets/images/intilab_logo_1779931542520.png";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openBot: () => void;
}

export default function Header({ activeTab, setActiveTab, openBot }: HeaderProps) {
  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "nosotros", label: "Nosotros" },
    { id: "empresas", label: "Empresas" },
    { id: "proyectos", label: "Proyectos" },
    { id: "galerias", label: "Galería" },
    { id: "noticias", label: "Noticias" },
    { id: "contacto", label: "Contacto" }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900 text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3.5 cursor-pointer group" onClick={() => setActiveTab("inicio")}>
            <div className="relative h-14 w-14 bg-white rounded-full p-1.5 shadow-[0_4px_20px_rgba(245,158,11,0.15)] flex items-center justify-center transition-all duration-300 transform group-hover:scale-105 border border-slate-100">
              <img 
                src={intilabLogo} 
                alt="INTILAB Logo de Innovación" 
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain filter drop-shadow-sm select-none"
              />
              <div className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display text-2xl font-black tracking-tight text-white group-hover:text-amber-400 transition-colors">INTILAB</span>
                <span className="px-1.5 py-0.5 text-[9px] uppercase font-mono tracking-widest bg-amber-500/20 text-amber-400 rounded border border-amber-500/30 font-bold">CL</span>
              </div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Centro de Innovación</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? "text-amber-400" 
                      : "text-slate-300 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute inset-0 bg-slate-800/80 rounded-lg -z-10 border border-slate-700/65"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Prompt Assist Trigger */}
          <div className="flex items-center space-x-2">
            <button
              id="ai-trigger-header"
              onClick={openBot}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-brand-700 text-slate-950 rounded-xl font-medium text-xs sm:text-sm tracking-wide transition-all shadow-md active:scale-95 border border-amber-400/30"
            >
              <MessageSquareShare className="h-4.5 w-4.5" />
              <span className="font-semibold block">Asesor IA</span>
            </button>
          </div>

        </div>
      </div>

      {/* Tiny Sub-Ticker: Status of Innovation Hub */}
      <div className="bg-slate-950/70 border-t border-slate-800/50 text-[11px] py-1 px-4 text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center sm:space-y-0 space-y-1">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-amber-400 gap-1 font-semibold">
              <Network className="h-3 w-3" /> Red Sinergia Activa
            </span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline">Asociados clave: <strong>WCubo & Virtualizar + & EcoSerena</strong></span>
          </div>
          <div className="flex items-center space-x-3.5 font-mono text-slate-500">
            <span>Sedes: La Serena • Valparaíso (Edificio T USM)</span>
          </div>
        </div>
      </div>
    </header>
  );
}

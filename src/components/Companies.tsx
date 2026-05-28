import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PARTNERS_DATA } from "../data";
import { PartnerCompany } from "../types";
import { Check, Mail, User2, MessageSquareCode, Award, ArrowUpRight, Zap } from "lucide-react";

interface CompaniesProps {
  onContactCompany: (companyId: string) => void;
}

export default function Companies({ onContactCompany }: CompaniesProps) {
  const [selectedId, setSelectedId] = useState<string>("wcubo");

  const activeCompany = PARTNERS_DATA.find((p) => p.id === selectedId) || PARTNERS_DATA[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Intro */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs uppercase tracking-widest text-emerald-600 font-mono font-bold bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20">
          Empresas Asociadas
        </span>
        <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 mt-4 mb-4">
          La Fortaleza de la Alianza Multidisciplinaria
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          En INTILAB actuamos uniendo esfuerzos. Conoce a nuestras tres firmas pilares de tecnología, modelado virtual y sustentabilidad aplicada.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Buttons Selector */}
        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider px-2">
            Selecciona un Miembro
          </p>
          <div className="flex flex-col gap-2">
            {PARTNERS_DATA.map((company) => {
              const isSelected = company.id === selectedId;
              return (
                <button
                  key={company.id}
                  id={`comp-btn-${company.id}`}
                  onClick={() => setSelectedId(company.id)}
                  className={`relative w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between ${
                    isSelected
                      ? "bg-slate-900 border-amber-500 shadow-lg text-white"
                      : "bg-white border-slate-100 hover:border-slate-200 text-slate-800"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3.5 rounded-xl font-display font-extrabold text-sm sm:text-lg tracking-tight ${
                      isSelected 
                        ? "bg-amber-500 text-slate-950" 
                        : "bg-slate-100 text-slate-800"
                    }`}>
                      {company.logo}
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-sm sm:text-md">
                        {company.name}
                      </h3>
                      <p className={`text-[11px] ${isSelected ? "text-amber-400/85" : "text-slate-500"}`}>
                        Dirigido por {company.leadPerson}
                      </p>
                    </div>
                  </div>
                  <ChevronArrow className={`h-4 w-4 transition-transform ${isSelected ? "text-amber-500 translate-x-1" : "text-slate-400"}`} />
                </button>
              );
            })}
          </div>

          <div className="p-5 bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 rounded-2xl shadow-md border border-amber-400/20 mt-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider mb-1">Impacto de Red</h4>
            <p className="text-sm font-semibold mb-3">¿Cómo se vinculan?</p>
            <p className="text-xs text-slate-900/85 leading-normal mb-1">
              • **WCubo** programa e implementa el núcleo del sistema.
            </p>
            <p className="text-xs text-slate-900/85 leading-normal mb-1">
              • **Virtualizar +** envuelve el sistema en interfaces 3D interactivas.
            </p>
            <p className="text-xs text-slate-900/85 leading-normal">
              • **EcoSerena** garantiza la sustentabilidad ambiental.
            </p>
          </div>
        </div>

        {/* Right Side: Detailed Company Panel with Slide transition */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden min-h-[500px]">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCompany.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              
              {/* Header Title inside panel */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-slate-900 text-amber-500 font-display font-black text-xl rounded-2xl shadow-inner">
                    {activeCompany.logo}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {activeCompany.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Líder alianzas INTILAB • {activeCompany.projectsCount} Proyectos Exitosos
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onContactCompany(activeCompany.id)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-amber-400 hover:text-slate-900 text-slate-700 rounded-xl transition flex items-center justify-center gap-1.5 active:scale-95 border border-slate-200/50 self-start sm:self-center"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Solicitar Cotización
                </button>
              </div>

              {/* Company Description */}
              <div className="space-y-4">
                <h3 className="font-display text-md font-bold text-slate-800 flex items-center gap-2">
                  <Zap className="h-4.5 w-4.5 text-amber-500 shrink-0" /> Quiénes Son
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeCompany.longDesc}
                </p>
              </div>

              {/* Specialties / Services List */}
              <div className="space-y-3">
                <h3 className="font-display text-md font-bold text-slate-800"> Specialties & Servicios Clave</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeCompany.specialties.map((spec, i) => (
                    <div key={i} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="p-1 bg-amber-500/10 text-amber-600 rounded-lg shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs text-slate-705 font-medium leading-tight">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quote Block */}
              <div className="p-5 bg-amber-500/5 border border-amber-500/10 rounded-2xl italic text-slate-700 text-xs sm:text-sm relative">
                <span className="text-5xl font-serif text-amber-400 absolute top-2 right-4 leading-none select-none opacity-20">”</span>
                <p className="relative pr-6">"{activeCompany.featuredQuote}"</p>
                <div className="mt-3.5 flex items-center gap-2 non-italic font-mono text-[11px] text-slate-500">
                  <User2 className="h-3 w-3 text-amber-500" />
                  <strong>{activeCompany.leadPerson}</strong> — {activeCompany.role}
                </div>
              </div>

              {/* Direct email links */}
              <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 font-mono">
                <span>Canal Oficial de Consulta:</span>
                <a href={`mailto:${activeCompany.contactEmail}`} className="text-amber-600 hover:underline font-bold">
                  {activeCompany.contactEmail}
                </a>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}

// Simple internal icon helper
function ChevronArrow({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}

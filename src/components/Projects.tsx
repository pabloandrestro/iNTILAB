import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS_DATA, PARTNERS_DATA } from "../data";
import { Project } from "../types";
import { X, Target, Cpu, Info, Sparkles, Handshake } from "lucide-react";

export default function Projects() {
  const [filter, setFilter] = useState<string>("Todos");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["Todos", "Software", "VR & Arquitectura", "Sustentabilidad", "Social & Educativo"];

  const filteredProjects = filter === "Todos"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === filter);

  const getPartnerName = (partnerId: string) => {
    return PARTNERS_DATA.find((partner) => partner.id === partnerId)?.name || "Alianza INTILAB";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-amber-600 font-mono font-bold bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Portafolio
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 mt-4">
            Proyectos de Alto Impacto Regional
          </h1>
          <p className="text-sm text-slate-550 mt-1 max-w-xl">
            Soluciones reales y tangibles donde combinamos software de gran escala, simulaciones 3D inmersivas y metodologías verdes.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl self-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                filter === cat
                  ? "bg-white text-slate-950 shadow-sm font-bold"
                  : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-slate-200 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Project Image Panel */}
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-85"
                  />
                  {/* Category Accent Badge */}
                  <span className="absolute top-4 left-4 bg-slate-950/75 backdrop-blur-sm text-amber-400 font-mono text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border border-amber-500/30">
                    {project.category}
                  </span>
                  
                  {/* Impact Metric Floating Badge */}
                  <div className="absolute bottom-4 right-4 bg-amber-500 text-slate-950 font-display font-black px-3.5 py-1.5 rounded-xl shadow-lg border border-amber-400/20 text-center select-none text-xs sm:text-sm">
                    <span className="block text-[10px] uppercase font-mono tracking-wider font-semibold">Impacto</span>
                    {project.impactMetric.value}
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-6">
                  <p className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-400 mb-1 flex items-center gap-1.5">
                    <Handshake className="h-3.5 w-3.5 text-amber-500" /> Desarrollado por {getPartnerName(project.partnerId)}
                  </p>
                  <h3 className="font-display font-bold text-slate-900 text-md sm:text-lg group-hover:text-amber-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Action buttons footer inside card */}
              <div className="p-6 pt-0 border-t border-slate-50/50 mt-auto">
                <div className="flex flex-wrap gap-1.5 py-3.5">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-50 text-[10px] text-slate-500 font-mono rounded">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-0.5 bg-slate-50 text-[10px] text-slate-500 font-mono rounded">
                      +{project.technologies.length - 3} más
                    </span>
                  )}
                </div>

                <button
                  id={`proj-btn-${project.id}`}
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <Info className="h-4 w-4" />
                  Ver Caso de Éxito
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Case Study Full Story Modal overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto px-4 py-6 sm:py-12 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-3xl w-full border border-slate-100 max-h-[90vh] flex flex-col"
            >
              
              {/* Modal Banner */}
              <div className="relative h-60 overflow-hidden shrink-0 bg-slate-900">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85"
                />
                <button
                  id="modal-close-btn"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-slate-950/70 hover:bg-slate-950 text-white p-2 rounded-full transition border border-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent flex items-end">
                  <div className="p-6 text-white w-full">
                    <span className="bg-amber-500 text-slate-950 font-mono text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border border-amber-400">
                      {selectedProject.category}
                    </span>
                    <h2 className="font-display font-black text-lg sm:text-2xl tracking-tight mt-2 text-white">
                      {selectedProject.title}
                    </h2>
                    <p className="text-xs text-slate-300 font-medium">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scrollable Story content */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                
                {/* Meta details header bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-b pb-6 border-slate-150">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Desarrollador Principal</span>
                    <span className="text-xs sm:text-sm text-slate-800 font-bold flex items-center gap-1.5">
                      <Target className="h-4 w-4 text-amber-500" />
                      {getPartnerName(selectedProject.partnerId)}
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Impacto Obtenido</span>
                    <span className="text-xs sm:text-sm text-amber-600 font-black flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                      {selectedProject.impactMetric.value} ({selectedProject.impactMetric.label})
                    </span>
                  </div>

                  <div className="col-span-2 sm:col-span-1 space-y-0.5">
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Habilitado por</span>
                    <span className="text-xs sm:text-sm text-slate-850 font-bold block">
                      INTILAB Coquimbo - Valparaíso
                    </span>
                  </div>
                </div>

                {/* Narrative */}
                <div className="space-y-3.5">
                  <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-900">
                    Historia Detallada del Proyecto
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-650 leading-relaxed text-slate-700">
                    {selectedProject.fullStory}
                  </p>
                </div>

                {/* Full Stack Technologies specs */}
                <div className="space-y-3">
                  <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-amber-500" /> Tecnologías Utilizadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-slate-50 text-xs text-slate-700 font-mono rounded-lg border border-slate-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Footer of modal */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end shrink-0">
                <button
                  id="modal-footer-close"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-semibold transition active:scale-95 shadow-sm"
                >
                  Entendido, Cerrar
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

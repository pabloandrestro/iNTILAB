import { motion } from "motion/react";
import { TEAM_MEMBERS } from "../data";
import { Award, Compass, Eye, HeartHandshake, User, Briefcase, Quote } from "lucide-react";
// @ts-ignore
import intilabLogo from "../assets/images/intilab_logo_1779931542520.png";

export default function AboutUs() {
  const values = [
    {
      title: "Nuestra Misión",
      icon: <Compass className="h-6 w-6 text-amber-500" />,
      desc: "Desarrollar e implementar proyectos de innovación de alto impacto tecnológico, constructivo y ecológico, permitiendo a nuestros clientes y colaboradores crear una oferta altamente competitiva y sustentable."
    },
    {
      title: "Nuestra Visión",
      icon: <Eye className="h-6 w-6 text-amber-500" />,
      desc: "Consolidarnos como un Centro de Innovación de excelencia técnica y prestigio internacional, fuertemente arraigado en el contexto local de las regiones de Coquimbo y Valparaíso, para luego escalar a Chile y el mundo."
    },
    {
      title: "Diferenciación & Sustentabilidad",
      icon: <Award className="h-6 w-6 text-amber-500" />,
      desc: "Crear valor sustentable en cada paso. Nuestros proyectos abordan las problemáticas de manera integral, equilibrando el desarrollo comercial, el bienestar de los colaboradores y el absoluto respeto ambiental."
    }
  ];

  // Helper to resolve custom matching colors for team members based on their company
  const getInitialsBg = (company: string) => {
    if (company === "WCubo") return "from-indigo-500 to-purple-600";
    if (company === "Virtualizar +") return "from-amber-500 to-orange-600";
    if (company === "EcoSerena") return "from-emerald-500 to-teal-600";
    return "from-slate-500 to-slate-700";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Intro section */}
      <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
        <div className="h-24 w-24 bg-white rounded-full p-2.5 shadow-[0_10px_30px_rgba(245,158,11,0.15)] flex items-center justify-center border border-slate-100 mb-6 transition-transform hover:scale-105 duration-300">
          <img 
            src={intilabLogo} 
            alt="INTILAB Logo de Innovación" 
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain select-none filter drop-shadow-sm"
          />
        </div>
        <span className="text-xs uppercase tracking-widest text-amber-600 font-mono font-bold bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
          Nosotros
        </span>
        <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 mt-4 mb-6">
          Sinergía, Innovación y Colaboración Norte-Costa
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Somos una agrupación de empresas de base tecnológica, profesionales independientes y emprendedores comprometidos con el desarrollo de proyectos de innovación abierta. Nos reunimos en <strong>INTILAB</strong> para integrar saberes prácticos y generar soluciones de ingeniería que asistan los desafíos reales de nuestra sociedad y sectores productivos.
        </p>
      </div>

      {/* Bento Grid layout for Mission, Vision, and Strategy */}
      <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-6 border-b pb-3 border-slate-200">
        Nuestros Pilares Fundacionales
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {values.map((v, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-start"
          >
            <div className="p-3 bg-amber-500/10 rounded-xl mb-4">
              {v.icon}
            </div>
            <h3 className="font-display font-bold text-md text-slate-800 mb-2">
              {v.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-505 leading-relaxed shrink-grow">
              {v.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Team Showcase */}
      <div className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200/60 shadow-inner">
        <div className="mb-10 text-center sm:text-left max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 flex items-center justify-center sm:justify-start gap-1">
            <HeartHandshake className="h-3.5 w-3.5 text-amber-500" /> El Equipo Detrás de INTILAB
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Líderes de Alianza Activos
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Nuestra directiva coordina esfuerzos semanales para velar por que cada proyecto reciba el apoyo multidisciplinar exacto que merece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Visual Avatar Placeholder with matching brand initials gradient */}
                <div className="relative mb-4 flex items-center justify-center">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${getInitialsBg(member.companyName)} text-white font-bold flex items-center justify-center text-lg shadow-inner uppercase`}>
                    {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-slate-900 border border-white text-[9px] px-1.5 py-0.5 rounded-full text-amber-400 font-bold uppercase font-mono shadow-sm">
                    {member.companyName}
                  </div>
                </div>

                <h4 className="font-display font-extrabold text-slate-900 text-sm sm:text-md">
                  {member.name}
                </h4>
                <p className="text-[11px] text-amber-600 font-medium tracking-wide mb-3 flex items-center gap-1">
                  <Briefcase className="h-3 w-3 inline text-slate-400" /> {member.role}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {member.bio}
                </p>
              </div>

              {/* Decorative signature / Quote quote mark */}
              <div className="pt-4 flex justify-end text-slate-100 italic font-serif">
                <Quote className="h-7 w-7 text-amber-500/5 rotate-180" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}

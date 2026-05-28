import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sun, ArrowRight, ArrowUpRight, Cpu, Compass, HardHat, Award, Users, MapPin, 
  ChevronRight, Sparkles, Network, MessageSquare, Flame, CheckCircle, Lightbulb
} from "lucide-react";

// Component Imports
import Header from "./components/Header";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";
import Companies from "./components/Companies";
import Projects from "./components/Projects";
import News from "./components/News";
import Gallery from "./components/Gallery";
import ContactForm from "./components/ContactForm";
import AIChatAndProposal from "./components/AIChatAndProposal";

// Local Data imports for Home Preview
import { PROJECTS_DATA, NEWS_DATA, PARTNERS_DATA } from "./data";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("inicio");
  const [contactSubject, setContactSubject] = useState<string>("");
  const [aiSubTab, setAiSubTab] = useState<"evaluator" | "chat">("evaluator");

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  // Navigate to Contact from partner profiles or headers
  const handleContactCompany = (companyId: string) => {
    const companyName = PARTNERS_DATA.find(p => p.id === companyId)?.name || "";
    setContactSubject(`Solicitar Cotización ${companyName}`);
    setActiveTab("contacto");
  };

  // Open the AI Assistant tool overlay directly
  const handleOpenAiAsessor = (subTab: "evaluator" | "chat") => {
    setAiSubTab(subTab);
    setActiveTab("ai-helper");
  };

  // Render sub-sections dynamically based on route activeTab state
  const renderContent = () => {
    switch (activeTab) {
      case "nosotros":
        return <AboutUs />;
      case "empresas":
        return <Companies onContactCompany={handleContactCompany} />;
      case "proyectos":
        return <Projects />;
      case "galerias":
        return <Gallery />;
      case "noticias":
        return <News />;
      case "contacto":
        return <ContactForm initialSubject={contactSubject} />;
      case "ai-helper":
        return (
          <AIChatAndProposal 
            initialTab={aiSubTab} 
            onNavigateToContact={(subj) => {
              setContactSubject(subj);
              setActiveTab("contacto");
            }}
          />
        );
      case "inicio":
      default:
        return renderHomeView();
    }
  };

  // High-fidelity Home (Inicio) View Rendering Function
  const renderHomeView = () => {
    const featuredProjects = PROJECTS_DATA.filter(p => p.featured).slice(0, 3);
    const newestArticles = NEWS_DATA.slice(0, 2);

    return (
      <div className="space-y-16 py-1">
        
        {/* SECTION 1: Solar Hero Banner */}
        <section className="relative overflow-hidden bg-slate-950 text-white rounded-b-[40px] shadow-lg border-b border-slate-900 pb-12">
          
          {/* Subtle cosmic/abstract shapes and atmospheric overlays */}
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-[120px] mix-blend-screen animate-pulse pointer-events-none select-none"></div>
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[150px] mix-blend-screen pointer-events-none select-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-16 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Hero Left Info */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                
                {/* Micro branding status */}
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider">
                  <Sun className="h-4.5 w-4.5 text-amber-500 animate-spin-slow shrink-0" />
                  <span>Innovando de Manera Colaborativa</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
                  Tecnología, Creatividad & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">Sustentabilidad</span>
                </h1>

                <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Integramos las capacidades informáticas de **WCubo**, las artes virtuales inmersivas en 3D de **Virtualizar +**, y las auditorías de mitigación ecológica de **EcoSerena** bajo un único ecosistema chileno para resolver proyectos de alto impacto.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4.5 pt-2">
                  <button
                    onClick={() => setActiveTab("proyectos")}
                    className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-950 font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center gap-1.5"
                  >
                    Ver Proyectos
                    <ArrowRight className="h-4.5 w-4.5 text-slate-900" />
                  </button>
                  
                  <button
                    onClick={() => handleOpenAiAsessor("evaluator")}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-600 font-bold text-slate-950 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center gap-1.5 border border-amber-400/25"
                  >
                    Asesor de Proyectos IA
                    <Sparkles className="h-4.5 w-4.5" />
                  </button>
                </div>

              </div>

              {/* Hero Right Visual: Isometric UI mockup representation */}
              <div className="lg:col-span-5 relative flex justify-center text-slate-300">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="w-full max-w-[420px] bg-slate-900/90 border border-slate-800 p-6 rounded-3xl shadow-2xl relative"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4 text-xs font-mono">
                    <span className="flex items-center gap-1.5 text-amber-500"><Flame className="h-4.5 w-4.5" /> INTILAB CORE ACTIVADO</span>
                    <span className="text-slate-500">Sede Valparaíso/La Serena</span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3.5 bg-slate-955 rounded-2xl border border-slate-800 text-xs sm:text-sm flex gap-3.5 hover:border-slate-700 transition">
                      <div className="h-10 w-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center font-bold">W³</div>
                      <div>
                        <h4 className="font-bold text-white">WCubo Sistemas S.A.</h4>
                        <p className="text-[11px] text-slate-400">Ingeniería informática, Big Data e IoT</p>
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-955 rounded-2xl border border-slate-800 text-xs sm:text-sm flex gap-3.5 hover:border-slate-700 transition">
                      <div className="h-10 w-10 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center font-bold">V+</div>
                      <div>
                        <h4 className="font-bold text-white">Virtualizar +</h4>
                        <p className="text-[11px] text-slate-400">Renders 3D fotorrealistas y Realidad Virtual</p>
                      </div>
                    </div>

                    <div className="p-3.5 bg-slate-955 rounded-2xl border border-slate-800 text-xs sm:text-sm flex gap-3.5 hover:border-slate-700 transition">
                      <div className="h-10 w-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center font-bold">ES</div>
                      <div>
                        <h4 className="font-bold text-white">EcoSerena</h4>
                        <p className="text-[11px] text-slate-400">Eficiencia hídrica y sustentabilidad bioclimática</p>
                      </div>
                    </div>
                  </div>

                  {/* Micro Indicator stats pill */}
                  <div className="mt-5 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>Sinergia: 100% activa</span>
                    <span className="text-amber-400 font-bold uppercase">Edificio T USM</span>
                  </div>

                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: Impact Metrics Overview panel */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
          <div className="bg-white rounded-3xl border border-slate-150 shadow-lg p-6 sm:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center select-none divide-y md:divide-y-0 md:divide-x divide-slate-100">
            
            <div className="p-4 space-y-1">
              <span className="block font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">3+</span>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Firmas Líderes</span>
              <p className="text-[11px] text-slate-500 leading-normal">Múltiples áreas de competencia integradas</p>
            </div>

            <div className="p-4 pt-6 md:pt-4 space-y-1">
              <span className="block font-display text-3xl sm:text-4xl font-extrabold text-amber-600 tracking-tight">40+</span>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Proyectos Exitosos</span>
              <p className="text-[11px] text-slate-500 leading-normal">Prototipos, software y maquetas inmersivas</p>
            </div>

            <div className="p-4 pt-6 md:pt-4 space-y-1">
              <span className="block font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">15+</span>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Años de Trayectoria</span>
              <p className="text-[11px] text-slate-500 leading-normal">Vinculando talento académico y pymes</p>
            </div>

            <div className="p-4 pt-6 md:pt-4 space-y-1">
              <span className="block font-display text-3xl sm:text-4xl font-extrabold text-indigo-600 tracking-tight">2</span>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Sedes Físicas</span>
              <p className="text-[11px] text-slate-500 leading-normal">Oficinas en La Serena y Valparaíso</p>
            </div>

          </div>
        </section>

        {/* SECTION 3: Main Pillars Core Competency Services */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-widest text-[#d97706] font-mono font-bold bg-amber-500/10 px-3 py-1 rounded-md">
              Áreas de Excelencia
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 mt-2">
              Nuestros Vectores de Co-Creación
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Vector 1 */}
            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-4 hover:shadow-md hover:border-slate-150 transition">
              <div className="p-3.5 bg-indigo-500/10 text-indigo-600 rounded-2xl inline-flex">
                <Cpu className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-md sm:text-lg">
                Ingeniería de Software & IoT (WCubo)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Desarrollo de robustos sistemas transaccionales, bases de datos complejas e ingesta de telemetría IoT en vivo, sincronizando procesos agrícolas y mineros en terrenos de baja conectividad.
              </p>
              <button 
                onClick={() => setActiveTab("empresas")}
                className="text-xs font-bold text-slate-900 group flex items-center hover:text-amber-500"
              >
                Conocer WCubo <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </button>
            </div>

            {/* Vector 2 */}
            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-4 hover:shadow-md hover:border-slate-150 transition">
              <div className="p-3.5 bg-amber-500/10 text-amber-600 rounded-2xl inline-flex">
                <Compass className="h-6 w-6 animate-spin-slow" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-md sm:text-lg">
                Modelado e Inmersión 3D (Virtualizar+)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Reconstrucción tridimensional con escaneo láser LiDAR terrestre, recorridos inmersivos fotorrealistas en Realidad Virtual y simuladores WebXR para turismo, educación y bienes raíces de alta gama.
              </p>
              <button 
                onClick={() => setActiveTab("empresas")}
                className="text-xs font-bold text-slate-900 group flex items-center hover:text-amber-500"
              >
                Conocer Virtualizar+ <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </button>
            </div>

            {/* Vector 3 */}
            <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-4 hover:shadow-md hover:border-slate-150 transition">
              <div className="p-3.5 bg-emerald-500/10 text-emerald-600 rounded-2xl inline-flex">
                <Sun className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-md sm:text-lg">
                Mitigación Sustentable (EcoSerena)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Consultoría de optimización de caudales hídricos, economía circular, arquitectura bioclimática y el diseño de planes de resiliencia ecológica pensados para el norte semiárido de Chile.
              </p>
              <button 
                onClick={() => setActiveTab("empresas")}
                className="text-xs font-bold text-slate-900 group flex items-center hover:text-amber-500"
              >
                Conocer EcoSerena <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </button>
            </div>

          </div>
        </section>

        {/* SECTION 4: AI Intelligent Evaluation CTA Box */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 rounded-[30px] p-8 sm:p-12 text-white border border-slate-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Background solar sphere */}
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none select-none"></div>

            <div className="max-w-xl space-y-4 text-center md:text-left relative z-10">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-500/15 text-amber-400 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Asistente de Propuestas Inteligentes</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                ¿Tienes una idea de innovación? Evalúala al instante con nuestra IA
              </h3>
              <p className="text-xs sm:text-sm text-slate-350 leading-relaxed">
                Describe brevemente tu idea de proyecto y nuestro modelo generará un pre-informe técnico de factibilidad que explica paso a paso qué software puede programar **WCubo** y qué interfaz puede renderizar **Virtualizar +**.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 relative z-10 w-full md:w-auto shrink-0 justify-center">
              <button
                onClick={() => handleOpenAiAsessor("evaluator")}
                className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider transition shadow-lg active:scale-95 flex items-center justify-center gap-1.5"
              >
                Evaluar Mi Idea de Proyecto
                <ArrowRight className="h-4.5 w-4.5" />
              </button>
              
              <button
                onClick={() => handleOpenAiAsessor("chat")}
                className="px-6 py-3.5 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider transition border border-slate-700 active:scale-95 flex items-center justify-center gap-1.5 animate-pulse"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                Conversar con Inti-Asesor
              </button>
            </div>

          </div>
        </section>

        {/* SECTION 5: Featured Projects Preview Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold block">Nuestro Trabajo</span>
              <h3 className="font-display text-2xl font-extrabold text-slate-900 mt-1">Casos de Éxito Destacados</h3>
            </div>
            <button
              onClick={() => setActiveTab("proyectos")}
              className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
            >
              Ver todos los proyectos ({PROJECTS_DATA.length}) 
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((p) => (
              <div
                key={p.id}
                className="group bg-white border border-slate-100/90 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="relative h-44 bg-slate-950 overflow-hidden">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent"></div>
                  <span className="absolute top-4 left-4 bg-slate-950/70 backdrop-blur-sm text-amber-400 font-mono text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded border border-amber-500/20">
                    {p.category}
                  </span>
                </div>
                <div className="p-5.5">
                  <h4 className="font-display font-bold text-slate-900 text-sm sm:text-md line-clamp-1">{p.title}</h4>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">{p.description}</p>
                  <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Impacto: <strong className="text-amber-605">{p.impactMetric.value}</strong></span>
                    <button
                      onClick={() => setActiveTab("proyectos")}
                      className="text-amber-600 hover:underline font-bold"
                    >
                      Ver historia →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: Joint Blog News Preview */}
        <section className="bg-slate-50 rounded-b-[40px] py-14 border-t border-slate-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs uppercase font-mono tracking-widest text-[#d97706] font-bold block">Bitácora</span>
                <h3 className="font-display text-2xl font-extrabold text-slate-900 mt-1">Últimas Noticias e Informaciones</h3>
              </div>
              <button
                onClick={() => setActiveTab("noticias")}
                className="text-xs font-bold text-amber-605 hover:text-amber-700 flex items-center gap-1"
              >
                Muro de Noticias 
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {newestArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-2xl p-6 border border-slate-150/50 shadow-sm flex flex-col sm:flex-row gap-5 hover:shadow-md transition"
                >
                  <div className="w-full sm:w-1/3 h-36 bg-slate-950 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-90"
                    />
                  </div>
                  <div className="space-y-2.5 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono font-bold text-slate-400">{article.date} • {article.category}</span>
                      <h4 className="font-display font-extrabold text-slate-900 text-sm sm:text-md leading-snug line-clamp-2">{article.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{article.summary}</p>
                    </div>
                    <button
                      onClick={() => setActiveTab("noticias")}
                      className="text-xs font-bold text-amber-650 hover:underline flex items-center gap-1 self-start"
                    >
                      Seguir leyendo <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafc] flex flex-col justify-between selection:bg-amber-100 selection:text-amber-900">
      
      {/* Header bar Navigation */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        openBot={() => handleOpenAiAsessor("chat")}
      />

      {/* Main viewport Container with fade/slide enter transitions */}
      <main className="grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Common Footer */}
      <Footer />

      {/* Floating WhatsApp Action Widget */}
      <a
        href="https://wa.me/56973791502?text=Hola%20INTILAB,%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20proyectos%20de%20innovaci%C3%B3n."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 cursor-pointer"
        aria-label="Contactar por WhatsApp"
      >
        {/* Hover Tooltip message */}
        <div className="hidden md:flex bg-white text-slate-900 border border-slate-150 px-4 py-2 rounded-2xl shadow-[0_8px_30px_rgba(15,23,42,0.08)] items-center gap-2 text-xs font-bold font-sans tracking-wide opacity-0 translate-x-3 scale-95 group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100 transition-all duration-300 transform origin-right">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>¿Tienes dudas? Escríbenos por WhatsApp</span>
        </div>

        {/* Action Button Icon container with pulse and scale effects */}
        <div className="relative h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_12px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_16px_32px_rgba(37,211,102,0.5)] transform hover:scale-110 active:scale-95 transition-all duration-350 ease-out border-2 border-white/20">
          
          {/* External Pulse Ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-60 scale-105 pointer-events-none"></span>
          
          {/* Custom Pristine SVG WhatsApp Icon */}
          <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-2.756 0-4.996 2.24-4.996 4.996 0 .902.24 1.785.698 2.564l-.744 2.716 2.78-.729a4.966 4.966 0 0 0 2.262.549c2.757 0 4.997-2.24 4.997-4.996 0-2.757-2.24-4.996-4.997-4.996zm2.931 7.15c-.114.318-.559.58-.871.65-.285.064-.658.115-1.503-.235-.992-.41-1.631-1.424-1.68-1.492-.05-.067-.403-.535-.403-1.02a1.08 1.08 0 0 1 .336-.8c.114-.117.25-.15.334-.15.084 0 .167.001.238.005.076.004.179-.03.28.213.103.25.352.859.382.923.03.064.05.138.007.221-.042.083-.062.134-.125.208-.063.073-.131.163-.187.219-.063.063-.129.131-.055.258.073.127.327.539.702.873.483.431.889.564 1.016.627.127.063.2.054.275-.033.075-.088.322-.375.408-.501.086-.127.172-.106.29-.062.117.043.743.35.87.413.127.063.212.093.242.146.03.053.03.308-.084.626zM12 2C6.477 2 2 6.477 2 12a9.96 9.96 0 0 0 1.543 5.281l-1.01 3.693 3.791-.994A9.954 9.954 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.25a8.21 8.21 0 0 1-4.186-1.144l-.3-.178-2.254.591.597-2.185-.195-.311A8.204 8.204 0 0 1 3.75 12c0-4.549 3.701-8.25 8.25-8.25s8.25 3.701 8.25 8.25-3.701 8.25-8.25 8.25z" fillRule="evenodd" />
          </svg>
        </div>
      </a>
    </div>
  );
}


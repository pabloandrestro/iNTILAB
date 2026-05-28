import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import { 
  Sparkles, Send, Bot, User, Loader2, ArrowRightCircle, Download, Copy, CheckCircle, 
  HelpCircle, MessageSquare, ClipboardCheck, ArrowUpRight, ShieldCheck, Sun, Building2, HelpCircle as QuestionIcon
} from "lucide-react";

interface AIChatAndProposalProps {
  initialTab?: "evaluator" | "chat";
  onClose?: () => void;
  onNavigateToContact?: (subject: string) => void;
}

export default function AIChatAndProposal({ 
  initialTab = "evaluator", 
  onClose,
  onNavigateToContact 
}: AIChatAndProposalProps) {
  const [activeSubTab, setActiveSubTab] = useState<"evaluator" | "chat">(initialTab);
  
  // Tab 1: Project Evaluator State
  const [idea, setIdea] = useState("");
  const [sector, setSector] = useState("Software & Sistemas IoT");
  const [context, setContext] = useState("");
  const [loadingEvaluation, setLoadingEvaluation] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<string | null>(null);
  const [copiedResult, setCopiedResult] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Tab 2: General Chat State
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: "user" | "model"; content: string }[]>([
    { 
      role: "model", 
      content: "¡Hola! Soy Inti-Asesor, el asistente inteligente de INTILAB. Estoy listo para contestar tus dudas, platicar sobre nuestros proyectos activos como Elqui-IoT, contarte detalles de nuestro espacio en el Edificio T de la USM en Valparaíso, o sugerirte cómo las empresas WCubo y Virtualizar+ pueden hacer despegar tus ideas. ¿De qué te gustaría conversar?" 
    }
  ]);
  const [loadingChat, setLoadingChat] = useState(false);

  const steps = [
    "Analizando los objetivos centrales de tu propuesta...",
    "Revisando sinergias tecnológicas con Iván Leal y el equipo WCubo...",
    "Integrando modelado VR y renders interactivos de Philippe Sapiains (Virtualizar +)...",
    "Analizando sellos de sustentabilidad y factibilidad regional con EcoSerena...",
    "Componiendo tu plan de acción estructurado con INTILAB..."
  ];

  // Rotate loading steps
  useEffect(() => {
    let interval: any;
    if (loadingEvaluation) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % steps.length);
      }, 3500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loadingEvaluation]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (activeSubTab === "chat") {
      scrollToBottom();
    }
  }, [chatHistory, activeSubTab]);

  // Handle Evaluator Submission
  const handleEvaluateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    setLoadingEvaluation(true);
    setEvaluationResult(null);

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea,
          sector,
          companyContext: context
        })
      });

      if (!response.ok) {
        throw new Error("Error al consultar el servicio evaluador de INTILAB.");
      }

      const data = await response.json();
      setEvaluationResult(data.result);
    } catch (err: any) {
      console.error(err);
      setEvaluationResult(`### Error al procesar tu propuesta\n\nNo fue posible contactar al servidor inteligente de INTILAB. Detalles: ${err.message || "Error desconocido"}.\n\nPor favor, comunícate directamente con nosotros a **info@intilab.cl** o inténtalo más tarde.`);
    } finally {
      setLoadingEvaluation(false);
    }
  };

  // Handle Chat Submission
  const handleSendChatMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatMessage.trim() || loadingChat) return;

    const userMsg = chatMessage;
    setChatMessage("");
    setChatHistory((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoadingChat(true);

    try {
      // Map simplified history for the backend service
      const historyPayload = chatHistory.slice(1).map(h => ({
        role: h.role,
        content: h.content
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          history: historyPayload
        })
      });

      if (!response.ok) {
        throw new Error("Error en la conexión con el servidor virtual de INTILAB.");
      }

      const data = await response.json();
      setChatHistory((prev) => [...prev, { role: "model", content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setChatHistory((prev) => [...prev, { 
        role: "model", 
        content: `Disculpas, he experimentado un percance de conexión con el núcleo del sistema. ¿Podrías reintentar tu pregunta? De persistir, recuerda que siempre estamos atentos directamente en info@intilab.cl.` 
      }]);
    } finally {
      setLoadingChat(false);
    }
  };

  // Copy report to clipboard helper
  const handleCopyReport = () => {
    if (evaluationResult) {
      navigator.clipboard.writeText(evaluationResult);
      setCopiedResult(true);
      setTimeout(() => setCopiedResult(false), 3000);
    }
  };

  // Download report helper
  const handleDownloadReport = () => {
    if (evaluationResult) {
      const element = document.createElement("a");
      const file = new Blob([evaluationResult], { type: "text/plain" });
      element.href = URL.createObjectURL(file);
      element.download = `Evaluacion-INTILAB-${sector.replace(/\s+/g, "-")}.md`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  // Quick Questions
  const quickQuestions = [
    { label: "¿Qué es INTILAB y cómo asisten?", q: "¿Me podrían explicar detalladamente qué es INTILAB, qué valor proponen y con qué fines se unieron en esta agrupación?" },
    { label: "Servicios informáticos de WCubo", q: "Me interesa saber qué servicios o tecnologías específicas maneja WCubo para integración y automatización con Iván Leal." },
    { label: "Experiencia 3D de Virtualizar +", q: "Quisiera conocer más de la tecnología de renders 3D, realidade virtual y modelamiento escáner LiDAR que realiza Philippe Sapiains con Virtualizar+." },
    { label: "¿Dónde están y cómo agendo cita?", q: "¿Cuáles son sus oficinas físicas en La Serena y Valparaíso y qué horario o canal recomiendan para agendar una reunión?" }
  ];

  const handleQuickQuestionClick = (qText: string) => {
    if (loadingChat) return;
    setChatMessage(qText);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header Tabs */}
      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-sm">
        
        {/* Banner with Title */}
        <div className="bg-slate-900 px-6 sm:px-10 py-10 text-white relative">
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center space-x-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="h-4 w-4 animate-spin-slow" />
              <span>Sistemas de Inteligencia Asistencial</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Centro de Consultas & Planificación IA INTILAB
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl">
              Prueba un canal directo potenciado por IA para formular tus proyectos colaborativos o explorar de forma inmediata nuestra agrupación en Chile.
            </p>
          </div>

          {/* Background decorative solar aura */}
          <div className="absolute top-1/2 right-10 -translate-y-1/2 w-48 h-48 bg-amber-500/10 rounded-full blur-[100px] select-none pointer-events-none"></div>
        </div>

        {/* Dynamic Tabs Selector */}
        <div className="flex border-b border-slate-150 bg-slate-50 p-2 gap-1.5 shrink-0">
          <button
            onClick={() => setActiveSubTab("evaluator")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-all ${
              activeSubTab === "evaluator"
                ? "bg-white text-slate-950 border border-slate-200 shadow-sm"
                : "text-slate-500 hover:text-slate-950 hover:bg-slate-100/60"
            }`}
          >
            <ClipboardCheck className="h-4 w-4 text-amber-500" />
            Evaluador de Proyectos Inteligente
          </button>
          
          <button
            onClick={() => setActiveSubTab("chat")}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold tracking-wide transition-all ${
              activeSubTab === "chat"
                ? "bg-white text-slate-950 border border-slate-200 shadow-sm"
                : "text-slate-500 hover:text-slate-950 hover:bg-slate-100/60"
            }`}
          >
            <MessageSquare className="h-4 w-4 text-amber-500" />
            Conversar con Inti-Asesor
          </button>
        </div>

        {/* Content Body Grid */}
        <div className="p-6 sm:p-10 min-h-[500px]">
          
          <AnimatePresence mode="wait">
            {activeSubTab === "evaluator" ? (
              
              /* TAB 1: Evaluation View */
              <motion.div
                key="evaluator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Left Form: Input */}
                <div className="lg:col-span-5 space-y-6 bg-slate-50/60 p-6 rounded-2xl border border-slate-100">
                  <div>
                    <h3 className="font-display font-extrabold text-slate-900 text-sm sm:text-md">
                      Plantea tu Idea de Innovación
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Te daremos un informe modelado sobre cómo WCubo, Virtualizar+ y EcoSerena pueden cooperar.
                    </p>
                  </div>

                  <form onSubmit={handleEvaluateProject} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">¿De qué trata tu idea o necesidad? *</label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Ejemplo: Necesito crear una aplicación móvil para registrar mermas de cultivos frutícolas y conectarla con un simulador VR que capacite a los regantes en terreno."
                        value={idea}
                        onChange={(e) => setIdea(e.target.value)}
                        className="w-full bg-white border border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2.5 text-xs outline-none transition resize-none leading-relaxed"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Sector de Innovación Orientativo</label>
                      <select
                        value={sector}
                        onChange={(e) => setSector(e.target.value)}
                        className="w-full bg-white border border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35 rounded-xl px-4 py-2.5 text-xs outline-none transition cursor-pointer"
                      >
                        <option value="Software & Sistemas IoT">Software & Sistemas IoT (WCubo pilar)</option>
                        <option value="Modelado VR / Recorridos 3D">Modelado VR / Recorridos 3D (Virtualizar+ pilar)</option>
                        <option value="Sustentabilidad y Energía">Sustentabilidad y Energía (EcoSerena pilar)</option>
                        <option value="Alianza Mixta Global">Alianza Mixta Global (INTILAB Multipilar)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">¿Quién propone? (Compañía o Individual)</label>
                      <input
                        type="text"
                        placeholder="Ej: AgroElqui S.A. / Consultor independiente"
                        value={context}
                        onChange={(e) => setContext(e.target.value)}
                        className="w-full bg-white border border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35 rounded-xl px-4 py-2.5 text-xs outline-none transition"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loadingEvaluation || !idea.trim()}
                      className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow active:scale-95 flex items-center justify-center gap-2"
                    >
                      {loadingEvaluation ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Generando Informe...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" />
                          Evaluar con IA INTILAB
                        </>
                      )}
                    </button>
                  </form>

                  <div className="pt-4 border-t border-slate-200/50 flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                    <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Tus ideas se procesan de manera aislada y confidencial.</span>
                  </div>
                </div>

                {/* Right Panel: Output Report */}
                <div className="lg:col-span-7 bg-slate-50/50 border border-slate-100 rounded-3xl p-6 sm:p-8 min-h-[400px] flex flex-col justify-between">
                  
                  {loadingEvaluation ? (
                    /* Loading State Card */
                    <div className="my-auto py-12 text-center space-y-6">
                      <div className="relative inline-flex">
                        <span className="flex h-10 w-10 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-10 w-10 bg-amber-500 items-center justify-center text-slate-900">
                            <Bot className="h-5 w-5" />
                          </span>
                        </span>
                      </div>
                      
                      <div className="space-y-2 max-w-sm mx-auto">
                        <p className="text-xs sm:text-sm font-bold text-slate-800 animate-pulse">
                          {steps[loadingStep]}
                        </p>
                        <p className="text-[11px] text-slate-405 leading-relaxed font-mono">
                          Nuestra IA está combinando los portafolios chilenos de WCubo y Virtualizar+ para estructurar tu roadmap. Esto tomará unos segundos.
                        </p>
                      </div>
                    </div>
                  ) : evaluationResult ? (
                    /* Markdown Result Screen */
                    <div className="space-y-6">
                      
                      {/* Top bar indicators */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/60 text-xs text-slate-500 font-mono">
                        <span className="flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-amber-500" /> Informe Técnico Listo</span>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={handleCopyReport}
                            className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg flex items-center gap-1 text-[11px] font-bold active:scale-95 transition shadow-sm"
                            title="Copiar informe"
                          >
                            {copiedResult ? (
                              <>
                                <CheckCircle className="h-3.5 w-3.5 text-emerald-500 animate-bounce" />
                                Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copiar
                              </>
                            )}
                          </button>

                          <button
                            onClick={handleDownloadReport}
                            className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg flex items-center gap-1 text-[11px] font-bold active:scale-95 transition shadow-sm"
                            title="Descargar Markdown .md"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Descargar (.md)
                          </button>
                        </div>
                      </div>

                      {/* Render markdown strictly */}
                      <div className="markdown-body text-xs sm:text-sm text-slate-755 leading-relaxed max-h-[500px] overflow-y-auto pr-2 bg-white rounded-2xl p-6 border border-slate-150/50 shadow-inner">
                        <ReactMarkdown>{evaluationResult}</ReactMarkdown>
                      </div>

                      {/* Direct Navigation to Contact info */}
                      <div className="bg-amber-500/10 border border-amber-500/25 p-4.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-xs text-slate-750 leading-relaxed font-semibold">
                          ¿Te gustó este plan sugerido? Te conectamos con los directores de WCubo o Virtualizar+ para agendar el piloto presencial o virtual.
                        </p>
                        {onNavigateToContact && (
                          <button
                            onClick={() => onNavigateToContact(`Piloto: ${sector}`)}
                            className="px-4 py-2 bg-slate-900 text-amber-400 hover:bg-slate-800 text-xs font-bold uppercase tracking-wider rounded-xl transition flex shrink-0 items-center justify-center gap-1.5 active:scale-95 whitespace-nowrap"
                          >
                            Mandar a Directores
                            <ArrowRightCircle className="h-4 w-4" />
                          </button>
                        )}
                      </div>

                    </div>
                  ) : (
                    /* Empty Placeholder state */
                    <div className="my-auto py-16 text-center text-slate-400">
                      <div className="p-4 bg-slate-100 rounded-full inline-flex text-slate-500 mb-4">
                        <ClipboardCheck className="h-7 w-7" />
                      </div>
                      <h4 className="font-display font-bold text-slate-805 text-sm sm:text-md">Esperando Consulta de Innovación</h4>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1 leading-normal">
                        Introduce la descripción de tu proyecto en el formulario de la izquierda para generar un pre-informe técnico de factibilidad e hitos de red instantáneo.
                      </p>
                    </div>
                  )}

                </div>
              </motion.div>
            ) : (
              
              /* TAB 2: conversational Virtual Assistant Chat View */
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                
                {/* Visual grid layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column Chat area */}
                  <div className="lg:col-span-8 bg-slate-50 border border-slate-100/80 rounded-2xl p-4 sm:p-6 flex flex-col justify-between max-h-[550px] min-h-[500px]">
                    
                    {/* Chat Messages area */}
                    <div className="space-y-4 overflow-y-auto pr-2 max-h-[380px] grow min-h-[340px]">
                      {chatHistory.map((msg, idx) => {
                        const isAgent = msg.role === "model";
                        return (
                          <div
                            key={idx}
                            className={`flex gap-3 max-w-[85%] ${isAgent ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                          >
                            <div className={`p-2.5 rounded-full shrink-0 flex items-center justify-center h-8.5 w-8.5 ${
                              isAgent ? "bg-slate-900 text-amber-500" : "bg-amber-500 text-slate-950"
                            }`}>
                              {isAgent ? (
                                <Bot className="h-4.5 w-4.5" />
                              ) : (
                                <User className="h-4.5 w-4.5" />
                              )}
                            </div>
                            
                            <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                              isAgent 
                                ? "bg-white border border-slate-150 text-slate-850 shadow-sm" 
                                : "bg-slate-900 text-white rounded-tr-none"
                            }`}>
                              <p className="whitespace-pre-line">{msg.content}</p>
                            </div>
                          </div>
                        );
                      })}

                      {loadingChat && (
                        /* Typing indicators bubble */
                        <div className="flex gap-3 justify-start max-w-[80%]">
                          <div className="p-2.5 bg-slate-900 text-amber-500 rounded-full h-8.5 w-8.5 flex items-center justify-center">
                            <Bot className="h-4.5 w-4.5 animate-spin" />
                          </div>
                          <div className="bg-white border border-slate-150 px-4 py-3 rounded-2xl text-xs text-slate-400">
                            <span>Escribiendo respuesta de Inti-Asesor...</span>
                          </div>
                        </div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>

                    {/* Chat Input form */}
                    <form onSubmit={handleSendChatMessage} className="flex gap-2.5 pt-4 border-t border-slate-200 mt-2">
                      <input
                        type="text"
                        placeholder="Pregúntame sobre WCubo, Virtualizar+, oficinas de Valparaíso..."
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        className="bg-white border border-slate-250 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-800 grow outline-none transition shadow-inner"
                      />
                      <button
                        type="submit"
                        disabled={loadingChat || !chatMessage.trim()}
                        className="bg-slate-900 hover:bg-amber-500 hover:text-slate-950 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white p-3.5 rounded-xl transition font-bold text-xs shrink-0 shadow active:scale-95 flex items-center justify-center"
                      >
                        <Send className="h-4.5 w-4.5" />
                      </button>
                    </form>

                  </div>

                  {/* Right Column Help tips & Quick templates */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="p-5 bg-white border border-slate-150 rounded-2xl space-y-3 shadow-sm">
                      <h4 className="font-display font-extrabold text-xs text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                        <QuestionIcon className="h-4.5 w-4.5 text-amber-500" /> Consultas de Rápido Acceso
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-normal">
                        Haz clic en cualquiera de las siguientes preguntas frecuentes para cargarlas de inmediato en tu caja de diálogo superior:
                      </p>

                      <div className="flex flex-col gap-2">
                        {quickQuestions.map((qq, idx) => (
                          <button
                            key={idx}
                            id={`qq-btn-${idx}`}
                            onClick={() => handleQuickQuestionClick(qq.q)}
                            className="text-left p-3 border border-slate-100 hover:border-amber-500 hover:bg-amber-500/5 bg-slate-50/50 rounded-xl transition text-xs font-semibold text-slate-700 hover:text-slate-950 leading-tight flex justify-between items-center group"
                          >
                            <span>{qq.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-amber-600 transition-colors shrink-0 ml-1.5" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-5 rounded-2xl border border-slate-850 space-y-2">
                      <h4 className="font-display font-bold text-xs uppercase text-amber-400 tracking-wider">Acerca del Modelo</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        Este asistente cuenta con toda la información técnica oficial de INTILAB, asistiéndote bajo riguroso sustento corporativo e investigativo de las unidades físicas correspondientes.
                      </p>
                    </div>

                  </div>

                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}

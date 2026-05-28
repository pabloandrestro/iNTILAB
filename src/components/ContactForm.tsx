import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, ExternalLink, Calendar, PlusCircle } from "lucide-react";
import { ContactMessage } from "../types";

interface ContactProps {
  initialSubject?: string;
}

export default function ContactForm({ initialSubject = "" }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: initialSubject || "Consulta General",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [messagesHistory, setMessagesHistory] = useState<ContactMessage[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Update subject if prop changes (e.g., pre-selecting from Partner card)
  useEffect(() => {
    if (initialSubject) {
      setFormData((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  // Load message history from local storage
  useEffect(() => {
    const saved = localStorage.getItem("intilab_contact_messages");
    if (saved) {
      try {
        setMessagesHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = "El nombre es obligatorio y debe tener al menos 2 caracteres.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Debe ingresar un correo electrónico con formato válido (ejemplo@dominio.cl).";
    }

    if (!formData.subject || formData.subject.trim().length === 0) {
      newErrors.subject = "Por favor, seleccione o indique el asunto de su consulta.";
    }

    if (!formData.message || formData.message.trim().length < 10) {
      newErrors.message = "Su mensaje de propuesta debe constar de al menos 10 caracteres explicativos.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);
    setServerError(null);

    // 1. Client-Side Validation
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // 2. Server-Side Submission & Validation
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        // If server validation failed
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.error || "Ocurrió un error inesperado al validar el formulario.");
        }
        setIsSubmitting(false);
        return;
      }

      // Successful Submission
      const savedMessage = data.messageData as ContactMessage;
      const updated = [savedMessage, ...messagesHistory];
      setMessagesHistory(updated);
      localStorage.setItem("intilab_contact_messages", JSON.stringify(updated));

      setSubmitted(true);
      setErrors({});
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "Consulta General",
        message: ""
      });

      // Clear success badge after 8 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 8000);

    } catch (err: any) {
      console.error(err);
      setServerError("Fallo en la comunicación con el servidor. Por favor, intente más tarde.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteHistory = (id: string) => {
    const updated = messagesHistory.filter(m => m.id !== id);
    setMessagesHistory(updated);
    localStorage.setItem("intilab_contact_messages", JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-widest text-amber-600 font-mono font-bold bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
          Contacto
        </span>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 mt-4 mb-4">
          Hablemos Sobre Innovación Abierta
        </h1>
        <p className="text-sm sm:text-base text-slate-650 leading-relaxed max-w-2xl mx-auto">
          ¿Tienes una idea, necesitas una cotización específica de **WCubo** o **Virtualizar +**, o estás interesado en sumarte a nuestro ecosistema? Escríbenos y te responderemos en menos de 24 horas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Side: Detail list & Maps info */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-xl font-bold text-slate-900 pb-3 border-b border-slate-100">
            Nuestros Canales de Atención
          </h2>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4.5 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="p-3 bg-amber-500/10 rounded-xl text-amber-600">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">Correo Electrónico</h4>
                <a href="mailto:info@intilab.cl" className="text-sm sm:text-base text-slate-800 font-bold hover:underline">
                  info@intilab.cl
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4.5 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-600">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">Llamadas & Whatsapp</h4>
                <a href="tel:+56973791502" className="text-sm sm:text-base text-slate-800 font-bold hover:underline">
                  +56 9 73791502
                </a>
              </div>
            </div>
          </div>

          <h3 className="font-display text-md font-bold text-slate-850 pt-4">Nuestras Oficinas Físicas</h3>
          
          {/* Sede cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Serena */}
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">
              <span className="text-[9px] font-mono font-bold tracking-widest text-amber-605 uppercase px-2 py-0.5 bg-amber-500/10 rounded">
                La Serena
              </span>
              <p className="text-xs font-bold text-slate-900 mt-1">Sede Regional Coquimbo</p>
              <p className="text-xs text-slate-500 leading-normal flex items-start gap-1">
                <MapPin className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                Marcela Paz #561, La Serena, Chile
              </p>
            </div>

            {/* Valpo */}
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">
              <span className="text-[9px] font-mono font-bold tracking-widest text-indigo-605 uppercase px-2 py-0.5 bg-indigo-500/10 rounded">
                Valparaíso
              </span>
              <p className="text-xs font-bold text-slate-900 mt-1">Sede Universitaria</p>
              <p className="text-xs text-slate-500 leading-normal flex items-start gap-1">
                <MapPin className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" />
                Avda. España #1680, Edificio T, USM
              </p>
            </div>

          </div>

          <div className="p-5 bg-slate-900 text-white rounded-3xl space-y-3 shadow-inner">
            <h4 className="font-display font-medium text-xs uppercase tracking-wider text-amber-400">¿Deseas proponer una idea?</h4>
            <p className="text-xs leading-relaxed text-slate-300">
              Te recomendamos usar la sección del **Asesor IA** en el menú superior para formular tu idea. Nuestro sistema inteligente evaluará tu propuesta de inmediato y te armará un informe de factibilidad detallando la sinergia constructiva de nuestros afiliados.
            </p>
          </div>

        </div>

        {/* Right Side: Interactive Form */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-slate-100 rounded-3xl shadow-sm space-y-6">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Formulario de Envío Directo
          </h2>

          {submitted && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 rounded-xl flex items-center space-x-3 text-xs sm:text-sm">
              <CheckCircle className="h-5 w-5 shrink-0 animate-bounce" />
              <span>¡Tu mensaje ha sido registrado exitosamente en INTILAB! Nos comunicaremos contigo a la brevedad.</span>
            </div>
          )}

          {serverError && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs sm:text-sm">
              <p className="font-bold">Error de envío:</p>
              <p>{serverError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Nombre Completo *</label>
                <input
                  type="text"
                  disabled={isSubmitting}
                  placeholder="Tu nombre aquí"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full bg-slate-50 focus:bg-white border rounded-xl px-4 py-2.5 text-xs outline-none transition ${
                    errors.name 
                      ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500/30" 
                      : "border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35"
                  }`}
                />
                {errors.name && (
                  <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Correo Electrónico *</label>
                <input
                  type="text"
                  disabled={isSubmitting}
                  placeholder="nombre@correo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full bg-slate-50 focus:bg-white border rounded-xl px-4 py-2.5 text-xs outline-none transition ${
                    errors.email 
                      ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500/30" 
                      : "border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35"
                  }`}
                />
                {errors.email && (
                  <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Teléfono (opcional)</label>
                <input
                  type="tel"
                  disabled={isSubmitting}
                  placeholder="+56 9 1234 5678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35 rounded-xl px-4 py-2.5 text-xs outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Empresa / Institución (opcional)</label>
                <input
                  type="text"
                  disabled={isSubmitting}
                  placeholder="Nombre de tu organización"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35 rounded-xl px-4 py-2.5 text-xs outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Asunto del Contacto *</label>
              <select
                disabled={isSubmitting}
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className={`w-full bg-slate-50 focus:bg-white border rounded-xl px-4 py-2.5 text-xs outline-none transition cursor-pointer ${
                  errors.subject 
                    ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500/30" 
                    : "border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35"
                }`}
              >
                <option value="Consulta General">Consulta General</option>
                <option value="Solicitar Cotización WCubo">Solicitar Cotización WCubo</option>
                <option value="Solicitar Cotización Virtualizar +">Solicitar Cotización Virtualizar +</option>
                <option value="Proponer Alianza de Innovación">Proponer Alianza de Innovación</option>
                <option value="Postular Profesional / Emprendedor">Postular Profesional / Emprendedor</option>
              </select>
              {errors.subject && (
                <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.subject}</p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Mensaje de la Propuesta *</label>
              <textarea
                disabled={isSubmitting}
                rows={4}
                placeholder="Escribe los detalles aquí, cuéntanos sobre tu proyecto, plazos, requerimientos o inquietudes..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full bg-slate-50 focus:bg-white border rounded-xl px-4 py-2.5 text-xs outline-none transition resize-none leading-relaxed ${
                  errors.message 
                    ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500/30" 
                    : "border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/35"
                }`}
              />
              {errors.message && (
                <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-slate-950 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                  <span>Procesando solicitud...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Enviar Mensaje Directo</span>
                </>
              )}
            </button>

          </form>

        </div>

      </div>

      {/* Local message history tracker */}
      {messagesHistory.length > 0 && (
        <div className="mt-16 bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200/50">
          <h3 className="font-display font-black text-slate-900 text-lg sm:text-xl mb-2 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-amber-500" /> Historial de tus Consultas en esta Sesión
          </h3>
          <p className="text-xs text-slate-500 mb-6 font-medium">
            (Esta bitácora se almacena localmente en tu navegador de forma segura para dar seguimiento a tus envíos de prueba).
          </p>

          <div className="space-y-4">
            {messagesHistory.map((m) => (
              <div key={m.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative space-y-2">
                <button
                  onClick={() => handleDeleteHistory(m.id)}
                  className="absolute top-4 right-4 text-xs text-red-500 hover:underline"
                >
                  Eliminar Registro
                </button>
                <div className="flex flex-wrap gap-2 items-center text-[10px] font-mono">
                  <span className="px-2 py-0.5 bg-amber-500/15 text-amber-700 rounded-full font-bold uppercase">{m.subject}</span>
                  <span className="text-slate-400">|</span>
                  <span className="text-slate-400">{m.date}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-800">
                  Emitido por: {m.name} {m.email && `(${m.email})`} {m.company && `• Empresa: ${m.company}`}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 border-t border-slate-50 italic">
                  "{m.message}"
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

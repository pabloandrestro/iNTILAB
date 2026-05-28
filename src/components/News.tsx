import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, Calendar, Clock, BookOpen, ChevronRight, X, 
  Plus, Edit, Trash2, Tag, Globe, Check, Eye, EyeOff, Layout, Loader2, FileText, AlertCircle 
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { NewsArticle } from "../types";

export default function News() {
  const [viewMode, setViewMode] = useState<"reader" | "admin">("reader");
  const [posts, setPosts] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Form states (Create / Edit)
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const [formState, setFormState] = useState({
    title: "",
    summary: "",
    fullText: "",
    category: "Tecnología",
    imageUrl: "",
    tagsInput: "",
    published: true,
    readTime: ""
  });

  // Fetch posts from Server
  const fetchPosts = async () => {
    setLoading(true);
    try {
      // Admin mode fetches drafts too
      const url = viewMode === "admin" ? "/api/posts?admin=true" : "/api/posts";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      } else {
        console.error("Error al cargar publicaciones de prensa.");
      }
    } catch (e) {
      console.error("Fallo de comunicación en /api/posts:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [viewMode]);

  // Handle Form Submission (Create or Edit)
  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    // Client-side quick checks
    const errors: Record<string, string> = {};
    if (!formState.title.trim() || formState.title.trim().length < 5) {
      errors.title = "El título debe poseer al menos 5 caracteres.";
    }
    if (!formState.summary.trim() || formState.summary.trim().length < 10) {
      errors.summary = "El resumen estructural es obligatorio (mínimo 10 caracteres).";
    }
    if (!formState.fullText.trim() || formState.fullText.trim().length < 20) {
      errors.fullText = "El cuerpo completo del artículo debe ser de al menos 20 caracteres.";
    }
    if (!formState.category.trim()) {
      errors.category = "Debe asignar una categoría clasificatoria.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSaving(true);
    const tagsArray = formState.tagsInput
      ? formState.tagsInput.split(",").map(t => t.trim().toLowerCase()).filter(t => t.length > 0)
      : [];

    const payload = {
      title: formState.title,
      summary: formState.summary,
      fullText: formState.fullText,
      category: formState.category,
      imageUrl: formState.imageUrl,
      tags: tagsArray,
      published: formState.published,
      readTime: formState.readTime
    };

    try {
      const url = editingId ? `/api/posts/${editingId}` : "/api/posts";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setFormErrors(data.errors);
        } else {
          alert(data.error || "Ocurrió un error en el servidor.");
        }
      } else {
        // Success reset
        setFormState({
          title: "",
          summary: "",
          fullText: "",
          category: "Tecnología",
          imageUrl: "",
          tagsInput: "",
          published: true,
          readTime: ""
        });
        setEditingId(null);
        setShowForm(false);
        fetchPosts();
      }
    } catch (err) {
      console.error(err);
      alert("Hubo un percance de conectividad. Intente guardar nuevamente.");
    } finally {
      setSaving(false);
    }
  };

  // Populate form for Edit action
  const handleEditClick = (article: NewsArticle) => {
    setEditingId(article.id);
    setFormState({
      title: article.title,
      summary: article.summary,
      fullText: article.fullText,
      category: article.category,
      imageUrl: article.imageUrl || "",
      tagsInput: article.tags ? article.tags.join(", ") : "",
      published: article.published !== false,
      readTime: article.readTime || ""
    });
    setFormErrors({});
    setShowForm(true);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  // Toggle draft publish state directly from panel list
  const handleTogglePublish = async (article: NewsArticle) => {
    try {
      const nextPublished = article.published === false ? true : false;
      const res = await fetch(`/api/posts/${article.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: nextPublished })
      });
      if (res.ok) {
        fetchPosts();
      }
    } catch (e) {
      console.error("Error al conmutar estado:", e);
    }
  };

  // Handle Deletion
  const handleDeletePost = async (id: string) => {
    if (!confirm("¿Está seguro de que desea eliminar permanentemente este artículo de prensa?")) return;
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        fetchPosts();
        if (selectedNews?.id === id) {
          setSelectedNews(null);
        }
      } else {
        alert("No fue posible eliminar la publicación.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Derive active dynamic filters
  const presetCategories = ["Todos", "Tecnología", "Sustentabilidad", "Ecosistema", "Institucional"];
  const dynamicCategories = Array.from(new Set(posts.map(p => p.category)));
  const allCategories = Array.from(new Set([...presetCategories, ...dynamicCategories]));

  // Derive unique tags from current visible posts
  const uniqueTags = Array.from(new Set(posts.flatMap(p => p.tags || [])));

  // Filter rules
  const filteredNews = posts.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.fullText.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || article.category === selectedCategory;
    const matchesTag = !selectedTag || (article.tags && article.tags.includes(selectedTag));
    return matchesSearch && matchesCategory && matchesTag;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Intro & Tab selectors bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-150">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase tracking-widest text-[#d97706] font-mono font-bold bg-amber-500/10 px-3 py-1 rounded-md mb-2 inline-block">
              Prensa, Bitácora & Logros
            </span>
            {viewMode === "admin" && (
              <span className="text-[10px] uppercase font-mono font-extrabold bg-blue-500/15 text-blue-700 px-3 py-1 rounded-md mb-2 inline-block">
                Modo Administrador
              </span>
            )}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-snug">
            El Quehacer de Innovación en INTILAB
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Sigue de cerca las actividades de ingeniería de **WCubo**, los escenarios tridimensionales de **Virtualizar +**, y las auditorías de resiliencia de **EcoSerena** en Valparaíso y La Serena.
          </p>
        </div>

        {/* View Switchers & Create buttons */}
        <div className="flex flex-wrap gap-2 text-xs font-mono shrink-0">
          <button
            onClick={() => {
              setViewMode("reader");
              setShowForm(false);
              setEditingId(null);
            }}
            className={`px-4 py-2.5 rounded-xl font-bold transition flex items-center gap-1.5 ${
              viewMode === "reader" 
                ? "bg-slate-900 text-white shadow-sm" 
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Lectura Pública
          </button>

          <button
            onClick={() => setViewMode("admin")}
            className={`px-4 py-2.5 rounded-xl font-bold transition flex items-center gap-1.5 ${
              viewMode === "admin" 
                ? "bg-slate-900 text-white shadow-sm" 
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            <Layout className="h-4 w-4" />
            Administración de Prensa
          </button>
        </div>
      </div>

      {/* ADMIN CONTROL PANEL SECTION */}
      {viewMode === "admin" && (
        <div className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
            <div>
              <h3 className="font-display font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                Panel de Edición de Prensa
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Poder para escribir, rectificar, borrar y dictaminar qué artículos se mostrarán en la bitácora pública en tiempo real.
              </p>
            </div>
            
            <button
              onClick={() => {
                setShowForm(!showForm);
                if (showForm) {
                  setEditingId(null);
                  setFormState({
                    title: "",
                    summary: "",
                    fullText: "",
                    category: "Tecnología",
                    imageUrl: "",
                    tagsInput: "",
                    published: true,
                    readTime: ""
                  });
                }
              }}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition shadow-sm flex items-center gap-1.5 self-start sm:self-center"
            >
              {showForm ? (
                <>
                  <X className="h-4 w-4" />
                  Cerrar Formulario
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 text-slate-950" />
                  Escribir Nuevo Artículo
                </>
              )}
            </button>
          </div>

          <AnimatePresence>
            {showForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <form onSubmit={handleSavePost} className="bg-white p-5 sm:p-7 rounded-2xl border border-slate-180 shadow-inner space-y-4">
                  <h4 className="font-display font-extrabold text-slate-900 text-sm flex items-center gap-1.5 border-b pb-2">
                    <FileText className="h-4 w-4 text-amber-500" />
                    {editingId ? "Modificar Publicación Seleccionada" : "Nueva Publicación Creativa"}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-8 space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Título del Artículo *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Nuevas alianzas de innovación IoT frente al cambio climático"
                        value={formState.title}
                        onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                        className={`w-full bg-slate-50 border rounded-xl px-4 py-2.5 text-xs outline-none transition ${
                          formErrors.title ? "border-red-300 focus:border-red-500" : "border-slate-200 focus:border-amber-500"
                        }`}
                      />
                      {formErrors.title && <p className="text-[10px] text-red-500 font-semibold">{formErrors.title}</p>}
                    </div>

                    <div className="md:col-span-4 space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Categoría Organizativa *</label>
                      <select
                        value={formState.category}
                        onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none transition cursor-pointer"
                      >
                        <option value="Tecnología">Tecnología (WCubo pilar)</option>
                        <option value="Sustentabilidad">Sustentabilidad (EcoSerena pilar)</option>
                        <option value="Ecosistema">Ecosistema (Co-creaciones)</option>
                        <option value="Institucional">Institucional (Hitos corporativos)</option>
                        <option value="General">General / Comunidad</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Resumen Breve (Atracción del lector) *</label>
                    <input
                      type="text"
                      required
                      placeholder="Una o dos oraciones breves que capturen el interés de inmediato en las tarjetas exteriores..."
                      value={formState.summary}
                      onChange={(e) => setFormState({ ...formState, summary: e.target.value })}
                      className={`w-full bg-slate-50 border rounded-xl px-4 py-2.5 text-xs outline-none transition ${
                        formErrors.summary ? "border-red-300 focus:border-red-500" : "border-slate-200 focus:border-amber-500"
                      }`}
                    />
                    {formErrors.summary && <p className="text-[10px] text-red-500 font-semibold">{formErrors.summary}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Cuerpo Completo del Artículo (Formato Markdown Permitido) *</label>
                    <textarea
                      required
                      rows={8}
                      placeholder="Escribe el cuerpo del reportaje. Puedes estructurar párrafos, subtítulos o listas con sintaxis estándar de Markdown..."
                      value={formState.fullText}
                      onChange={(e) => setFormState({ ...formState, fullText: e.target.value })}
                      className={`w-full bg-slate-50 border rounded-xl px-4 py-2.5 text-xs outline-none transition resize-none leading-relaxed font-mono ${
                        formErrors.fullText ? "border-red-300 focus:border-red-500" : "border-slate-200 focus:border-amber-500"
                      }`}
                    />
                    {formErrors.fullText && <p className="text-[10px] text-red-500 font-semibold">{formErrors.fullText}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Enlace de Imagen de Portada (Url)</label>
                      <input
                        type="text"
                        placeholder="https://images.unsplash.com/photo-..."
                        value={formState.imageUrl}
                        onChange={(e) => setFormState({ ...formState, imageUrl: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none transition"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Organización por Tags (Separados por coma)</label>
                      <input
                        type="text"
                        placeholder="usm, elqui, iot, renders, bioclima"
                        value={formState.tagsInput}
                        onChange={(e) => setFormState({ ...formState, tagsInput: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none transition"
                      />
                      <p className="text-[9px] text-slate-400 font-mono">Facilita que los usuarios filtren tus artículos por temas específicos.</p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Tiempo de Lectura Estimado</label>
                      <input
                        type="text"
                        placeholder="Auto-calculado o Ej: 5 min de lectura"
                        value={formState.readTime}
                        onChange={(e) => setFormState({ ...formState, readTime: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs outline-none transition font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="publish-check"
                      checked={formState.published}
                      onChange={(e) => setFormState({ ...formState, published: e.target.checked })}
                      className="rounded text-amber-500 focus:ring-amber-500 h-4 w-4 cursor-pointer"
                    />
                    <label htmlFor="publish-check" className="text-xs text-slate-700 font-bold select-none cursor-pointer">
                      Publicar de inmediato (Si se desmarca, quedará en estado de "Borrador" privado)
                    </label>
                  </div>

                  <div className="pt-3 border-t flex justify-end gap-2 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                        setFormState({
                          title: "",
                          summary: "",
                          fullText: "",
                          category: "Tecnología",
                          imageUrl: "",
                          tagsInput: "",
                          published: true,
                          readTime: ""
                        });
                      }}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold"
                    >
                      Cancelar
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-200 disabled:text-slate-430 text-slate-950 rounded-lg font-bold flex items-center justify-center gap-1 shadow-sm"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Guardando...
                        </>
                      ) : (
                        <>
                          <Check className="h-4 w-4 text-slate-950 font-bold" />
                          <span>{editingId ? "Actualizar Artículo" : "Publicar Contenido"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* FILTER RAILS AND SEARCH CONTROLS */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Side: Filter Panels bar */}
        <aside className="w-full lg:w-1/4 space-y-6 shrink-0 lg:sticky lg:top-4">
          
          {/* Real-time search box */}
          <div className="p-5 bg-white border border-slate-150 rounded-2xl space-y-3 shadow-sm">
            <h4 className="font-display font-extrabold text-xs text-slate-900 uppercase tracking-widest">
              Buscador Inteligente
            </h4>
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Escribe palabras clave..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2 text-xs outline-none transition pl-8.5"
              />
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Categories select checklist */}
          <div className="p-5 bg-white border border-slate-150 rounded-2xl space-y-3.5 shadow-sm">
            <h4 className="font-display font-extrabold text-xs text-slate-900 uppercase tracking-widest">
              Filtrar por Categoría
            </h4>
            <div className="flex flex-col gap-1 text-xs">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedTag(null); // Clear tag filter to prioritize category
                  }}
                  className={`text-left px-3.5 py-2.5 rounded-xl transition font-bold ${
                    selectedCategory === cat 
                      ? "bg-amber-500/10 text-[#c2410c] border border-amber-550/20" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  {cat === "Todos" ? "📁 Todos los Artículos" : `• ${cat}`}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamically derived tag list */}
          {uniqueTags.length > 0 && (
            <div className="p-5 bg-white border border-slate-150 rounded-2xl space-y-3 shadow-sm">
              <h4 className="font-display font-extrabold text-xs text-slate-900 uppercase tracking-widest flex items-center gap-1.5 pb-2 border-b">
                <Tag className="h-4 w-4 text-amber-500" />
                Filtrar por Etiqueta
              </h4>
              <div className="flex flex-wrap gap-1.5 pt-1.5">
                {uniqueTags.map((tg) => (
                  <button
                    key={tg}
                    onClick={() => {
                      setSelectedTag(selectedTag === tg ? null : tg);
                      setSelectedCategory("Todos"); // Prioritize tag click
                    }}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-extrabold tracking-wide transition border ${
                      selectedTag === tg 
                        ? "bg-slate-900 text-white border-slate-900" 
                        : "bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-950"
                    }`}
                  >
                    #{tg}
                  </button>
                ))}
              </div>
              
              {selectedTag && (
                <button
                  onClick={() => setSelectedTag(null)}
                  className="text-[10px] font-bold text-red-500 hover:underline pt-2 inline-block font-mono"
                >
                  Quitar filtro #{selectedTag}
                </button>
              )}
            </div>
          )}

        </aside>

        {/* Right Side: News list cards */}
        <div className="w-full lg:w-3/4 space-y-6">
          
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono pb-2">
            <span>Mostrando: <strong className="text-slate-800">{filteredNews.length}</strong> artículos</span>
            {(selectedCategory !== "Todos" || selectedTag || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("Todos");
                  setSelectedTag(null);
                  setSearchQuery("");
                }}
                className="text-amber-600 font-bold hover:underline"
              >
                Limpiar Filtros
              </button>
            )}
          </div>

          {loading ? (
            <div className="py-24 text-center space-y-3 bg-white border rounded-3xl">
              <Loader2 className="h-8 w-8 text-amber-500 animate-spin mx-auto" />
              <p className="text-xs text-slate-400 font-mono">Consultando el servidor de prensa de INTILAB...</p>
            </div>
          ) : filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredNews.map((article) => {
                const isDraft = article.published === false;
                return (
                  <div
                    key={article.id}
                    className={`group bg-white rounded-3xl border overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${
                      isDraft ? "border-dashed border-slate-300 ring-2 ring-slate-100 bg-slate-50/40" : "border-slate-100"
                    }`}
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-950">
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-102 transition duration-300 opacity-90"
                        />
                        
                        {/* Status / Category tag badges overlay */}
                        <div className="absolute top-4 left-4 flex gap-1.5 items-center">
                          <span className="bg-slate-900/80 backdrop-blur-sm text-slate-100 font-mono text-[9px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded border border-slate-850">
                            {article.category}
                          </span>
                          
                          {isDraft && (
                            <span className="bg-amber-100 text-amber-800 border border-amber-300 font-mono text-[9px] uppercase font-extrabold px-2 py-0.5 rounded flex items-center gap-0.5">
                              <EyeOff className="h-3 w-3 shrink-0" />
                              Borrador
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-5.5 space-y-2.5">
                        <div className="flex items-center text-[10px] text-slate-400 font-mono space-x-3">
                          <span className="flex items-center gap-1">⏱️ {article.readTime}</span>
                          <span>•</span>
                          <span>📅 {article.date}</span>
                        </div>

                        <h3 className="font-display font-bold text-slate-900 text-sm leading-snug group-hover:text-amber-600 transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-slate-550 leading-relaxed line-clamp-3">
                          {article.summary}
                        </p>

                        {/* Rendering list of tags under individual item card */}
                        {article.tags && article.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {article.tags.map(t => (
                              <button
                                key={t}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTag(t);
                                  setSelectedCategory("Todos");
                                }}
                                className="text-[10px] text-slate-400 hover:text-amber-600 font-mono bg-slate-50 px-2 py-0.5 rounded transition"
                              >
                                #{t}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Editor actions or Viewer action buttons footer */}
                    <div className="p-5 pb-5 pt-4 border-t border-slate-50/60 bg-slate-50/50 mt-auto flex flex-col gap-2.5">
                      
                      {/* Normal Viewer CTA */}
                      <button
                        onClick={() => setSelectedNews(article)}
                        className="w-full py-2 bg-white hover:bg-slate-900 hover:text-white text-slate-800 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-slate-150 shadow-sm active:scale-95 text-center"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-slate-500 group-hover:text-amber-500 transition-colors" />
                        Leer Artículo Completo
                      </button>

                      {/* Admin inline controllers */}
                      {viewMode === "admin" && (
                        <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-100 text-[10px] font-mono text-slate-500">
                          <button
                            onClick={() => handleTogglePublish(article)}
                            className={`flex items-center gap-1 font-bold ${
                              article.published !== false 
                                ? "text-emerald-600 hover:text-emerald-700" 
                                : "text-amber-600 hover:text-amber-700"
                            }`}
                            title="Cambiar estado publicitario"
                          >
                            {article.published !== false ? (
                              <>
                                <Eye className="h-3.5 w-3.5" />
                                Público
                              </>
                            ) : (
                              <>
                                <EyeOff className="h-3.5 w-3.5" />
                                Borrador
                              </>
                            )}
                          </button>

                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditClick(article)}
                              className="text-blue-500 hover:text-blue-700 flex items-center gap-0.5 font-bold"
                              title="Editar entrada"
                            >
                              <Edit className="h-3.5 w-3.5" />
                              Editar
                            </button>

                            <button
                              onClick={() => handleDeletePost(article.id)}
                              className="text-red-500 hover:text-red-700 flex items-center gap-0.5 font-bold animate-pulse"
                              title="Borrar entrada"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Borrar
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-24 text-center space-y-4 bg-white border border-slate-150 rounded-3xl p-6">
              <div className="p-3 bg-slate-50 text-slate-400 rounded-full inline-flex">
                <AlertCircle className="h-8 w-8" />
              </div>
              <h4 className="font-display font-extrabold text-slate-900 text-[14px]">No se encontraron artículos</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-normal">
                No hay noticias que coincidan con la búsqueda "{searchQuery}" o los filtros especificados. Intente seleccionar otra categoría o restablecer filtros.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("Todos");
                  setSelectedTag(null);
                  setSearchQuery("");
                }}
                className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-mono font-bold"
              >
                Restablecer Filtros
              </button>
            </div>
          )}

        </div>

      </div>

      {/* OVERLAY POPUP READ VIEW */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-50 overflow-y-auto px-4 py-8 sm:py-16 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full border border-slate-100 max-h-[85vh] flex flex-col"
            >
              
              <div className="relative h-56 overflow-hidden shrink-0 bg-slate-900">
                <img
                  src={selectedNews.imageUrl}
                  alt={selectedNews.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85"
                />
                
                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 bg-slate-950/80 hover:bg-slate-950 text-white p-2 rounded-full transition border border-white/10 active:scale-90"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent flex items-end">
                  <div className="p-6 text-white w-full space-y-2">
                    <span className="bg-amber-500 text-slate-950 font-mono text-[9px] uppercase font-black tracking-widest px-2.5 py-1 rounded-md">
                      {selectedNews.category}
                    </span>
                    <h2 className="font-display font-medium text-lg sm:text-xl tracking-tight text-white leading-tight">
                      {selectedNews.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Scrollable story body rendering nicely with react markdown */}
              <div className="p-6 sm:p-8 space-y-4 overflow-y-auto">
                
                <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] text-slate-400 font-mono border-b pb-3 border-slate-150">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">⏱️ {selectedNews.readTime}</span>
                    <span>|</span>
                    <span className="flex items-center gap-1">📅 {selectedNews.date}</span>
                  </div>
                  <span>INTILAB INK • PRENSA</span>
                </div>

                <blockquote className="text-xs sm:text-sm text-slate-900 font-bold bg-amber-500/5 p-4 border-l-4 border-amber-500 rounded-r-xl leading-relaxed">
                  {selectedNews.summary}
                </blockquote>

                {/* Main article description */}
                <div className="markdown-body text-xs sm:text-sm text-slate-750 leading-relaxed whitespace-pre-line pt-2">
                  <ReactMarkdown>{selectedNews.fullText}</ReactMarkdown>
                </div>

                {/* Action Tags */}
                {selectedNews.tags && selectedNews.tags.length > 0 && (
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Temas:</span>
                    {selectedNews.tags.map(t => (
                      <span key={t} className="px-2.5 py-0.5 bg-slate-100 rounded-full text-[10px] font-mono text-slate-600 font-bold">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}

              </div>

              {/* Footer controllers */}
              <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-end shrink-0">
                <button
                  onClick={() => setSelectedNews(null)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition active:scale-95 shadow-sm"
                >
                  Cerrar Artículo
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NEWS_DATA } from "../data";
import { Search, Calendar, Clock, BookOpen, ChevronRight, X } from "lucide-react";
import { NewsArticle } from "../types";

export default function News() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  const filteredNews = NEWS_DATA.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.fullText.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Intro & Search bar header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-slate-150">
        <div>
          <span className="text-xs uppercase tracking-widest text-slate-500 font-mono font-bold bg-slate-100 px-3 py-1.5 rounded-md">
            Noticias & Reportajes
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            El Quehacer en Innovación Chilena
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Sigue de cerca las actividades de INTILAB en el Valle de Elqui, la región de Coquimbo y en el polo tecnológico de Valparaíso.
          </p>
        </div>

        {/* Search input field */}
        <div className="relative max-w-xs w-full self-start md:self-end">
          <input
            type="text"
            placeholder="Buscar artículos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-250 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 rounded-xl px-4 py-2 text-xs outline-none transition pl-9"
          />
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Articles Grid list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredNews.map((article) => (
            <motion.div
              layout
              key={article.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-all duration-300 opacity-90"
                  />
                  <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm text-slate-100 font-mono text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-slate-850">
                    {article.category}
                  </span>
                </div>

                <div className="p-6">
                  {/* Meta items */}
                  <div className="flex items-center text-[10px] text-slate-405 font-mono space-x-3 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-slate-400" /> {article.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-400" /> {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-slate-900 text-sm sm:text-md leading-tight group-hover:text-amber-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-550 leading-relaxed mt-2.5 font-medium line-clamp-3">
                    {article.summary}
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-6 pt-0 border-t border-slate-50/50 mt-auto">
                <button
                  id={`news-btn-${article.id}`}
                  onClick={() => setSelectedNews(article)}
                  className="w-full py-2 bg-slate-50/80 hover:bg-slate-900 hover:text-white text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 active:scale-95 border border-slate-200/40"
                >
                  <BookOpen className="h-4 w-4" />
                  Leer Artículo Completo
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
          
          {filteredNews.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400 text-sm">
              No se encontraron artículos que coincidan con tu búsqueda. Intentálo de nuevo.
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* News Full narrative focus overlay modal */}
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
                  className="w-full h-full object-cover opacity-80"
                />
                <button
                  id="close-news-btn"
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 bg-slate-950/80 hover:bg-slate-950 text-white p-2 rounded-full transition border border-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end">
                  <div className="p-6 text-white w-full">
                    <span className="bg-amber-500 text-slate-950 font-mono text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md">
                      {selectedNews.category}
                    </span>
                    <h2 className="font-display font-bold text-md sm:text-xl tracking-tight mt-2 text-white leading-tight">
                      {selectedNews.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Scrollable Story content */}
              <div className="p-6 sm:p-8 space-y-4 overflow-y-auto">
                <div className="flex items-center text-[10px] text-slate-400 font-mono space-x-4 border-b pb-3 border-slate-150">
                  <span className="flex items-center gap-1">⏱️ {selectedNews.readTime}</span>
                  <span>|</span>
                  <span className="flex items-center gap-1">📅 Publicado: {selectedNews.date}</span>
                  <span>|</span>
                  <span>INTILAB</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-900 font-bold bg-slate-50 p-4 border-l-4 border-amber-500 rounded-r-xl leading-relaxed">
                  {selectedNews.summary}
                </p>

                <p className="text-xs sm:text-sm text-slate-650 leading-relaxed text-slate-850 whitespace-pre-line pt-2">
                  {selectedNews.fullText}
                </p>
              </div>

              {/* Close footer of news modal */}
              <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-end shrink-0">
                <button
                  id="news-modal-close"
                  onClick={() => setSelectedNews(null)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-semibold transition active:scale-95 shadow-sm"
                >
                  Volver al Blog
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

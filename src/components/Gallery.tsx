import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_DATA } from "../data";
import { Maximize2, X, Eye, Image as ImageIcon } from "lucide-react";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [filter, setFilter] = useState<string>("Todos");
  const [zoomItem, setZoomItem] = useState<GalleryItem | null>(null);

  const categories = ["Todos", "Talleres", "Prototipos", "Sedes", "Eventos"];

  const filteredItems = filter === "Todos"
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Intro */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-150">
        <div>
          <span className="text-xs uppercase tracking-widest text-amber-600 font-mono font-bold bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/15">
            Galería Fotográfica
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 mt-3">
            Nuestros Espacios y Prototipos
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Inspecciona imágenes de nuestras oficinas en el Edificio T en Valparaíso, talleres de co-creación y sensores de telemetría instalados.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1.5 rounded-xl self-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                filter === cat
                  ? "bg-white text-slate-950 shadow-sm font-bold"
                  : "text-slate-500 hover:text-slate-950 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Photo grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden bg-slate-950 cursor-pointer" onClick={() => setZoomItem(item)}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 opacity-90 group-hover:opacity-80"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white border border-white/20">
                    <Maximize2 className="h-5 w-5" />
                  </div>
                </div>

                {/* Floating category Tag */}
                <span className="absolute bottom-4 left-4 bg-slate-950/80 text-amber-500 text-[9px] uppercase font-mono font-bold tracking-widest px-2.5 py-1 rounded-sm border border-amber-500/20">
                  {item.category}
                </span>
              </div>

              {/* Description */}
              <div className="p-5 border-t border-slate-50">
                <h3 className="font-display font-bold text-slate-900 text-sm">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-snug">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Full screen Lightbox photo viewer */}
      <AnimatePresence>
        {zoomItem && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md cursor-zoom-out"
            onClick={() => setZoomItem(null)}
          >
            <button
              onClick={() => setZoomItem(null)}
              className="absolute top-6 right-6 bg-slate-900 text-white p-3 rounded-full border border-slate-800 transition hover:bg-slate-850"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl w-full text-center space-y-4 cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 relative max-h-[75vh] flex items-center justify-center">
                <img
                  src={zoomItem.imageUrl}
                  alt={zoomItem.title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[72vh] object-contain"
                />
              </div>
              <div className="bg-slate-900/40 backdrop-blur-sm p-4 rounded-2xl max-w-xl mx-auto border border-slate-800 text-left">
                <span className="text-[10px] uppercase font-mono font-bold text-amber-400">
                  {zoomItem.category}
                </span>
                <h3 className="font-display font-bold text-white text-md mt-1">
                  {zoomItem.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {zoomItem.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

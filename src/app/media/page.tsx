"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, FileText } from "lucide-react";

type MediaType = "all" | "photos" | "videos" | "press";

const mediaItems = [
  { id: 1, type: "video" as const, title: "Highlights Catedral 2025", category: "Competencia", duration: "4:32", size: "large" },
  { id: 2, type: "photo" as const, title: "Aerial over Catedral", category: "Acción", size: "medium" },
  { id: 3, type: "photo" as const, title: "Matías Fernández – Run 2", category: "Atletas", size: "small" },
  { id: 4, type: "video" as const, title: "Behind the Scenes – Las Leñas", category: "Documental", duration: "12:18", size: "medium" },
  { id: 5, type: "photo" as const, title: "Polvo profundo en Mendoza", category: "Acción", size: "large" },
  { id: 6, type: "press" as const, title: "Media Kit Temporada 2026", category: "Prensa", size: "small" },
  { id: 7, type: "photo" as const, title: "Valentina Ruiz – Cliff drop", category: "Atletas", size: "medium" },
  { id: 8, type: "video" as const, title: "Season Recap 2025", category: "Competencia", duration: "8:45", size: "small" },
  { id: 9, type: "photo" as const, title: "Sunset en los Andes", category: "Paisaje", size: "small" },
  { id: 10, type: "press" as const, title: "Comunicado de Prensa", category: "Prensa", size: "small" },
  { id: 11, type: "photo" as const, title: "Start gate – Chapelco", category: "Competencia", size: "medium" },
  { id: 12, type: "video" as const, title: "Drone footage – Caviahue", category: "Paisaje", duration: "2:15", size: "large" },
];

const bgVariants = [
  "linear-gradient(145deg, #0a1a2e 0%, #0075B1 100%)",
  "linear-gradient(145deg, #0d2d4a 0%, #14AED8 100%)",
  "linear-gradient(145deg, #0a1a2e 0%, #0d2d4a 100%)",
  "linear-gradient(145deg, #181818 0%, #0a1a2e 100%)",
];

export default function MediaPage() {
  const [filter, setFilter] = useState<MediaType>("all");

  const filtered = filter === "all"
    ? mediaItems
    : mediaItems.filter((m) =>
        filter === "photos" ? m.type === "photo"
        : filter === "videos" ? m.type === "video"
        : m.type === "press"
      );

  const tabs: { key: MediaType; label: string }[] = [
    { key: "all", label: "Todo" },
    { key: "photos", label: "Fotos" },
    { key: "videos", label: "Videos" },
    { key: "press", label: "Prensa" },
  ];

  return (
    <div className="min-h-screen bg-[#202020]">
      {/* Hero */}
      <div className="relative pt-[72px] pb-16 bg-[#181818] border-b border-white/[0.06] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,117,177,0.07) 0%, transparent 70%)" }}
        />
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16 pt-14 relative">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <div className="eyebrow">
              <span className="t-label text-white/35">Galería</span>
            </div>
            <h1 className="t-display text-white">MEDIA</h1>
            <p className="text-white/40 font-light mt-4" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Fotos, videos y material de prensa de todas las competencias.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter */}
      <div className="sticky top-[72px] z-30 bg-[#202020]/95 backdrop-blur-[16px] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-4 flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-5 py-2 font-bold uppercase transition-all ${
                filter === tab.key
                  ? "bg-[#0075B1] text-white"
                  : "text-white/40 border border-white/10 hover:text-white hover:border-white/25"
              }`}
              style={{ fontSize: "11px", letterSpacing: "0.12em" }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry-style grid */}
      <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, i) => {
            const aspectH = item.size === "large" ? "h-72" : item.size === "medium" ? "h-52" : "h-40";
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="fa-card break-inside-avoid overflow-hidden group cursor-pointer"
              >
                <div
                  className={`relative ${aspectH} overflow-hidden`}
                  style={{ background: bgVariants[i % bgVariants.length] }}
                >
                  {/* Grain on image */}
                  <div className="grain absolute inset-0" />

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />

                  {/* Type indicator */}
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-[#E5213E] transition-colors">
                        <Play size={18} className="text-white ml-0.5" />
                      </div>
                    </div>
                  )}
                  {item.type === "press" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileText size={32} className="text-white/15" />
                    </div>
                  )}

                  {/* Duration for videos */}
                  {item.duration && (
                    <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-0.5 text-white font-bold" style={{ fontSize: "10px" }}>
                      {item.duration}
                    </div>
                  )}

                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[#14AED8] font-bold uppercase"
                      style={{ fontSize: "9px", letterSpacing: "0.14em" }}
                    >
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="px-4 py-3">
                  <p
                    className="text-white font-bold group-hover:text-[#14AED8] transition-colors"
                    style={{ fontSize: "12px", letterSpacing: "0.04em" }}
                  >
                    {item.title}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

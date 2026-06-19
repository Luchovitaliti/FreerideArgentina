"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, User, MapPin } from "lucide-react";
import Image from "next/image";
import { athletes, type Athlete } from "@/lib/data";

const discColors: Record<string, string> = {
  "Men's Ski":        "border-[#0075B1]/40 text-[#14AED8]",
  "Women's Ski":      "border-[#14AED8]/40 text-[#14AED8]",
  "Men's Snowboard":  "border-white/20 text-white/45",
  "Women's Snowboard":"border-white/20 text-white/45",
  "Junior":           "border-[#FBE81F]/30 text-[#FBE81F]",
};

const categories = ["Todos", "Men's Ski", "Women's Ski", "Men's Snowboard", "Women's Snowboard", "Junior"];

function AthleteImg({ athlete, index }: { athlete: Athlete; index: number }) {
  const [err, setErr] = useState(false);
  if (err) return (
    <div className="absolute inset-0" style={{ background: `linear-gradient(145deg, #0a1a2e 0%, ${index % 2 === 0 ? "#0075B1" : "#0d2d4a"} 100%)` }}>
      <div className="absolute inset-0 flex items-center justify-center"><User size={56} className="text-white/[0.06]" /></div>
    </div>
  );
  return <Image src={athlete.image} alt={athlete.name} fill className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" onError={() => setErr(true)} />;
}

function AthleteCard({ athlete, index }: { athlete: Athlete; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: index * 0.06 }}
      className="fa-card overflow-hidden group"
    >
      {/* Photo */}
      <div className="relative h-64 overflow-hidden bg-[#181818]">
        <AthleteImg athlete={athlete} index={index} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/80 via-transparent to-transparent" />

        {/* Rank */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/10 px-2.5 py-1">
          <span className="text-[#FBE81F] font-bold" style={{ fontSize: "10px" }}>★</span>
          <span className="text-white font-bold text-xs">#{athlete.rank}</span>
        </div>

        {/* Category */}
        <div className="absolute top-3 left-3">
          <span className={`disc-tag border ${discColors[athlete.category] || "border-white/15 text-white/35"}`}>
            {athlete.category}
          </span>
        </div>

        {/* Points */}
        <div className="absolute bottom-3 right-3 text-right">
          <div className="text-[#14AED8] font-bold text-xl tabular leading-none">
            {athlete.points.toLocaleString()}
          </div>
          <div className="text-white/30" style={{ fontSize: "9px", letterSpacing: "0.1em" }}>PUNTOS</div>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3
          className="text-white font-bold group-hover:text-[#14AED8] transition-colors mb-1"
          style={{ fontSize: "14px", letterSpacing: "0.04em" }}
        >
          {athlete.name}
        </h3>
        <div className="flex items-center gap-1.5 mb-2">
          <span>{athlete.flag}</span>
          <span className="text-white/40 font-light" style={{ fontSize: "12px" }}>{athlete.nationality}</span>
        </div>
        <div className="flex items-center gap-1.5 text-white/30 mb-3" style={{ fontSize: "12px" }}>
          <MapPin size={11} />
          <span>{athlete.hometown}</span>
        </div>
        <p className="text-white/35 font-light line-clamp-3 mb-4" style={{ fontSize: "12px", lineHeight: 1.6 }}>
          {athlete.bio}
        </p>
        {/* Achievements */}
        <div className="flex flex-wrap gap-1.5">
          {athlete.achievements.slice(0, 2).map((a) => (
            <span
              key={a}
              className="px-2 py-0.5 border border-[#0075B1]/30 text-[#14AED8]/70 font-bold"
              style={{ fontSize: "9px", letterSpacing: "0.1em", textTransform: "uppercase" }}
            >
              {a}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function AthletesPage() {
  const [search, setSearch] = useState("");
  const [selCat, setSelCat] = useState("Todos");

  const filtered = athletes.filter((a) => {
    const m = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.nationality.toLowerCase().includes(search.toLowerCase());
    return m && (selCat === "Todos" || a.category === selCat);
  });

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
              <span className="t-label text-white/35">Competidores</span>
            </div>
            <h1 className="t-display text-white">ATLETAS</h1>
            <p className="text-white/40 font-light mt-4 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Los mejores riders del circuito 2025 que lograron clasificar al Freeride World Tour y al FIS Freeride World Championships.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-[72px] z-30 bg-[#202020]/95 backdrop-blur-[16px] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {/* Search */}
            <div className="relative w-full max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
              <input
                type="text"
                placeholder="Buscar atleta..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#242424] border border-white/10 text-white/70 text-sm pl-9 pr-4 py-2.5 focus:outline-none focus:border-[#0075B1]/50 placeholder:text-white/25"
              />
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelCat(c)}
                  className={`px-3 py-1.5 font-bold uppercase transition-all ${
                    selCat === c
                      ? "bg-[#0075B1] text-white"
                      : "text-white/40 border border-white/10 hover:text-white hover:border-white/25"
                  }`}
                  style={{ fontSize: "10px", letterSpacing: "0.12em" }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-white/25 font-bold uppercase tracking-widest" style={{ fontSize: "12px" }}>
            No se encontraron atletas.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((a, i) => (
              <AthleteCard key={a.id} athlete={a} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

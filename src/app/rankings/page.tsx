"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { rankingsData } from "@/lib/data";

type Category = "menSki" | "womenSki" | "menSnow" | "womenSnow";

const catMeta: Record<Category, string> = {
  menSki:   "Hombres Esquí",
  womenSki: "Mujeres Esquí",
  menSnow:  "Hombres Snowboard",
  womenSnow:"Mujeres Snowboard",
};

const maxPts = 3000;

export default function RankingsPage() {
  const [cat, setCat] = useState<Category>("menSki");
  const [season, setSeason] = useState("2025-2026");
  const data = rankingsData[cat];

  return (
    <div className="min-h-screen bg-[#202020]">
      {/* Page hero */}
      <div className="relative pt-[72px] pb-16 bg-[#181818] border-b border-white/[0.06] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,117,177,0.07) 0%, transparent 70%)" }}
        />
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16 pt-14 relative">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <div className="eyebrow">
              <span className="t-label text-white/35">Ranking Oficial</span>
            </div>
            <h1 className="t-display text-white">RANKINGS</h1>
            <p className="text-white/40 font-light mt-4 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Clasificación oficial de la temporada. Puntos acumulados en todos los eventos del circuito.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Sticky controls */}
      <div className="sticky top-[72px] z-30 bg-[#202020]/95 backdrop-blur-[16px] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(catMeta) as Category[]).map((k) => (
              <button
                key={k}
                onClick={() => setCat(k)}
                className={`px-4 py-2 font-bold uppercase transition-all ${
                  cat === k
                    ? "bg-[#0075B1] text-white"
                    : "text-white/40 border border-white/10 hover:text-white hover:border-white/25"
                }`}
                style={{ fontSize: "11px", letterSpacing: "0.12em" }}
              >
                {catMeta[k]}
              </button>
            ))}
          </div>
          <select
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            className="bg-[#242424] border border-white/10 text-white/60 text-sm px-4 py-2 focus:outline-none focus:border-[#0075B1]/50"
          >
            <option value="2025-2026">Temporada 2025—2026</option>
            <option value="2024-2025">Temporada 2024—2025</option>
          </select>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-12">
        {/* Podium */}
        <div className="grid grid-cols-3 gap-4 mb-14 max-w-lg mx-auto">
          {/* 2nd */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-col items-center mt-8"
          >
            <div
              className="w-14 h-14 flex items-center justify-center mb-3 border-2 border-white/20"
              style={{ borderRadius: 0 }}
            >
              <span className="text-white/40 font-bold text-2xl">2</span>
            </div>
            <div className="bg-[#242424] border border-white/[0.07] p-3 text-center w-full h-20 flex flex-col justify-center">
              <div className="text-white font-bold text-xs truncate">{data[1]?.name.split(" ")[0]}</div>
              <div className="text-white/35 tabular" style={{ fontSize: "11px" }}>
                {data[1]?.points.toLocaleString()} pts
              </div>
            </div>
          </motion.div>

          {/* 1st */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex flex-col items-center"
          >
            <span className="text-[#FBE81F] text-lg mb-2">★</span>
            <div
              className="w-16 h-16 flex items-center justify-center mb-3 border-2 border-[#FBE81F]/60"
              style={{ borderRadius: 0 }}
            >
              <span className="text-[#FBE81F] font-bold text-3xl">1</span>
            </div>
            <div
              className="p-3 text-center w-full h-24 flex flex-col justify-center border"
              style={{ background: "rgba(251,232,31,0.06)", borderColor: "rgba(251,232,31,0.25)" }}
            >
              <div className="text-[#FBE81F] font-bold text-xs truncate">{data[0]?.name.split(" ")[0]}</div>
              <div className="text-[#FBE81F]/60 tabular" style={{ fontSize: "11px" }}>
                {data[0]?.points.toLocaleString()} pts
              </div>
              <div className="text-[#FBE81F]/35" style={{ fontSize: "10px" }}>
                {data[0]?.nationality}
              </div>
            </div>
          </motion.div>

          {/* 3rd */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex flex-col items-center mt-12"
          >
            <div
              className="w-12 h-12 flex items-center justify-center mb-3 border-2 border-white/10"
              style={{ borderRadius: 0 }}
            >
              <span className="text-white/30 font-bold text-xl">3</span>
            </div>
            <div className="bg-[#242424] border border-white/[0.07] p-3 text-center w-full h-16 flex flex-col justify-center">
              <div className="text-white font-bold text-xs truncate">{data[2]?.name.split(" ")[0]}</div>
              <div className="text-white/30 tabular" style={{ fontSize: "11px" }}>
                {data[2]?.points.toLocaleString()} pts
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full table */}
        <div className="bg-[#181818] border border-white/[0.07] overflow-hidden">
          {/* Header */}
          <div
            className="grid px-6 py-3 border-b border-white/[0.07] text-white/25 font-bold uppercase"
            style={{ gridTemplateColumns: "40px 1fr 80px 64px 80px", fontSize: "9px", letterSpacing: "0.18em" }}
          >
            <div>#</div>
            <div>Atleta</div>
            <div className="text-center hidden sm:block">Nac.</div>
            <div className="text-center hidden sm:block">Ev.</div>
            <div className="text-right">Pts</div>
          </div>

          {data.map((rider, i) => (
            <motion.div
              key={rider.name}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`group grid px-6 py-4 border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors items-center ${
                i === 0 ? "bg-[rgba(251,232,31,0.03)]" : ""
              }`}
              style={{ gridTemplateColumns: "40px 1fr 80px 64px 80px" }}
            >
              <div
                className={`font-bold text-xl tabular ${
                  i === 0 ? "text-[#FBE81F]" : i === 1 ? "text-white/50" : i === 2 ? "text-white/30" : "text-white/15"
                }`}
              >
                {rider.rank}
              </div>

              <div>
                <div
                  className="text-white font-bold group-hover:text-[#14AED8] transition-colors"
                  style={{ fontSize: "13px", letterSpacing: "0.04em" }}
                >
                  {rider.name}
                </div>
                {/* Points bar */}
                <div className="mt-1.5 progress-bar max-w-[160px]">
                  <motion.div
                    className={`progress-bar__fill ${i === 0 ? "progress-bar__fill--top" : ""}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(rider.points / maxPts) * 100}%` }}
                    transition={{ duration: 0.9, delay: i * 0.04 + 0.3, ease: "easeOut" }}
                  />
                </div>
              </div>

              <div className="text-center text-white/40 text-sm hidden sm:block">{rider.nationality}</div>
              <div className="text-center text-white/40 text-sm hidden sm:block">{rider.events}</div>

              <div className="text-right">
                <span className="text-[#14AED8] font-bold text-sm tabular">{rider.points.toLocaleString()}</span>
                <span className="text-white/20 ml-0.5" style={{ fontSize: "10px" }}>pts</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

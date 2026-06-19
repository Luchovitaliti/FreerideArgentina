"use client";

import { motion } from "framer-motion";
import { MapPin, ChevronRight } from "lucide-react";
import { events } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";

const diffColor: Record<string, string> = {
  Pro:        "border-[#E5213E]/40 text-[#E5213E]",
  Challenger: "border-[#14AED8]/40 text-[#14AED8]",
  Qualifier:  "border-[#0075B1]/40 text-[#0075B1]",
  Junior:     "border-[#FBE81F]/30 text-[#FBE81F]",
};

export default function EventsPage() {
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");
  const featured = upcoming[0];

  return (
    <div className="min-h-screen bg-[#202020]">

      {/* Featured hero */}
      {featured && (
        <div className="relative min-h-[72vh] flex items-end overflow-hidden">
          {/* BG */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, #0a101c 0%, #0a1a2e 40%, #0075B1 80%, #14AED8 100%)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#202020] via-[#202020]/40 to-transparent" />

          {/* Grain */}
          <div className="grain absolute inset-0" />

          {/* Mountain SVG silhouette */}
          <svg
            className="absolute bottom-0 left-0 w-full pointer-events-none"
            viewBox="0 0 1440 300"
            fill="none"
            preserveAspectRatio="xMidYMax slice"
          >
            <path
              d="M0 300 L0 200 L160 80 L240 150 L380 40 L480 120 L600 30 L720 100 L840 20 L960 90 L1080 50 L1200 110 L1320 60 L1440 120 L1440 300Z"
              fill="rgba(10,26,46,0.6)"
            />
            <path
              d="M0 300 L0 240 L120 200 L240 220 L360 170 L480 200 L600 160 L720 190 L840 165 L960 185 L1080 170 L1200 190 L1320 175 L1440 195 L1440 300Z"
              fill="rgba(10,26,46,0.8)"
            />
          </svg>

          {/* Content */}
          <div className="relative z-10 max-w-[1280px] mx-auto px-10 lg:px-16 pb-16 pt-[calc(72px+5rem)] w-full">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="status-live">{featured.category.split("·")[0].trim()}</span>
                <span className="text-white/40 font-bold uppercase" style={{ fontSize: "10px", letterSpacing: "0.18em" }}>
                  Próximo Evento · Ronda 1
                </span>
                {featured.resortLogo && (
                  <Image
                    src={featured.resortLogo}
                    alt=""
                    width={120}
                    height={40}
                    className="h-8 w-auto object-contain opacity-70"
                  />
                )}
              </div>

              <h1
                className="text-white font-bold uppercase leading-none mb-4"
                style={{ fontSize: "clamp(3rem, 8vw, 8rem)", letterSpacing: "0.03em" }}
              >
                {featured.name}
              </h1>

              <div className="flex flex-wrap gap-6 text-white/50 mb-8" style={{ fontSize: "13px" }}>
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-[#14AED8]" />
                  {featured.location}, {featured.province}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-[5px] h-[5px] rounded-full bg-[#FBE81F]" />
                  {new Date(featured.date).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" })}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white/30">{featured.elevation} · {featured.vertical} vert.</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-red group">
                  Inscribirse
                  <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link href="/calendar" className="btn-outline-white">
                  Ver Calendario
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Upcoming events */}
      <div className="py-20 bg-[#202020] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16">
          <div className="eyebrow mb-12">
            <span className="t-label text-white/35">Próximos Eventos</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcoming.map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                viewport={{ once: true }}
                className="fa-card overflow-hidden group"
              >
                {/* Visual */}
                <div className="relative h-44 overflow-hidden">
                  <div
                    className="absolute inset-0 group-hover:scale-[1.04] transition-transform duration-500"
                    style={{
                      background: `linear-gradient(145deg, #0a1a2e 0%, ${i % 2 === 0 ? "#0075B1" : "#0d2d4a"} 100%)`,
                    }}
                  />
                  {/* Resort logo centered */}
                  {ev.resortLogo && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image
                        src={ev.resortLogo}
                        alt=""
                        width={140}
                        height={50}
                        className="h-12 w-auto object-contain opacity-40 group-hover:opacity-65 transition-opacity"
                      />
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className={`disc-tag border ${diffColor[ev.difficulty] || "border-white/15 text-white/35"}`}>
                      {ev.difficulty}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 text-white/[0.06] font-bold leading-none" style={{ fontSize: "56px" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3
                    className="text-white font-bold uppercase mb-1 group-hover:text-[#14AED8] transition-colors"
                    style={{ fontSize: "14px", letterSpacing: "0.04em" }}
                  >
                    {ev.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-white/40 mb-3" style={{ fontSize: "12px" }}>
                    <MapPin size={11} className="text-[#14AED8]" />
                    {ev.location}, {ev.province}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#14AED8] font-bold" style={{ fontSize: "12px" }}>
                      {new Date(ev.date).toLocaleDateString("es-AR", { day: "numeric", month: "short" })}
                    </span>
                    <ChevronRight size={14} className="text-white/20 group-hover:text-[#14AED8] transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

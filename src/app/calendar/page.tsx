"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronRight } from "lucide-react";
import Image from "next/image";
import { events, type Event } from "@/lib/data";

const difficultyColor: Record<string, string> = {
  Pro:        "border-[#E5213E]/40 text-[#E5213E]",
  Challenger: "border-[#14AED8]/40 text-[#14AED8]",
  Qualifier:  "border-[#0075B1]/40 text-[#0075B1]",
  Junior:     "border-[#FBE81F]/30 text-[#FBE81F]",
};

function EventRow({ event, index }: { event: Event; index: number }) {
  const date = new Date(event.date);
  const month = date.toLocaleString("es-AR", { month: "short" }).toUpperCase();
  const day = String(date.getDate()).padStart(2, "0");
  const isNext = event.status === "upcoming" && index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className={`group fa-card overflow-hidden ${
        isNext ? "border-l-2 border-l-[#0075B1] bg-[rgba(0,117,177,0.06)]" : ""
      }`}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Date block */}
        <div className="sm:w-24 bg-[#181818] flex flex-row sm:flex-col items-center justify-center px-5 py-4 gap-3 sm:gap-0.5 border-b sm:border-b-0 sm:border-r border-white/[0.06] flex-shrink-0">
          <span className="text-[#14AED8] font-bold uppercase" style={{ fontSize: "10px", letterSpacing: "0.12em" }}>
            {month}
          </span>
          <span className="text-white font-bold leading-none text-3xl tabular">{day}</span>
          {event.endDate && (() => {
            const end = new Date(event.endDate);
            const endDay = String(end.getDate()).padStart(2, "0");
            const endMonth = end.toLocaleString("es-AR", { month: "short" }).toUpperCase();
            return (
              <span className="text-white/25 font-light text-center leading-tight" style={{ fontSize: "10px" }}>
                {endDay !== day ? `– ${endDay} ${endMonth !== month ? endMonth : ""}` : ""}
              </span>
            );
          })()}
        </div>

        {/* Content */}
        <div className="flex-1 px-5 py-4">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`disc-tag border ${difficultyColor[event.difficulty] || "border-white/20 text-white/40"}`}>
              {event.difficulty}
            </span>
            {isNext && <span className="cal-status cal-status--next">Próximo</span>}
            {event.status === "past" && <span className="cal-status cal-status--done">Finalizado</span>}
            {event.status === "upcoming" && !isNext && (
              <span className="cal-status cal-status--open">Confirmado</span>
            )}
          </div>

          <div className="flex items-center gap-4 mb-2">
            <h3
              className="text-white font-bold uppercase group-hover:text-[#14AED8] transition-colors"
              style={{ fontSize: "15px", letterSpacing: "0.04em" }}
            >
              {event.name}
            </h3>
            {event.resortLogo && (
              <Image
                src={event.resortLogo}
                alt=""
                width={80}
                height={28}
                className="h-7 w-auto object-contain opacity-60 group-hover:opacity-90 transition-opacity flex-shrink-0"
              />
            )}
          </div>

          <div className="text-white/35 mb-2" style={{ fontSize: "11px" }}>
            {event.category}
          </div>

          <div className="flex flex-wrap gap-4 text-white/40" style={{ fontSize: "12px" }}>
            <div className="flex items-center gap-1.5">
              <MapPin size={11} className="text-[#14AED8]" />
              <span>{event.location}, {event.province}</span>
            </div>
            <span>{event.elevation} · {event.vertical} vert.</span>
          </div>
        </div>

        {/* Arrow */}
        <div className="hidden sm:flex items-center pr-5">
          <ChevronRight size={16} className="text-white/15 group-hover:text-[#14AED8] transition-colors" />
        </div>
      </div>
    </motion.div>
  );
}

export default function CalendarPage() {
  const [filter, setFilter] = useState<"all" | "upcoming">("all");
  const filtered = filter === "all" ? events : events.filter((e) => e.status === filter);

  const tabs = [
    { key: "all" as const, label: "Temporada 2026", count: events.length },
    { key: "upcoming" as const, label: "Próximos", count: events.filter((e) => e.status === "upcoming").length },
  ];

  return (
    <div className="min-h-screen bg-[#202020]">
      {/* Page hero */}
      <div className="relative pt-[72px] pb-16 bg-[#181818] border-b border-white/[0.06] overflow-hidden">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,117,177,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16 pt-14 relative">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div className="eyebrow">
              <span className="t-label text-white/35">Temporada 2026</span>
            </div>
            <h1 className="t-display text-white">CALENDARIO</h1>
            <p className="text-white/40 font-light mt-4 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              4 eventos · Julio a Septiembre 2026 · Cerro Perito Moreno · Cerro Bayo · Las Leñas · Cerro Martial
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-[72px] z-30 bg-[#202020]/95 backdrop-blur-[16px] border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16">
          <div className="flex gap-2 py-4">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`flex items-center gap-2 px-5 py-2 font-bold uppercase transition-all ${
                  filter === tab.key
                    ? "bg-[#0075B1] text-white"
                    : "text-white/40 border border-white/10 hover:text-white hover:border-white/25"
                }`}
                style={{ fontSize: "11px", letterSpacing: "0.12em" }}
              >
                {tab.label}
                <span
                  className={`px-1.5 py-0.5 text-[9px] font-bold ${
                    filter === tab.key ? "bg-white/20" : "bg-white/8"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Event list */}
      <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-white/25 font-bold uppercase tracking-widest" style={{ fontSize: "12px" }}>
            No hay eventos en esta categoría.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((event, i) => (
              <EventRow key={event.id} event={event} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

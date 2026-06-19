"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

function useCountdown(target: string) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now();
      if (diff <= 0) return;
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return t;
}

export default function FeaturedEventSection() {
  const t = useCountdown("2026-07-30T09:00:00");
  const units = [
    { v: t.d, l: "Días" },
    { v: t.h, l: "Horas" },
    { v: t.m, l: "Min" },
    { v: t.s, l: "Seg" },
  ];

  return (
    <section className="py-20 bg-[#202020] border-b border-white/[0.06] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-10 lg:px-16">

        {/* Section eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-12"
        >
          <span className="t-label text-white/40">Próximo Evento</span>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">

          {/* Event visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Visual block */}
            <div className="relative aspect-[16/9] overflow-hidden mb-6">
              {/* Blue gradient bg */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, #0a1a2e 0%, #01354f 55%, #14AED8 100%)",
                }}
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(24,24,24,0.2)] to-transparent" />
              {/* SVG mountain silhouette */}
              <svg
                className="absolute bottom-0 left-0 w-full h-full"
                viewBox="0 0 800 400"
                preserveAspectRatio="xMidYMax slice"
                fill="none"
              >
                <path
                  d="M0 400 L0 260 L120 140 L180 200 L280 80 L360 160 L440 60 L520 140 L600 90 L680 170 L760 100 L800 140 L800 400Z"
                  fill="rgba(10,26,46,0.7)"
                />
                <path
                  d="M0 400 L0 320 L80 270 L160 300 L240 220 L320 260 L420 180 L500 240 L580 200 L660 250 L740 210 L800 240 L800 400Z"
                  fill="rgba(10,26,46,0.85)"
                />
              </svg>
              {/* RED label */}
              <div className="absolute top-4 left-4 status-live">ADULTO 2★ · JUNIOR 2★</div>
              {/* Resort logo */}
              <div className="absolute bottom-4 left-4">
                <Image
                  src="/ski-resorts/Laderas.svg"
                  alt="Laderas"
                  width={120}
                  height={42}
                  className="h-10 w-auto object-contain opacity-75"
                />
              </div>
              {/* Ghost number */}
              <div
                className="absolute bottom-4 right-4 text-white/[0.06] font-bold leading-none"
                style={{ fontSize: "96px", letterSpacing: "-0.04em" }}
              >
                LADERAS
              </div>
            </div>

            {/* Event title */}
            <div className="mb-2">
              <span className="text-[#14AED8] font-bold uppercase" style={{ fontSize: "11px", letterSpacing: "0.2em" }}>
                Ronda 1 — Temporada 2026
              </span>
            </div>
            <h2
              className="text-white font-bold uppercase leading-none mb-5"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "0.02em" }}
            >
              LADERAS
              <br />
              PERITO MORENO
            </h2>

            {/* Details */}
            <div className="flex flex-col gap-2 border-t border-white/[0.06] pt-5">
              {[
                { Icon: MapPin, label: "Lugar", value: "Laderas, Cerro Perito Moreno — Santa Cruz" },
                { Icon: Calendar, label: "Fecha", value: "30 Julio — 3 Agosto, 2026" },
                { Icon: MapPin, label: "Elev.", value: "2350m · 700m vertical drop" },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 py-2 border-b border-white/[0.05]">
                  <Icon size={14} className="text-[#14AED8] flex-shrink-0" />
                  <span
                    className="text-white/25 font-bold uppercase w-16 flex-shrink-0"
                    style={{ fontSize: "9px", letterSpacing: "0.14em" }}
                  >
                    {label}
                  </span>
                  <span className="text-white/75 text-sm font-light">{value}</span>
                </div>
              ))}
            </div>

            <Link href="/events" className="btn-red mt-6 group inline-flex">
              Ver Detalles
              <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>

          {/* Right — countdown + registration card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            {/* Countdown card */}
            <div className="fa-card p-6">
              <p
                className="text-white/30 font-bold uppercase mb-5"
                style={{ fontSize: "10px", letterSpacing: "0.18em" }}
              >
                Cuenta regresiva
              </p>
              <div className="grid grid-cols-4 gap-2">
                {units.map((u) => (
                  <div key={u.l} className="flex flex-col items-center gap-1.5">
                    <div
                      className="bg-[#181818] border border-white/[0.06] w-full flex items-center justify-center py-3 text-white font-bold tabular"
                      style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", lineHeight: 1 }}
                    >
                      {String(u.v).padStart(2, "0")}
                    </div>
                    <span
                      className="text-white/30 font-bold uppercase"
                      style={{ fontSize: "9px", letterSpacing: "0.14em" }}
                    >
                      {u.l}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Registration card */}
            <div className="fa-card border-l-2 border-l-[#E5213E] p-6">
              <p
                className="text-white/30 font-bold uppercase mb-3"
                style={{ fontSize: "10px", letterSpacing: "0.16em" }}
              >
                Inscripción abierta
              </p>
          
              <Link href="/events" className="btn-red w-full justify-center" style={{ fontSize: "11px" }}>
                Inscribirse Ahora
              </Link>
            </div>

            {/* Format info */}
            <div className="fa-card p-5">
              <p
                className="text-white/30 font-bold uppercase mb-4"
                style={{ fontSize: "10px", letterSpacing: "0.16em" }}
              >
                Formato del Evento
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Categorías", value: "2★" },
                  { label: "Riders", value: "∞" },
                  { label: "Días", value: "3" },
                ].map(({ label, value }) => (
                  <div key={label} className="border border-white/[0.06] p-3">
                    <div
                      className="text-white/25 font-bold uppercase mb-1"
                      style={{ fontSize: "9px", letterSpacing: "0.12em" }}
                    >
                      {label}
                    </div>
                    <div className="text-[#14AED8] font-bold text-xl">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

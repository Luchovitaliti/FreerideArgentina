"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

const seasonEvents = [
  { name: "Laderas Perito Moreno", date: "30 Jul – 3 Ago", status: "next" },
  { name: "Cerro Bayo", date: "5 – 13 Ago", status: "upcoming" },
  { name: "Las Leñas FSA", date: "27 Ago – 4 Sep", status: "upcoming" },
  { name: "Cerro Martial", date: "10 – 14 Sep", status: "upcoming" },
];

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  useEffect(() => {
    const ps: Particle[] = Array.from({ length: 55 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 14,
      duration: 9 + Math.random() * 10,
      size: 0.8 + Math.random() * 1.4,
    }));
    setParticles(ps);
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden grain"
      style={{ height: "100svh", minHeight: "680px" }}
    >
      {/* Background photo — scroll parallax wrapper */}
      <motion.div style={{ scale: bgScale }} className="absolute inset-0">
        {/* Ken Burns zoom on load */}
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 10, ease: "easeOut" }}
        >
          <Image
            src="/header/freeride-header.png"
            alt=""
            fill
            priority
            className="object-cover object-center"
            aria-hidden
          />
        </motion.div>
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#202020]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/15" />
      </motion.div>

      {/* Paper texture overlay */}
      <div className="absolute inset-0 paper-texture" />


      {/* Snow particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="snow-particle"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Bottom fade into page */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#181818] to-transparent pointer-events-none z-10" />

      {/* Main content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 h-full flex flex-col justify-end pb-28 px-8"
      >
        <div className="max-w-[1280px] mx-auto w-full">
          <div className="relative">

            {/* Left — headline */}
            <div>
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-4 mb-5"
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#E5213E] text-white text-[10px] font-bold uppercase tracking-[1.18em]">
                  <span className="w-[5px] h-[5px] rounded-full bg-white animate-[blink_1.8s_ease-in-out_infinite]" />
                  Temporada 2026
                </span>
                <span
                  className="text-white/40 font-bold uppercase"
                  style={{ fontSize: "10px", letterSpacing: ".18em" }}
                >
                  Circuito Oficial
                </span>
              </motion.div>

              {/* Main title — huge stacked display type */}
              <div className="overflow-hidden mb-0,1">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 3.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="text-white/[.12] font-bold uppercase leading-none"
                  style={{
                    fontSize: "clamp(68px, 13vw, 90px)",
                    letterSpacing: "0.04em",
                    WebkitTextStroke: "1px rgba(255,255,255,0.18)",
                  }}
                >
                  FREERIDE
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 4.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  className="text-white font-bold uppercase leading-none"
                  style={{
                    fontSize: "clamp(68px, 13vw, 100px)",
                    letterSpacing: "0.04em",
                  }}
                >
                  ARGENTINA
                </motion.h1>
              </div>




            </div>

            {/* Right — countdown block (absolute) */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 8 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="hidden lg:block absolute bottom-0 right-0"
            >
              <CountdownBlock targetDate="2026-07-30T09:00:00" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Season strip */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/50 border-t border-white/[0.07]">
        <div
          className="flex items-stretch overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {seasonEvents.map((ev, i) => (
            <div
              key={i}
              className={`flex-shrink-0 flex flex-col px-5 py-2.5 gap-1 border-r border-white/[0.07] cursor-pointer transition-colors hover:bg-white/[0.04] ${
                ev.status === "next" ? "bg-[rgba(0,117,177,0.15)]" : ""
              }`}
            >
              <span
                className={`text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap ${
                  ev.status === "next" ? "text-white" : "text-white/50"
                }`}
              >
                {ev.name}
              </span>
              <span className="text-[10px] text-white/30 whitespace-nowrap">{ev.date}</span>
              <span
                className={`self-start w-[6px] h-[6px] rounded-full ${
                  ev.status === "done"
                    ? "bg-white/20"
                    : ev.status === "next"
                    ? "bg-[#FBE81F]"
                    : "bg-[rgba(20,174,216,0.5)]"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute left-8 bottom-24 z-20 flex flex-col items-center gap-2 hidden lg:flex"
      >
        <span className="text-white/25 font-bold uppercase" style={{ fontSize: "9px", letterSpacing: "0.2em" }}>
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#14AED8]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}

/* ── Countdown sub-component ─────────────────────────────── */
function CountdownBlock({ targetDate }: { targetDate: string }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) return;
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { v: time.d, l: "días" },
    { v: time.h, l: "horas" },
    { v: time.m, l: "min" },
    { v: time.s, l: "seg" },
  ];

  return (
    <div className="w-full">
      <p
        className="text-white/30 font-bold uppercase mb-3"
        style={{ fontSize: "9px", letterSpacing: "0.18em" }}
      >
        Próximo evento
      </p>
      <div className="grid grid-cols-4 gap-2">
        {units.map((u, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <span
              className="text-white font-bold tabular leading-none"
              style={{ fontSize: "clamp(1.8rem, 2.5vw, 2.8rem)" }}
            >
              {String(u.v).padStart(2, "0")}
            </span>
            <span
              className="text-white/30 font-bold uppercase"
              style={{ fontSize: "9px", letterSpacing: "0.16em" }}
            >
              {u.l}
            </span>
            {i < 3 && (
              <span
                className="text-white/20 font-bold leading-none absolute mt-[-0.15em]"
                style={{ fontSize: "clamp(2rem, 3vw, 3rem)", marginTop: "-0.2em" }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

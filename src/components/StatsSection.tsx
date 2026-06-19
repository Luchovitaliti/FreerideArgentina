"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 3, suffix: "", label: "Años de Historia", sub: "A r g e n t i n a" },
  { value: 200, suffix: "+", label: "Atletas por Temporada", sub: "De toda el mundo" },
  { value: 6, suffix: "", label: "Eventos Anuales", sub: "Julio a septiembre 2026" },
  { value: 4, suffix: "", label: "Centros de Ski", sub: "Venues de clase mundial" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start: number;
    const dur = 1800;
    const run = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular">
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-[#181818] relative overflow-hidden border-y border-white/[0.06]">
      {/* Cyan accent line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#14AED8]/30 to-transparent" />

      <div className="max-w-[1280px] mx-auto px-10 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
              viewport={{ once: true, margin: "-80px" }}
              className={`text-center py-10 px-6 ${i < 3 ? "border-r border-white/[0.06]" : ""}`}
            >
              <div
                className="text-white font-bold leading-none mb-3 tabular"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)", letterSpacing: "-0.02em" }}
              >
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div
                className="text-white/70 font-bold uppercase mb-1"
                style={{ fontSize: "11px", letterSpacing: "0.16em" }}
              >
                {stat.label}
              </div>
              <div className="text-white/30 font-light" style={{ fontSize: "11px" }}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0075B1]/20 to-transparent" />
    </section>
  );
}

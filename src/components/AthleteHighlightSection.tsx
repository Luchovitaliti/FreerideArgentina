"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, User } from "lucide-react";
import { athletes } from "@/lib/data";

const discColors: Record<string, string> = {
  "Men's Ski":        "border-[#0075B1]/40 text-[#14AED8]",
  "Women's Ski":      "border-[#14AED8]/40 text-[#14AED8]",
  "Men's Snowboard":  "border-white/20 text-white/50",
  "Women's Snowboard":"border-white/20 text-white/50",
  "Junior":           "border-[#FBE81F]/30 text-[#FBE81F]",
};

function AthletePhoto({ athlete, index }: { athlete: { image: string; rank: number; category: string; name: string }; index: number }) {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="relative h-64 overflow-hidden bg-[#181818]">
      {!imgError ? (
        <Image
          src={athlete.image}
          alt={athlete.name}
          fill
          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
          onError={() => setImgError(true)}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(145deg, #0a1a2e 0%, ${index % 2 === 0 ? "#0075B1" : "#0d2d4a"} 100%)` }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <User size={48} className="text-white/[0.07]" />
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#242424]/80 via-transparent to-transparent" />
      <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/10 px-2.5 py-1">
        <span className="text-[#FBE81F] font-bold" style={{ fontSize: "10px" }}>★</span>
        <span className="text-white font-bold text-xs">TOP {athlete.rank}</span>
      </div>
      <div className="absolute top-3 left-3">
        <span className={`disc-tag border ${discColors[athlete.category] || "border-white/20 text-white/40"}`}>
          {athlete.category}
        </span>
      </div>
      <div className="absolute inset-0 bg-[#0075B1]/0 group-hover:bg-[#0075B1]/[0.05] transition-colors duration-300" />
    </div>
  );
}

export default function AthleteHighlightSection() {
  return (
    <section className="py-20 bg-[#181818] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0075B1]/20 to-transparent" />

      <div className="max-w-[1280px] mx-auto px-10 lg:px-16">
        {/* Header */}
        <div className="flex items-end justify-between mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="eyebrow">
              <span className="t-label text-white/40">Atletas</span>
            </div>
            <h2 className="t-h1 text-white leading-none">
              TOP RIDERS
              <br />
              <span className="text-white/20">2025</span>
            </h2>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <Link
              href="/athletes"
              className="hidden sm:flex items-center gap-2 text-[#14AED8] font-bold uppercase hover:gap-3 transition-all"
              style={{ fontSize: "11px", letterSpacing: "0.14em" }}
            >
              Ver todos
              <ChevronRight size={13} />
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {athletes.map((athlete, i) => (
            <motion.div
              key={athlete.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              viewport={{ once: true, margin: "-40px" }}
            >
              <Link href="/athletes" className="fa-card block overflow-hidden group">
                {/* Photo area */}
                <AthletePhoto athlete={athlete} index={i} />


                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-white font-bold text-sm group-hover:text-[#14AED8] transition-colors">
                        {athlete.name}
                      </h3>
                      <p className="text-white/35 mt-0.5" style={{ fontSize: "11px" }}>
                        {athlete.flag} {athlete.nationality} · {athlete.hometown}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-[#14AED8] font-bold text-sm tabular">
                        {athlete.points.toLocaleString()}
                      </div>
                      <div className="text-white/25" style={{ fontSize: "9px", letterSpacing: "0.1em" }}>PTS</div>
                    </div>
                  </div>
                  <p className="text-white/35 line-clamp-2 font-light" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                    {athlete.bio}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile see all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 sm:hidden"
        >
          <Link
            href="/athletes"
            className="inline-flex items-center gap-2 text-[#14AED8] font-bold uppercase"
            style={{ fontSize: "11px", letterSpacing: "0.14em" }}
          >
            Ver todos los atletas
            <ChevronRight size={13} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { newsItems } from "@/lib/data";

const catColor: Record<string, string> = {
  Atletas:  "text-[#14AED8]",
  Noticias: "text-[#FBE81F]",
  Venues:   "text-white/50",
};

export default function NewsSection() {
  return (
    <section className="py-20 bg-[#202020] relative">
      <div className="max-w-[1280px] mx-auto px-10 lg:px-16">
        {/* Header */}
        <div className="flex items-end justify-between mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="eyebrow">
              <span className="t-label text-white/40">Últimas Noticias</span>
            </div>
            <h2 className="t-h1 text-white leading-none">
              NOTICIAS
              <br />
              <span className="text-white/20">&amp; NOVEDADES</span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <Link
              href="/media"
              className="hidden sm:flex items-center gap-2 text-[#14AED8] font-bold uppercase hover:gap-3 transition-all"
              style={{ fontSize: "11px", letterSpacing: "0.14em" }}
            >
              Ver todo <ChevronRight size={13} />
            </Link>
          </motion.div>
        </div>

        {/* Cards grid */}
        <div className="grid lg:grid-cols-5 gap-4">
          {/* Featured */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <Link href="/media" className="fa-card block overflow-hidden group h-full">
              <div className="relative h-60 sm:h-72 overflow-hidden bg-[#181818]">
                <div
                  className="absolute inset-0 group-hover:scale-[1.03] transition-transform duration-500"
                  style={{
                    background: "linear-gradient(145deg, #0a1a2e 0%, #0075B1 55%, #0d2d4a 100%)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242424] via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`font-bold uppercase ${catColor[newsItems[0].category] || "text-white/40"}`}
                    style={{ fontSize: "10px", letterSpacing: "0.16em" }}>
                    {newsItems[0].category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-white font-bold text-lg leading-snug mb-3 group-hover:text-[#14AED8] transition-colors">
                  {newsItems[0].title}
                </h3>
                <p className="text-white/40 text-sm font-light leading-relaxed mb-4 line-clamp-2">
                  {newsItems[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white/25" style={{ fontSize: "11px" }}>
                    <span>{newsItems[0].date}</span>
                    <span>·</span>
                    <span>{newsItems[0].readTime}</span>
                  </div>
                  <ArrowRight size={15} className="text-[#14AED8] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Side articles */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {newsItems.slice(1).map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <Link href="/media" className="fa-card flex gap-4 p-4 overflow-hidden group">
                  <div
                    className="w-20 h-20 flex-shrink-0 overflow-hidden"
                    style={{
                      background: `linear-gradient(145deg, #0a1a2e 0%, ${i % 2 === 0 ? "#0d2d4a" : "#0075B1"} 100%)`,
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <span className={`font-bold uppercase block mb-1 ${catColor[item.category] || "text-white/35"}`}
                      style={{ fontSize: "9px", letterSpacing: "0.14em" }}>
                      {item.category}
                    </span>
                    <h4 className="text-white text-sm font-bold leading-snug mb-2 group-hover:text-[#14AED8] transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 text-white/25" style={{ fontSize: "10px" }}>
                      <span>{item.date}</span>
                      <span>·</span>
                      <span>{item.readTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

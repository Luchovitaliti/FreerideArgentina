"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { sponsors } from "@/lib/data";

const byTier = (tier: string) => sponsors.filter((s) => s.tier === tier);

function SponsorChip({ name, size = "md" }: { name: string; size?: "lg" | "md" | "sm" }) {
  const py = size === "lg" ? "py-5" : size === "md" ? "py-4" : "py-3";
  const fs = size === "lg" ? "text-base" : size === "md" ? "text-sm" : "text-xs";
  return (
    <div
      className={`flex items-center justify-center px-6 ${py} border border-white/[0.08] bg-white/[0.025]
        hover:border-white/[0.15] hover:bg-white/[0.045] transition-all duration-200 cursor-default`}
    >
      <span className={`font-bold uppercase tracking-widest text-white/25 hover:text-white/55 transition-colors ${fs}`}>
        {name}
      </span>
    </div>
  );
}

export default function SponsorsSection() {
  return (
    <section className="py-20 bg-[#181818] border-t border-white/[0.06] relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-10 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-px w-6 bg-[#14AED8]" />
            <span className="t-label text-white/35">Nuestros Sponsors</span>
            <span className="h-px w-6 bg-[#14AED8]" />
          </div>
          <h2 className="t-h2 text-white">PARTNERS &amp; SPONSORS</h2>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="text-center t-label text-white/20 mb-5">Title Sponsor</p>
          <div className="flex justify-center">
            <div className="w-full max-w-xs">
              {byTier("Title").map((s) => <SponsorChip key={s.id} name={s.name} size="lg" />)}
            </div>
          </div>
        </motion.div>

        {/* Gold */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-center t-label text-[#FBE81F]/30 mb-5">Gold Sponsors</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto">
            {byTier("Gold").map((s) => <SponsorChip key={s.id} name={s.name} size="md" />)}
          </div>
        </motion.div>

        {/* Silver */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-center t-label text-white/15 mb-5">Silver Sponsors</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-w-2xl mx-auto">
            {byTier("Silver").map((s) => <SponsorChip key={s.id} name={s.name} size="sm" />)}
          </div>
        </motion.div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-center t-label text-white/15 mb-5">Partners</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto">
            {byTier("Partner").map((s) => <SponsorChip key={s.id} name={s.name} size="sm" />)}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/sponsors" className="btn-outline-white inline-flex">
            Convertirse en Sponsor
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

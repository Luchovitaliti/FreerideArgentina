"use client";

import { motion } from "framer-motion";
import { Mail, ChevronRight } from "lucide-react";
import { sponsors } from "@/lib/data";
import Link from "next/link";

const tiers = [
  {
    key: "Title",
    label: "Title Sponsor",
    description: "Máxima visibilidad y asociación de marca. Naming rights y presencia en todos los eventos.",
    accentColor: "#FBE81F",
    borderAccent: "border-[#FBE81F]/25",
    bgAccent: "bg-[rgba(251,232,31,0.04)]",
  },
  {
    key: "Gold",
    label: "Gold Sponsors",
    description: "Presencia destacada en todos los eventos del circuito y plataformas digitales.",
    accentColor: "#14AED8",
    borderAccent: "border-[#14AED8]/20",
    bgAccent: "bg-[rgba(20,174,216,0.03)]",
  },
  {
    key: "Silver",
    label: "Silver Sponsors",
    description: "Visibilidad en eventos seleccionados y materiales de comunicación.",
    accentColor: "#0075B1",
    borderAccent: "border-[#0075B1]/20",
    bgAccent: "bg-transparent",
  },
  {
    key: "Partner",
    label: "Partners",
    description: "Asociación institucional y soporte logístico al circuito.",
    accentColor: "rgba(255,255,255,0.2)",
    borderAccent: "border-white/10",
    bgAccent: "bg-transparent",
  },
];

const packages = [
  {
    name: "TITLE",
    price: "Consultar",
    color: "border-[#FBE81F]/40",
    accent: "text-[#FBE81F]",
    features: [
      "Naming rights del circuito",
      "Logo en todos los eventos",
      "Spots en transmisión en vivo",
      "Activación in-situ",
      "Contenido en RRSS exclusivo",
      "Informe de impacto media",
    ],
  },
  {
    name: "GOLD",
    price: "Consultar",
    color: "border-[#14AED8]/40",
    accent: "text-[#14AED8]",
    features: [
      "Logo destacado en eventos",
      "Banners y señalética",
      "Mención en comunicados",
      "Contenido en RRSS",
      "Entradas VIP (x6)",
    ],
  },
  {
    name: "SILVER",
    price: "Consultar",
    color: "border-[#0075B1]/30",
    accent: "text-[#0075B1]",
    features: [
      "Logo en materiales",
      "Mención digital",
      "Entradas VIP (x2)",
    ],
  },
];

export default function SponsorsPage() {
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
              <span className="t-label text-white/35">Partners Oficiales</span>
            </div>
            <h1 className="t-display text-white">SPONSORS</h1>
            <p className="text-white/40 font-light mt-4 max-w-xl" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              Marcas que hacen posible la competencia de freeride más importante de Sudamérica.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Sponsor tiers */}
      <div className="py-20">
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16">
          {tiers.map((tier, ti) => {
            const tierSponsors = sponsors.filter((s) => s.tier === tier.key);
            if (!tierSponsors.length) return null;
            return (
              <motion.div
                key={tier.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: ti * 0.08 }}
                viewport={{ once: true }}
                className="mb-16"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span
                    className="w-2 h-2 flex-shrink-0"
                    style={{ background: tier.accentColor }}
                  />
                  <h2
                    className="font-bold uppercase"
                    style={{ fontSize: "11px", letterSpacing: "0.2em", color: tier.accentColor }}
                  >
                    {tier.label}
                  </h2>
                  <span className="flex-1 h-px bg-white/[0.06]" />
                </div>
                <p className="text-white/35 font-light mb-8 max-w-md" style={{ fontSize: "13px" }}>
                  {tier.description}
                </p>
                <div
                  className={`grid gap-3 ${
                    tier.key === "Title"
                      ? "grid-cols-1 max-w-xs"
                      : tier.key === "Gold"
                      ? "grid-cols-2 sm:grid-cols-3 max-w-lg"
                      : "grid-cols-3 sm:grid-cols-4 lg:grid-cols-5"
                  }`}
                >
                  {tierSponsors.map((s) => (
                    <div
                      key={s.id}
                      className={`fa-card ${tier.bgAccent} ${tier.borderAccent} flex items-center justify-center py-5 px-6`}
                    >
                      <span
                        className="font-bold uppercase tracking-widest text-white/25 hover:text-white/55 transition-colors"
                        style={{ fontSize: tier.key === "Title" ? "15px" : "12px" }}
                      >
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Packages */}
      <div className="py-20 bg-[#181818] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-10 lg:px-16">
          <div className="eyebrow mb-12">
            <span className="t-label text-white/35">Convertirse en Sponsor</span>
          </div>
          <h2 className="t-h2 text-white mb-14">PAQUETES DISPONIBLES</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className={`fa-card ${pkg.color} p-6`}
              >
                <h3 className={`font-bold text-2xl mb-1 ${pkg.accent}`}>{pkg.name}</h3>
                <p className="text-white/25 font-bold uppercase mb-6" style={{ fontSize: "10px", letterSpacing: "0.16em" }}>
                  {pkg.price}
                </p>
                <ul className="flex flex-col gap-3">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-white/55 font-light" style={{ fontSize: "13px" }}>
                      <span className={`mt-1.5 w-1 h-1 flex-shrink-0 rounded-full ${pkg.accent} bg-current`} />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div
            className="relative p-8 overflow-hidden paper-texture"
            style={{ background: "#E5213E" }}
          >
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <p className="text-white/70 font-bold uppercase mb-2" style={{ fontSize: "10px", letterSpacing: "0.18em" }}>
                  ¿Interesado en patrocinar?
                </p>
                <h3 className="text-white font-bold uppercase leading-none" style={{ fontSize: "clamp(1.25rem, 3vw, 2rem)", letterSpacing: "0.03em" }}>
                  HABLEMOS DE TU MARCA
                </h3>
                <p className="text-white/65 font-light mt-2" style={{ fontSize: "13px" }}>
                  Conectá tu marca con la mejor comunidad de montaña de Sudamérica.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#E5213E] font-bold uppercase hover:bg-[#FBE81F] transition-colors"
                  style={{ fontSize: "11px", letterSpacing: "0.14em" }}
                >
                  <Mail size={14} />
                  Contactar
                </Link>
                <a
                  href="mailto:sponsors@freerideargentina.com"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border-[1.5px] border-white/40 text-white font-bold uppercase hover:border-white hover:bg-white/10 transition-all"
                  style={{ fontSize: "11px", letterSpacing: "0.14em" }}
                >
                  <ChevronRight size={14} />
                  Ver Media Kit
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

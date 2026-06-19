"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  { icon: Mail,  label: "Email",    value: "info@freerideargentina.com", sub: "Respondemos en 24 horas" },
  { icon: Phone, label: "Teléfono", value: "+54 294 412 3456",           sub: "Lunes a viernes 9–18h" },
  { icon: MapPin,label: "Sede",     value: "Bariloche, Río Negro",       sub: "Argentina, Patagonia" },
];

const subjects = [
  "Inscripción de Atleta",
  "Propuesta de Sponsor",
  "Prensa y Media",
  "Venues y Locaciones",
  "Voluntariado",
  "Otro",
];

const inputCls = `w-full bg-[#242424] border border-white/[0.9] text-white text-sm px-4 py-3
  focus:outline-none focus:border-[#0075B1]/60 placeholder:text-white/20 transition-colors`;

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: subjects[0], message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1100));
    setLoading(false);
    setSent(true);
  };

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
              <span className="t-label text-white/35">Contacto</span>
            </div>
            <h1 className="t-display text-white">CONTACTO</h1>
            <p className="text-white/40 font-light mt-4 max-w-lg" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              ¿Querés participar, sponsorear o colaborar con Freeride Argentina? Escribinos.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-16">
        <div className="grid lg:grid-cols-5 gap-10">

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div key={info.label} className="fa-card flex gap-4 p-5">
                  <div
                    className="w-9 h-9 flex items-center justify-center flex-shrink-0 bg-[rgba(0,117,177,0.12)]"
                  >
                    <Icon size={16} className="text-[#14AED8]" />
                  </div>
                  <div>
                    <div className="text-white/25 font-bold uppercase mb-0.5" style={{ fontSize: "9px", letterSpacing: "0.16em" }}>
                      {info.label}
                    </div>
                    <div className="text-white font-bold text-sm">{info.value}</div>
                    <div className="text-white/30 font-light" style={{ fontSize: "11px" }}>{info.sub}</div>
                  </div>
                </div>
              );
            })}

            {/* Socials */}
            <div className="mt-2">
              <p className="text-white/20 font-bold uppercase mb-3" style={{ fontSize: "9px", letterSpacing: "0.18em" }}>
                Redes Sociales
              </p>
              <div className="flex flex-col gap-2">
                {[
                { label: "INSTAGRAM", href: "https://www.instagram.com/freerideargentina/" },
                { label: "YOUTUBE", href: "https://www.youtube.com/@ArgentinaFreeride" },
                { label: "FACEBOOK", href: "https://www.facebook.com/profile.php?id=61556523862657" },
              ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/35 hover:text-white font-bold uppercase transition-colors"
                    style={{ fontSize: "11px", letterSpacing: "0.12em" }}
                  >
                    <span className="w-1 h-1 rounded-full bg-current" />
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="fa-card p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <CheckCircle size={52} className="text-[#14AED8] mx-auto mb-5" />
                  <h3 className="text-white font-bold uppercase mb-3" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "0.06em" }}>
                    ¡MENSAJE ENVIADO!
                  </h3>
                  <p className="text-white/40 font-light" style={{ fontSize: "14px" }}>
                    Te responderemos en menos de 24 horas.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", subject: subjects[0], message: "" }); }}
                    className="btn-outline-white mt-8"
                  >
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h2 className="text-white font-bold uppercase mb-3" style={{ fontSize: "clamp(1.2rem, 2vw, 1.5rem)", letterSpacing: "0.08em" }}>
                    ENVIAR MENSAJE
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-white/30 font-bold uppercase block mb-2" style={{ fontSize: "9px", letterSpacing: "0.16em" }}>
                        Nombre *
                      </label>
                      <input
                        type="text" required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Tu nombre completo"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="text-white/30 font-bold uppercase block mb-2" style={{ fontSize: "9px", letterSpacing: "0.16em" }}>
                        Email *
                      </label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="tu@email.com"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-white/30 font-bold uppercase block mb-2" style={{ fontSize: "9px", letterSpacing: "0.16em" }}>
                      Asunto *
                    </label>
                    <select
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className={`${inputCls} appearance-none cursor-pointer`}
                    >
                      {subjects.map((s) => (
                        <option key={s} value={s} className="bg-[#242424]">{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-white/30 font-bold uppercase block mb-2" style={{ fontSize: "9px", letterSpacing: "0.16em" }}>
                      Mensaje *
                    </label>
                    <textarea
                      required rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Contanos en qué podemos ayudarte..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-red w-full justify-center disabled:opacity-50 mt-2"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={14} />
                        Enviar Mensaje
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

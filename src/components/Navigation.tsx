"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu } from "lucide-react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/calendar", label: "Calendario" },
  { href: "/events", label: "Eventos" },
  { href: "/media", label: "Media" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/contact", label: "Contacto" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setIsScrolled(y > 60);
    setIsHidden(y > lastScrollY && y > 120);
    setLastScrollY(y);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isHidden ? -80 : 0 }}
        transition={{ duration: 0.28, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-300 ${
          isScrolled
            ? "bg-[rgba(18,18,18,0.96)] backdrop-blur-[16px] border-b border-white/[0.07]"
            : "bg-transparent"
        }`}
      >
        <div className="w-full max-w-[1280px] mx-auto px-12 flex items-center justify-between">

          {/* Logo — small mountain mark + wordmark */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
            <Image
              src="/logos/logo-color-small.png"
              alt="FA"
              width={32}
              height={48}
              className="h-9 w-auto object-contain"
              priority
            />
            <div className="leading-none">
              <span
                className="block text-white font-bold uppercase"
                style={{ fontSize: "13px", letterSpacing: "0.12em" }}
              >
                FREERIDE
              </span>
              <span
                className="block text-white/50 font-bold uppercase"
                style={{ fontSize: "10px", letterSpacing: "0.22em" }}
              >
                ARGENTINA
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors duration-150 ${
                    active ? "text-white" : "text-white/55 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[2px] bg-[#E5213E] transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/events"
              className="hidden lg:inline-flex btn-red text-[11px] tracking-[0.14em]"
              style={{ padding: "10px 24px" }}
            >
              Inscribirse
            </Link>
            <button
              className="lg:hidden p-2 text-white/70 hover:text-white transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-[rgba(14,14,14,0.98)] backdrop-blur-[20px] z-50 lg:hidden border-l border-white/[0.07] flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
                <Image
                  src="/logos/logo-color-small.png"
                  alt="FA"
                  width={26}
                  height={40}
                  className="h-8 w-auto"
                />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-white/50 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer links */}
              <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const active = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        className={`block px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] transition-colors ${
                          active
                            ? "text-white border-l-2 border-[#E5213E] pl-3"
                            : "text-white/50 hover:text-white"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="p-6 border-t border-white/[0.07]">
                <Link
                  href="/events"
                  className="btn-red w-full justify-center text-[11px]"
                  style={{ padding: "12px 24px" }}
                >
                  Inscribirse
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

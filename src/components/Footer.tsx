import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  competencia: [
    { href: "/calendar", label: "Calendario" },
    { href: "/events", label: "Eventos" },
    { href: "/rankings", label: "Rankings" },
    { href: "/athletes", label: "Atletas" },
  ],
  recursos: [
    { href: "/media", label: "Galería Media" },
    { href: "/sponsors", label: "Sponsors" },
    { href: "/contact", label: "Contacto" },
  ],
  legal: [
    { href: "#", label: "Términos" },
    { href: "#", label: "Privacidad" },
    { href: "#", label: "Prensa" },
  ],
};

const socialLinks = [
  { label: "INSTAGRAM", href: "https://www.instagram.com/freerideargentina/" },
  { label: "YOUTUBE", href: "https://www.youtube.com/@ArgentinaFreeride" },
  { label: "FACEBOOK", href: "https://www.facebook.com/profile.php?id=61556523862657" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] border-t border-white/[0.05]">
      <div className="max-w-[1280px] mx-auto px-10 lg:px-16 py-14">
        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-12 lg:gap-16 items-start mb-10 pb-10 border-b border-white/[0.05]">

          {/* Brand */}
          <div>
            <Link href="/" className="block mb-4">
              <Image
                src="/logos/logo-blanco-small.png"
                alt="Freeride Argentina"
                width={52}
                height={80}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p
              className="text-white/20 font-light leading-relaxed max-w-[200px]"
              style={{ fontSize: "12px" }}
            >
              La competencia de freeride más prestigiosa de Sudamérica. Desde 2009.
            </p>
          </div>

          {/* Nav columns */}
          <nav className="flex gap-10 lg:gap-16 flex-wrap justify-start lg:justify-center">
            {[
              { title: "Competencia", links: footerLinks.competencia },
              { title: "Recursos", links: footerLinks.recursos },
              { title: "Legal", links: footerLinks.legal },
            ].map((col) => (
              <div key={col.title}>
                <p
                  className="text-white/20 font-bold uppercase mb-4"
                  style={{ fontSize: "10px", letterSpacing: "0.18em" }}
                >
                  {col.title}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/40 font-light text-sm hover:text-white transition-colors duration-150"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Social */}
          <div className="flex flex-col gap-3 lg:items-end">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/30 hover:text-white font-bold uppercase transition-colors duration-150 flex items-center gap-2"
                style={{ fontSize: "11px", letterSpacing: "0.12em" }}
              >
                <span className="w-1 h-1 rounded-full bg-current opacity-60" />
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-white/15 font-light" style={{ fontSize: "11px" }}>
            © {new Date().getFullYear()} Freeride Argentina. Todos los derechos reservados.
          </p>
          <p className="text-white/15 font-light" style={{ fontSize: "11px" }}>
            Powered by{" "}
            <span className="text-[#14AED8]/60">Freeride World Tour</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

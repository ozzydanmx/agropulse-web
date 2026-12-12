import { useEffect, useState } from "react";
import { siteConfig } from "../config/siteConfig";
import { IconArrowRight, IconExternal, IconMenu, IconX } from "./Icons";

const NAV_LINKS = [
  { href: "#producto", label: "La app" },
  { href: "#equipo", label: "Para tu equipo" },
  { href: "#inocuidad", label: "Inocuidad SRRC" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#preguntas", label: "Preguntas" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF9F6]/88 backdrop-blur-xl border-b border-[#11221B]/8 py-3 shadow-[0_6px_28px_-14px_rgba(17,34,27,0.12)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Marca */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="AgroPulse Inicio"
        >
          <img
            src="/icon-192.png"
            alt="Logo de AgroPulse, software de gestión agrícola"
            width={36}
            height={36}
            decoding="async"
            className="w-9 h-9 rounded-xl shadow-xs ring-1 ring-[#11221B]/10 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block text-[17px] font-extrabold tracking-tight text-[#11221B]">
              {siteConfig.brand.name}
            </span>
            <span className="hidden sm:block text-[10px] font-semibold tracking-wide text-[#52635B]">
              {siteConfig.brand.tagline}
            </span>
          </div>
        </a>

        {/* Navegación Desktop */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[#374840] hover:text-[#0D7A52] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Acciones Desktop */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={siteConfig.links.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-semibold text-[#11221B] hover:bg-[#11221B]/6 transition-colors"
          >
            Iniciar sesión
            <IconExternal className="w-3.5 h-3.5 opacity-60" />
          </a>
          <a
            href="#contratar"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#11221B] hover:bg-[#0D7A52] text-[#FAF9F6] text-[13px] font-semibold shadow-sm transition-all duration-300 active:scale-[0.98]"
          >
            Contratar
            <IconArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#11221B]/12 bg-white/80 text-[#11221B]"
        >
          {menuOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
        </button>
      </div>

      {/* Menú móvil desplegable */}
      {menuOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-3xl bg-white/96 backdrop-blur-xl border border-[#11221B]/10 shadow-xl p-5 space-y-4">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-[15px] font-semibold text-[#11221B] hover:bg-[#F3EFE7] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#11221B]/10 flex flex-col gap-2.5">
            <a
              href={siteConfig.links.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl border border-[#11221B]/15 text-sm font-semibold text-[#11221B]"
            >
              Ir a la App (Iniciar sesión)
              <IconExternal className="w-4 h-4 opacity-65" />
            </a>
            <a
              href="#contratar"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#0D7A52] text-white text-sm font-bold shadow-sm"
            >
              Contratar servicio
              <IconArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

import { siteConfig } from "../config/siteConfig";
import { IconArrowRight, IconCheck, IconExternal } from "./Icons";

const HIGHLIGHTS = [
  "Modo Offline real (captura sin señal)",
  "31 formatos oficiales SENASICA / SRRC",
  "Mock Recall en < 1 segundo",
];

export default function HeroSection() {
  return (
    <section id="inicio" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      {/* Resplandor orgánico sutil de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-12%] w-[520px] h-[520px] rounded-full bg-emerald-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-[380px] h-[380px] rounded-full bg-amber-100/60 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna de mensaje humano y claro */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#11221B]/10 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#0D7A52]" />
              <span className="text-xs font-semibold text-[#2C3A33]">
                Software agrícola para invernaderos, riego y campo en México
              </span>
            </div>

            <h1 className="text-[40px] sm:text-[54px] lg:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#11221B]">
              El pulso real de tu agrícola,{" "}
              <span className="font-serif-editorial italic font-normal text-[#0D7A52] tracking-normal">
                sin papeleo
              </span>{" "}
              y en manos de tu equipo.
            </h1>

            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[#52635B] max-w-xl">
              Deja atrás libretas perdidas, fotos en grupos de WhatsApp y hojas de Excel que nadie alcanza a
              cerrar. Con <strong className="font-semibold text-[#11221B]">AgroPulse</strong> tu personal
              captura riego, clima, cosecha, empaque, bodegas e inocuidad desde el celular —incluso sin señal—,
              y tú ves toda tu operación, pronóstico de 7 días y auditorías al instante.
            </p>

            {/* Acciones principales */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contratar"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0D7A52] hover:bg-[#0A6443] text-white text-[14.5px] font-bold shadow-[0_12px_28px_-10px_rgba(13,122,82,0.55)] transition-all duration-300 active:scale-[0.98]"
              >
                Contratar AgroPulse
                <IconArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#producto"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F3EFE7] border border-[#11221B]/12 text-[#11221B] text-[14.5px] font-semibold transition-colors"
              >
                Ver la app por dentro
              </a>
            </div>

            {/* Acceso rápido a clientes actuales */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#52635B]">
              {HIGHLIGHTS.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 font-medium">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-100 text-[#0D7A52]">
                    <IconCheck className="w-2.5 h-2.5" />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Columna visual: fotografía editorial cálida + tarjeta flotante discreta */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[32px] overflow-hidden shadow-[0_28px_70px_-24px_rgba(17,34,27,0.28)] ring-1 ring-[#11221B]/10 bg-[#E8E2D5]">
              <picture>
                <source srcSet="/images/hero-campo.webp" type="image/webp" />
                <img
                  src="/images/hero-campo.jpg"
                  alt="Coordinador agrícola revisando control de riego, invernadero y cosecha en su celular con el software agrícola AgroPulse"
                  width={1376}
                  height={768}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-[360px] sm:h-[460px] lg:h-[510px] object-cover object-center"
                />
              </picture>
              {/* Gradiente inferior muy suave para legibilidad */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#11221B]/55 via-[#11221B]/15 to-transparent"
              />

              {/* Micro-resumen vivo sobre la foto (humano y aterrizado) */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="animate-soft-float bg-white/92 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 shadow-lg border border-white/80 max-w-xs">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D7A52]">
                      Resumen de hoy · En vivo
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#0D7A52]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Al día
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-3 text-left">
                    <div>
                      <p className="text-[10px] text-[#52635B] font-medium">Cosecha</p>
                      <p className="text-[15px] font-extrabold text-[#11221B]">1,444 jv</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#52635B] font-medium">Coeficiente</p>
                      <p className="text-[15px] font-extrabold text-[#11221B]">1.24</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#52635B] font-medium">SRRC R-*</p>
                      <p className="text-[15px] font-extrabold text-[#0D7A52]">100%</p>
                    </div>
                  </div>
                </div>

                <a
                  href={siteConfig.links.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#11221B]/82 hover:bg-[#11221B] backdrop-blur-md text-white text-xs font-semibold transition-colors"
                >
                  Abrir plataforma
                  <IconExternal className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Franja de indicadores reales y sobrios */}
        <div className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-[#11221B]/10">
          {[
            { value: "31 formatos", label: "Checklists oficiales SENASICA / SRRC v3.1, NOM vigentes y POE 12.4" },
            { value: "< 1 segundo", label: "Simulacro de Retiro (Mock Recall) con balance de masa listo para auditar" },
            { value: "Modo Offline", label: "Captura sin señal en invernaderos y campo con sincronización automática" },
            { value: "7 días + GPS", label: "Pronóstico climático por rancho con alertas de helada, lluvia, calor y viento" },
          ].map((stat) => (
            <div key={stat.value} className="space-y-1">
              <p className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#11221B]">
                {stat.value}
              </p>
              <p className="text-[13px] leading-snug text-[#52635B]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { IconChart, IconCheck, IconDroplet, IconFileSpreadsheet, IconPackage } from "./Icons";

const MODULES = [
  {
    id: "analisis",
    tab: "Análisis y Pronóstico",
    eyebrow: "Panorama ejecutivo al instante",
    title: "Decide con datos reales de hoy, pronóstico 7 días e históricos comparados.",
    description:
      "Filtra en segundos por sucursal, cubierta (invernadero o casa sombra), nave o periodo. AgroPulse cruza cosecha, empaque, drenaje, VPD, pronóstico climático por GPS y proyección híbrida a 14 y 21 días.",
    bullets: [
      "Pronóstico 7 días por coordenada GPS (Open-Meteo) con alertas de helada, lluvia, calor y viento.",
      "Proyección híbrida de cosecha (14 y 21 días) calibrada con tus ciclos históricos y GDD.",
      "Control formal de Temporadas: cierra ciclos con bloqueo operativo y descarga su Excel de cierre (5 hojas).",
    ],
    image: "/images/app/analisis.png",
    imageWidth: 538,
    imageHeight: 950,
    caption: "Tablero principal de Análisis y Pronóstico climático 7 días en AgroPulse",
    Icon: IconChart,
  },
  {
    id: "riego",
    tab: "Riego, Recetas y Clima",
    eyebrow: "Precisión sin complicar al regador",
    title: "Clona recetas, intercala naves A↔B y mide drenaje y fertilizante en kg/L.",
    description:
      "Programa recetas para varias naves o en rotación intercalada por días en 1 clic. Tus encargados capturan riego, CE, pH, drenaje y clima desde el celular —incluso sin señal— con botón de ayuda (?) en cada indicador.",
    bullets: [
      "Clonación de receta en 1 clic, selección multi-nave y rotación intercalada (ej. Naves 1-2 hoy, 3-4 mañana).",
      "Cálculo automático de % drenaje, ΔCE, litros por kilo y consumo real de fertilizante en kg/L.",
      "Microclima multi-horario con VPD, radiación y Grados-Día acumulados (GDD).",
    ],
    image: "/images/app/riego.png",
    imageWidth: 632,
    imageHeight: 871,
    caption: "Captura móvil de control de riego, recetas y fertirriego en invernaderos",
    Icon: IconDroplet,
  },
  {
    id: "empaque",
    tab: "Cosecha y Empaque",
    eyebrow: "Del corte en surco a la caja empacada",
    title: "Control exacto de javas, calidades 1ª y 2ª, tamaños y coeficiente diario.",
    description:
      "Lleva el pulso de cada viaje de corte con autocierre de horarios, captura el empaque por calibre (JB, XL, L, M, S) con sumador vivo y obtén el coeficiente confidencial exclusivo para coordinación.",
    bullets: [
      "Sumador automático de cajas por calidad y tamaño mientras capturas en línea.",
      "Control de 3ª / rezaga en javas y kilos, más formato oficial R-13.1 (BPCo Cosecha).",
      "Modo Offline real: si baja la señal en campo o empaque, se guarda en el teléfono y se sube solo.",
    ],
    image: "/images/app/empaque.png",
    imageWidth: 632,
    imageHeight: 871,
    caption: "Pantalla móvil de captura de cosecha y empaque agrícola por calidad y calibres",
    Icon: IconPackage,
  },
  {
    id: "inocuidad",
    tab: "Inocuidad y Mock Recall",
    eyebrow: "31 formatos SRRC y auditoría en 1 clic",
    title: "Cumplimiento SENASICA v3.1, Visto Bueno y Simulacro de Retiro en < 1 seg.",
    description:
      "Supervisa los 31 formatos oficiales SENASICA / SRRC vigentes con responsables asignados, estampa firma digital de Visto Bueno y ejecuta un Simulacro de Retiro (Mock Recall) completo en un solo clic.",
    bullets: [
      "31 formatos oficiales R-* actualizados (SRRC v3.1, NOM-127, NOM-003-STPS, NOM-251 y POE 12.4).",
      "Simulacro de Retiro (Mock Recall) en < 1 segundo con Balance de Masa, riegos previos (-7 días) y formatos R-*.",
      "8 paquetes de reportes en Excel con fórmulas vivas y PDF imprimible con 3 líneas de firma.",
    ],
    image: "/images/app/inocuidad.png",
    imageWidth: 538,
    imageHeight: 950,
    caption: "Tablero de seguimiento de inocuidad agrícola SENASICA SRRC y Mock Recall",
    Icon: IconFileSpreadsheet,
  },
];

export default function InteractiveShowcase() {
  const [activeId, setActiveId] = useState("analisis");
  const [sectionRef, visible] = useReveal();
  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];

  return (
    <section id="producto" ref={sectionRef} className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Encabezado de sección */}
        <div className={`max-w-2xl space-y-3 reveal ${visible ? "is-visible" : ""}`}>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D7A52]">
            Conoce la plataforma
          </p>
          <h2 className="text-3xl sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#11221B]">
            Todo lo que pasa en tu campo,{" "}
            <span className="font-serif-editorial italic font-normal text-[#0D7A52]">
              claro en una pantalla.
            </span>
          </h2>
          <p className="text-[15.5px] leading-relaxed text-[#52635B]">
            Diseñada primero para el celular —donde realmente ocurre el trabajo— y perfectamente fluida en
            computadora para coordinación y dirección.
          </p>
        </div>

        {/* Selector de pestañas limpio */}
        <div
          className={`mt-9 flex items-center gap-2 overflow-x-auto pb-2 reveal reveal-delay-1 ${
            visible ? "is-visible" : ""
          }`}
          role="tablist"
          aria-label="Módulos de AgroPulse"
        >
          {MODULES.map((mod) => {
            const Icon = mod.Icon;
            const isSelected = mod.id === activeId;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(mod.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13.5px] font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[#11221B] text-[#FAF9F6] shadow-sm"
                    : "bg-white text-[#374840] border border-[#11221B]/10 hover:border-[#0D7A52]/40 hover:text-[#0D7A52]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {mod.tab}
              </button>
            );
          })}
        </div>

        {/* Tarjeta interactiva principal */}
        <div
          className={`mt-6 rounded-[32px] bg-white border border-[#11221B]/8 shadow-[0_24px_60px_-30px_rgba(17,34,27,0.16)] p-6 sm:p-10 lg:p-12 reveal reveal-delay-2 ${
            visible ? "is-visible" : ""
          }`}
        >
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Explicación humana del módulo */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#C86D3B]">
                {active.eyebrow}
              </span>
              <h3 className="text-2xl sm:text-[30px] font-extrabold tracking-tight leading-tight text-[#11221B]">
                {active.title}
              </h3>
              <p className="text-[15.5px] leading-relaxed text-[#52635B]">{active.description}</p>

              <ul className="space-y-3 pt-2">
                {active.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-[14.5px] text-[#2C3A33]">
                    <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 text-[#0D7A52] shrink-0">
                      <IconCheck className="w-3 h-3" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Captura real de AgroPulse dentro de marco de teléfono minimalista */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[320px]">
                {/* Halo suave */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-[44px] bg-gradient-to-tr from-emerald-100/80 via-[#F3EFE7] to-amber-100/60 blur-2xl opacity-80"
                />
                <div className="relative rounded-[38px] bg-[#11221B] p-2.5 shadow-[0_28px_60px_-18px_rgba(17,34,27,0.4)] ring-1 ring-black/10">
                  <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-white/15" />
                  <div className="rounded-[28px] overflow-hidden bg-white">
                    <img
                      key={active.id}
                      src={active.image}
                      alt={active.caption}
                      width={active.imageWidth}
                      height={active.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block transition-opacity duration-300"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs font-medium text-[#6B7B73]">{active.caption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

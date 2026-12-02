import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { IconChart, IconCheck, IconDroplet, IconFileSpreadsheet, IconPackage } from "./Icons";

const MODULES = [
  {
    id: "analisis",
    tab: "Análisis y Proyección",
    eyebrow: "Panorama ejecutivo al instante",
    title: "Decide con datos reales de hoy, comparados contra tus ciclos históricos.",
    description:
      "Filtra en segundos por sucursal, tipo de cubierta (invernadero o casa sombra), nave o periodo. AgroPulse cruza tu cosecha real, empaque, drenaje, VPD y proyección a 14 y 21 días para anticipar cuellos de botella.",
    bullets: [
      "Comparativa automática contra tus cosechas históricas de años anteriores.",
      "Proyección de kilos a 14 y 21 días para planear transporte, cajas y venta.",
      "Semáforo agronómico que detecta estrés por VPD, drenaje o ΔCE.",
    ],
    image: "/images/app/analisis.png",
    caption: "Tablero principal de Análisis en AgroPulse",
    Icon: IconChart,
  },
  {
    id: "riego",
    tab: "Riego y Clima",
    eyebrow: "Precisión sin complicar al regador",
    title: "Recetas de fertirriego, pulsos y drenaje medidos en cada bloque.",
    description:
      "Tus encargados registran hora de inicio, fin, volumen aplicado, drenaje, CE y pH de entrada y salida en cuestión de segundos. También pueden registrar varios eventos al día sin sobrescribir turnos.",
    bullets: [
      "Cálculo automático de % de drenaje, ΔCE y litros por kilo producido.",
      "Control de recetas de fertilización y seguimiento real vs. programado.",
      "Registro climático con VPD, radiación y grados-día acumulados (GDD).",
    ],
    image: "/images/app/riego.png",
    caption: "Captura móvil de Riego y Fertirriego",
    Icon: IconDroplet,
  },
  {
    id: "empaque",
    tab: "Cosecha y Empaque",
    eyebrow: "Del corte en surco a la caja empacada",
    title: "Control exacto de javas, calidades 1ª y 2ª, tamaños y coeficiente diario.",
    description:
      "Lleva el pulso de cada viaje de corte con hora de inicio/fin en tiempo real y captura el empaque por calibre (JB, XL, L, M, S) con sumador vivo y coeficiente automático contra lo cosechado.",
    bullets: [
      "Sumador automático de cajas por calidad y tamaño mientras capturas.",
      "Control de 3ª / rezaga en javas y kilos para reducir merma invisible.",
      "Operaciones en curso respaldadas en servidor: si cambia de turno o cierra la app, nada se pierde.",
    ],
    image: "/images/app/empaque.png",
    caption: "Captura de Empaque por calidad y calibres",
    Icon: IconPackage,
  },
  {
    id: "historicos",
    tab: "Reportes e Históricos",
    eyebrow: "Información lista para dirección y clientes",
    title: "Reportes mensuales de producción en Excel con fórmulas vivas y PDF.",
    description:
      "Importa tus historiales de ciclos anteriores desde Excel sin crear sucursales duplicadas y descarga reportes mensuales listos para junta: día por día, total de mes, acumulado anual y coeficiente.",
    bullets: [
      "Formato oficial mensual por día: 1ª, 2ª, calibres, producción total y coeficiente.",
      "Hojas encadenadas en Excel con fórmulas vivas y versión PDF horizontal lista para imprimir.",
      "Importación segura de históricos de temporadas pasadas como referencia de rendimiento.",
    ],
    image: "/images/app/historicos.png",
    caption: "Comparativa de ciclos e históricos en AgroPulse",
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

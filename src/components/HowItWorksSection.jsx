import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { IconChevronDown, IconSmartphone } from "./Icons";

const STEPS = [
  {
    num: "01",
    title: "Activamos tu cuenta 100% remoto",
    description:
      "Sin traslados ni instalaciones físicas. Damos de alta tus sucursales, naves o bloques reales, fijamos el pronóstico GPS y entregamos accesos más el Manual Oficial de Uso.",
  },
  {
    num: "02",
    title: "Tu personal captura incluso sin señal",
    description:
      "Sin descargas pesadas ni cursos eternos. Cada operador entra desde su teléfono (Android o iPhone), captura en menos de 2 minutos con botón de ayuda (?) y Modo Offline automático.",
  },
  {
    num: "03",
    title: "Ves el pulso completo y auditas en 1 clic",
    description:
      "Consultas cosecha, empaque, calibres, coeficiente, riego, clima 7 días y 31 formatos SRRC en tiempo real — con Mock Recall en < 1 segundo y reportes Excel/PDF listos.",
  },
];

const FAQS = [
  {
    q: "¿Funciona si en los invernaderos o lotes no hay señal celular?",
    a: "Sí. AgroPulse cuenta con Modo Offline real: tus operadores pueden abrir la app y capturar riego, clima, cosecha, empaque, recetas y formatos R-* sin señal. Los registros se guardan en el dispositivo y se sincronizan automáticamente al recuperar Wi-Fi o datos.",
  },
  {
    q: "¿Cómo ayuda AgroPulse si nos cae una auditoría o Simulacro de Retiro (Mock Recall)?",
    a: "Incluye los 31 formatos oficiales SENASICA / SRRC v3.1 (NOM-127, NOM-003, NOM-251 y POE 12.4) con responsables y Visto Bueno, además de un botón de Simulacro de Retiro (Mock Recall) que genera trazabilidad completa y Balance de Masa en menos de 1 segundo (cumpliendo la meta de < 2 horas de SRRC, GlobalG.A.P. y PrimusGFS).",
  },
  {
    q: "¿Necesitamos comprar sensores o equipo especial para empezar?",
    a: "No. AgroPulse funciona desde el primer día con los teléfonos celulares que tu equipo ya utiliza en campo y empaque, e incluye pronóstico climático 7 días con alertas de helada y lluvia por coordenadas GPS sin costo extra.",
  },
  {
    q: "¿Es difícil para los encargados de campo aprender a usarla?",
    a: "Está pensada precisamente para evitar eso. Cada operador entra con su usuario y ve únicamente su módulo con botones grandes, sumadores automáticos, Manual Oficial de Uso incluido y un botón de ayuda (?) en cada campo y función.",
  },
  {
    q: "¿Qué reportes puedo descargar desde la plataforma?",
    a: "Cuenta con 8 paquetes oficiales en Excel y PDF con firmas: Producción por calibre y coeficiente, Agronomía y fertilizantes (kg/L), Control y Auditoría, Ejecutivo, Auditoría SRRC (31 formatos), Simulacro de Retiro (Mock Recall), Bodegas/Kardex y Envases/Viviendas, más el Excel de Cierre de Temporada de 5 hojas.",
  },
  {
    q: "¿Qué pasa si manejo varias sucursales o cierro una temporada?",
    a: "Tu Coordinador General supervisa todas las sucursales desde un solo panel, puede cerrar temporadas (archivándolas en Históricos con bloqueo operativo automático) y abrir el nuevo ciclo en 1 clic sin perder un solo registro.",
  },
  {
    q: "¿En cuánto tiempo podemos arrancar en nuestra agrícola?",
    a: "La activación es 100% remota y en menos de 24 horas dejamos listas tus sucursales, naves, accesos y Manual de Uso para que tu equipo comience a capturar de inmediato.",
  },
];

export default function HowItWorksSection() {
  const [openIdx, setOpenIdx] = useState(0);
  const [stepsRef, stepsVisible] = useReveal();
  const [faqRef, faqVisible] = useReveal();

  return (
    <>
      {/* Cómo funciona en 3 pasos */}
      <section
        id="como-funciona"
        ref={stepsRef}
        className="py-20 sm:py-28 bg-[#F3EFE7]/75 border-y border-[#11221B]/6"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className={`max-w-2xl space-y-3 reveal ${stepsVisible ? "is-visible" : ""}`}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D7A52]">
              Implementación sin fricción
            </p>
            <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#11221B]">
              Empieza a ordenar tu operación{" "}
              <span className="font-serif-editorial italic font-normal text-[#0D7A52]">
                esta misma semana.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-5 sm:gap-6">
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                className={`rounded-[28px] bg-white border border-[#11221B]/8 p-7 shadow-2xs space-y-4 reveal reveal-delay-${
                  i + 1
                } ${stepsVisible ? "is-visible" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif-editorial italic text-4xl text-[#0D7A52] leading-none">
                    {step.num}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#F3EFE7] text-[#11221B] inline-flex items-center justify-center">
                    <IconSmartphone className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="text-lg font-extrabold tracking-tight text-[#11221B]">{step.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-[#52635B]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="preguntas" ref={faqRef} className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className={`text-center max-w-2xl mx-auto space-y-3 reveal ${faqVisible ? "is-visible" : ""}`}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D7A52]">
              Preguntas frecuentes
            </p>
            <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#11221B]">
              Respuestas claras,{" "}
              <span className="font-serif-editorial italic font-normal text-[#0D7A52]">
                sin letras pequeñas.
              </span>
            </h2>
          </div>

          <div
            className={`mt-10 divide-y divide-[#11221B]/10 rounded-[28px] bg-white border border-[#11221B]/8 shadow-2xs overflow-hidden reveal reveal-delay-1 ${
              faqVisible ? "is-visible" : ""
            }`}
          >
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="px-6 sm:px-8">
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-[15.5px] font-bold text-[#11221B]">{item.q}</span>
                      <IconChevronDown
                        className={`w-4.5 h-4.5 text-[#52635B] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#0D7A52]" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[14.5px] leading-relaxed text-[#52635B] pr-6">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

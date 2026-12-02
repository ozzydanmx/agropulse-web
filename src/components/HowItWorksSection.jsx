import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { IconChevronDown, IconSmartphone } from "./Icons";

const STEPS = [
  {
    num: "01",
    title: "Activamos tu cuenta 100% remoto",
    description:
      "Sin traslados ni instalaciones físicas. Damos de alta tus sucursales, naves o bloques reales, cargamos tus históricos en Excel si los tienes y entregamos los accesos de tu equipo.",
  },
  {
    num: "02",
    title: "Tu personal captura desde su celular",
    description:
      "Sin descargas pesadas ni cursos eternos. Cada operador entra desde el navegador de su teléfono (Android o iPhone) y llena solo los datos de su área en menos de 2 minutos.",
  },
  {
    num: "03",
    title: "Ves el pulso completo y descargas reportes",
    description:
      "Consultas cosecha, empaque, calibres, coeficiente, riego, bodegas y cobertura de inocuidad en tiempo real — con reportes Excel y PDF listos para dirección o auditoría.",
  },
];

const FAQS = [
  {
    q: "¿Necesitamos comprar sensores o equipo especial para empezar?",
    a: "No. AgroPulse funciona desde el primer día con los teléfonos celulares que tu equipo ya utiliza en campo y empaque. Más adelante puedes complementar con sensores si lo deseas, pero no es requisito para tener orden total.",
  },
  {
    q: "¿Es difícil para los encargados de campo aprender a usarla?",
    a: "Está pensada precisamente para evitar eso. Cada operador entra con su usuario y ve únicamente su módulo (por ejemplo, solo Riego o solo Empaque) con botones claros, sumadores automáticos y guías rápidas dentro de cada campo.",
  },
  {
    q: "¿Puedo cargar mis historiales de temporadas anteriores que tengo en Excel?",
    a: "Sí. AgroPulse incluye un importador de Excel para históricos de cosecha, empaque, riego y clima, de modo que desde la primera semana puedes comparar tu ciclo actual contra tus resultados de años pasados.",
  },
  {
    q: "¿Qué pasa si manejo varias sucursales o ranchos distintos?",
    a: "Tu Coordinador General tiene vista completa de todas las sucursales de la empresa, mientras que cada operador queda aislado a su propia sucursal para evitar errores de captura cruzados.",
  },
  {
    q: "¿Mis datos están seguros y separados de otras empresas?",
    a: "Totalmente. Cada agrícola opera en un entorno aislado multi-empresa con control de accesos por rol, registro auditable de cambios y respaldo en la nube.",
  },
  {
    q: "¿En cuánto tiempo podemos arrancar en nuestra agrícola?",
    a: "La activación es 100% remota y en menos de 24 horas dejamos listas tus sucursales, bloques, accesos y guías rápidas para que tu equipo comience a capturar de inmediato.",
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

import { useReveal } from "../hooks/useReveal";
import { IconCheck, IconShieldCheck } from "./Icons";

const PILLARS = [
  {
    title: "31 formatos oficiales SENASICA / SRRC v3.1",
    description:
      "Agua (NOM-127), plaguicidas (NOM-003), cosecha BPCo R-13.1, planta de riego, empaque, cuartos fríos, bodegas, viviendas, acciones correctivas R-6.1 y envases POE 12.4 desde el celular.",
    badge: "Normativa 2026",
  },
  {
    title: "Simulacro de Retiro (Mock Recall) en 1 clic",
    description:
      "Genera en menos de 1 segundo el expediente completo (meta internacional < 2 h): balance de masa, lotes de cosecha y empaque, riegos/insumos de -7 días y formatos R-* en Excel y PDF.",
    badge: "SRRC · GlobalG.A.P. · PrimusGFS",
  },
  {
    title: "Cobertura con responsables y Visto Bueno",
    description:
      "Cada formato R-* muestra qué operador lo tiene asignado, si está al día o atrasado, y permite al auditor firmar Visto Bueno (VoBo) digital y cerrar acciones correctivas.",
    badge: "Seguimiento vivo",
  },
  {
    title: "Bodegas PEPS, caducidad y Excel de Cierre",
    description:
      "Controla agroquímicos, fertilizantes (kg/L), empaque y EPP con alertas de caducidad, importación Excel y expediente completo de cierre de temporada en 5 hojas.",
    badge: "Control total",
  },
];

export default function InocuidadSection() {
  const [ref, visible] = useReveal();

  return (
    <section id="inocuidad" ref={ref} className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Columna izquierda fija conceptualmente */}
          <div className={`lg:col-span-5 space-y-4 reveal ${visible ? "is-visible" : ""}`}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/70 text-[#0D7A52] text-xs font-bold">
              <IconShieldCheck className="w-4 h-4" />
              Inocuidad, Bodegas y Cumplimiento
            </div>

            <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#11221B]">
              Que la auditoría no te tome{" "}
              <span className="font-serif-editorial italic font-normal text-[#0D7A52]">
                corriendo de última hora.
              </span>
            </h2>

            <p className="text-[15.5px] leading-relaxed text-[#52635B]">
              AgroPulse une la operación productiva con la trazabilidad de inocuidad. Lo que tu equipo llena
              cada mañana ya queda ordenado, validado con Visto Bueno y listo para cualquier auditoría
              SENASICA (SRRC), GlobalG.A.P., PrimusGFS o de clientes de exportación.
            </p>

            <div className="pt-2 space-y-2.5 text-[14px] text-[#2C3A33]">
              {[
                "Aislamiento estricto multi-empresa y por sucursal",
                "Historial auditable de quién capturó y quién dio VoBo",
                "Control de viviendas, incidencias y envases CAT Amocali",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 font-medium">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#11221B] text-[#FAF9F6] shrink-0">
                    <IconCheck className="w-3 h-3" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Grid bento limpio 2x2 */}
          <div
            className={`lg:col-span-7 grid sm:grid-cols-2 gap-4 sm:gap-5 reveal reveal-delay-1 ${
              visible ? "is-visible" : ""
            }`}
          >
            {PILLARS.map((card) => (
              <article
                key={card.title}
                className="group rounded-[26px] bg-white border border-[#11221B]/8 p-6 shadow-2xs hover:shadow-[0_18px_40px_-24px_rgba(17,34,27,0.22)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F3EFE7] text-[#374840]">
                    {card.badge}
                  </span>
                  <h3 className="text-[17.5px] font-extrabold tracking-tight text-[#11221B] group-hover:text-[#0D7A52] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#52635B]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

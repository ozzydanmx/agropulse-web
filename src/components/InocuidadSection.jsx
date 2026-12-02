import { useReveal } from "../hooks/useReveal";
import { IconCheck, IconShieldCheck } from "./Icons";

const PILLARS = [
  {
    title: "Cobertura con responsables visibles",
    description:
      "Cada formato R-* muestra quién tiene asignado llenarlo y cuántos días lleva al día o atrasado, para dar seguimiento puntual sin perseguir a todo el equipo.",
    badge: "Seguimiento vivo",
  },
  {
    title: "19+ formatos oficiales SENASICA / SRRC",
    description:
      "Planta de riego, empaque, bodega, viviendas, acciones correctivas R-6.1 y triple lavado de envases POE 12.4 listos para llenar desde el celular.",
    badge: "Cero papel",
  },
  {
    title: "Bodegas con alertas PEPS y caducidad",
    description:
      "Controla entradas, salidas, stock mínimo y productos próximos a vencer en agroquímicos, fertilizantes, empaque y EPP con kardex auditable.",
    badge: "Control de inventario",
  },
  {
    title: "Paquetes de auditoría en 1 clic",
    description:
      "Descarga reportes consolidados en Excel y PDF con firmas, Visto Bueno (VoBo) del auditor, responsables y bitácoras completas por rango de fechas.",
    badge: "Listo para auditar",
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
              cada mañana ya queda ordenado, validado con Visto Bueno y listo para cualquier revisión
              SENASICA, PrimusGFS o de clientes de exportación.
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

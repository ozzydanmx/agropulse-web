import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { IconCheck, IconUsers } from "./Icons";

const ROLES = [
  {
    id: "coordinador",
    label: "Coordinador General",
    tag: "Visión total de la empresa",
    summary:
      "Supervisa todas tus sucursales, naves y equipos desde un solo panel, sin depender de que alguien te mande reportes al final de la semana.",
    benefits: [
      "Acceso completo a todas las sucursales, ciclos, reportes y usuarios operativos.",
      "Asigna qué reportes de inocuidad le corresponden a cada persona.",
      "Detecta atrasos, mermas y alertas de bodega antes de que cuesten dinero.",
    ],
  },
  {
    id: "campo",
    label: "Riego y Clima",
    tag: "Enfocado en su sucursal",
    summary:
      "Una pantalla limpia y directa para registrar pulsos, CE, pH, drenaje y clima del día sin distracciones ni menús complejos.",
    benefits: [
      "Solo ve su sucursal y sus bloques reales asignados (cero confusiones).",
      "Múltiples eventos por día con validación de horarios sin empalmes.",
      "Totales del día visibles al instante y acceso rápido a sus formatos R-*.",
    ],
  },
  {
    id: "empaque",
    label: "Cosecha y Empaque",
    tag: "Ritmo ágil en corte y línea",
    summary:
      "Botones grandes, sumador automático de cajas por calibre y registro de inicio/fin diseñado para manos ocupadas en campo y empaque.",
    benefits: [
      "Captura por viajes de corte y turnos de empaque con hora exacta automática.",
      "Sumador en vivo de 1ª, 2ª calidad y calibres JB, XL, L, M, S.",
      "Respaldo en tiempo real si el operador cambia de turno o pierde señal momentánea.",
    ],
  },
  {
    id: "inocuidad",
    label: "Inocuidad y Bodega",
    tag: "Auditoría y control al día",
    summary:
      "Olvídate de perseguir firmas en papel antes de una auditoría. Controla inventarios por caducidad, envases vacíos y checklists con responsable visible.",
    benefits: [
      "Bandeja de Visto Bueno (VoBo) y seguimiento de acciones correctivas abiertas.",
      "Alertas automáticas de caducidad PEPS en agroquímicos y fertilizantes.",
      "Control de envases vacíos POE 12.4 y viviendas con trazabilidad completa.",
    ],
  },
];

export default function TeamRolesSection() {
  const [roleId, setRoleId] = useState("coordinador");
  const [ref, visible] = useReveal();
  const current = ROLES.find((r) => r.id === roleId) || ROLES[0];

  return (
    <section id="equipo" ref={ref} className="py-20 sm:py-28 bg-[#F3EFE7]/75 border-y border-[#11221B]/6">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Fotografía editorial humana del equipo */}
          <div className={`lg:col-span-6 reveal ${visible ? "is-visible" : ""}`}>
            <div className="relative rounded-[30px] overflow-hidden shadow-[0_24px_60px_-24px_rgba(17,34,27,0.24)] ring-1 ring-[#11221B]/10">
              <img
                src="/images/equipo-empaque.jpg"
                alt="Equipo de calidad y coordinación en empaque agrícola revisando tomate con AgroPulse"
                className="w-full h-[340px] sm:h-[440px] object-cover"
              />
            </div>
            <p className="mt-3.5 text-[13px] text-[#52635B] flex items-center gap-2">
              <IconUsers className="w-4 h-4 text-[#0D7A52] shrink-0" />
              Cada integrante entra con su propia cuenta y ve únicamente lo que necesita hacer hoy.
            </p>
          </div>

          {/* Selector interactivo por persona/rol */}
          <div className={`lg:col-span-6 space-y-6 reveal reveal-delay-1 ${visible ? "is-visible" : ""}`}>
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D7A52]">
                Tecnología humanizada
              </p>
              <h2 className="text-3xl sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#11221B]">
                Si tu equipo no la disfruta usar,{" "}
                <span className="font-serif-editorial italic font-normal text-[#0D7A52]">
                  no sirve.
                </span>
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#52635B]">
                La mayoría de los sistemas agrícolas fracasan porque parecen programas de oficina difíciles de
                llenar bajo el sol. AgroPulse se adapta al rol de cada persona para que adoptar la app tome
                minutos, no meses.
              </p>
            </div>

            {/* Pills de rol */}
            <div className="flex flex-wrap gap-2">
              {ROLES.map((r) => {
                const active = r.id === roleId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRoleId(r.id)}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#0D7A52] text-white shadow-xs"
                        : "bg-white text-[#2C3A33] border border-[#11221B]/10 hover:border-[#0D7A52]/40"
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>

            {/* Tarjeta del rol activo */}
            <div className="rounded-3xl bg-white border border-[#11221B]/8 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="text-lg font-extrabold text-[#11221B]">{current.label}</h3>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-[#0D7A52]">
                  {current.tag}
                </span>
              </div>
              <p className="text-[14.5px] leading-relaxed text-[#52635B]">{current.summary}</p>
              <ul className="space-y-2.5 pt-1">
                {current.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[14px] text-[#2C3A33]">
                    <span className="mt-0.5 inline-flex items-center justify-center w-4.5 h-4.5 rounded-full bg-emerald-100/80 text-[#0D7A52] shrink-0">
                      <IconCheck className="w-3 h-3" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

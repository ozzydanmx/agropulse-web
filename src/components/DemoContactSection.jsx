import { useState } from "react";
import { buildMailtoUrl, buildWhatsAppUrl, siteConfig } from "../config/siteConfig";
import { useReveal } from "../hooks/useReveal";
import { IconCheck, IconExternal, IconMail, IconMapPin, IconWhatsApp } from "./Icons";

const INTERESES = [
  "Cosecha, Empaque y Calibres",
  "Riego, Fertirriego y Clima",
  "Inocuidad SENASICA / SRRC",
  "Bodegas e Inventarios PEPS",
  "Operación completa",
];

export default function DemoContactSection() {
  const [ref, visible] = useReveal();
  const [form, setForm] = useState({
    nombre: "",
    empresa: "",
    sucursales: "1 a 2 sucursales",
    interes: "Operación completa",
    comentarios: "",
  });
  const [enviado, setEnviado] = useState(false);

  const construirMensaje = () => {
    const lineas = [
      `Hola equipo AgroPulse, me interesa contratar el servicio para nuestra agrícola.`,
      `• Nombre: ${form.nombre || "Sin especificar"}`,
      `• Agrícola / Empresa: ${form.empresa || "Sin especificar"}`,
      `• Tamaño de operación: ${form.sucursales}`,
      `• Módulos de interés: ${form.interes}`,
    ];
    if (form.comentarios.trim()) {
      lineas.push(`• Comentarios: ${form.comentarios.trim()}`);
    }
    return lineas.join("\n");
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    setEnviado(true);
    window.open(buildWhatsAppUrl(construirMensaje()), "_blank", "noopener,noreferrer");
  };

  const handleEnviarCorreo = () => {
    const asunto = `Contratación AgroPulse — ${form.empresa || form.nombre || "Nueva agrícola"}`;
    window.location.href = buildMailtoUrl(asunto, construirMensaje());
    setEnviado(true);
  };

  return (
    <section id="contratar" ref={ref} className="pb-20 sm:pb-28 px-4 sm:px-8">
      <div
        className={`max-w-6xl mx-auto rounded-[36px] bg-forest-glow text-[#FAF9F6] p-7 sm:p-12 lg:p-16 shadow-[0_32px_80px_-28px_rgba(17,34,27,0.45)] reveal ${
          visible ? "is-visible" : ""
        }`}
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Información directa para contratar sin traslados */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-xs font-semibold text-emerald-200">
              Cupos Clientes Fundadores · Activación remota en 24 h
            </span>

            <h2 className="text-3xl sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.1]">
              Activa AgroPulse en{" "}
              <span className="font-serif-editorial italic font-normal text-emerald-300">
                tu agrícola.
              </span>
            </h2>

            <p className="text-[15px] leading-relaxed text-[#D5E0DA]">
              Sin visitas ni instalaciones complicadas. Habilitamos tu entorno privado en la nube con precio
              preferencial de Cliente Fundador, prueba guiada en 1 nave real y Manual Oficial de Uso incluido.
            </p>

            {/* Qué incluye la contratación */}
            <ul className="space-y-2.5 text-[13.5px] text-[#DCE6E0]">
              {[
                "Alta remota de empresa, sucursales, naves, pronóstico GPS y usuarios",
                "31 formatos oficiales SRRC, Mock Recall en 1 clic y Modo Offline incluidos",
                "Manual Oficial de Uso v2.8, actualizaciones continuas y soporte por WhatsApp",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex items-center justify-center w-4.5 h-4.5 rounded-full bg-emerald-400/20 text-emerald-300 shrink-0">
                    <IconCheck className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Datos de contacto editables desde siteConfig.js */}
            <div className="space-y-3 pt-2 text-[14px] text-[#DCE6E0]">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-emerald-300 transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-emerald-300 shrink-0">
                  <IconWhatsApp className="w-4 h-4" />
                </span>
                <span>WhatsApp contratación: {siteConfig.links.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${siteConfig.links.email}`}
                className="flex items-center gap-3 hover:text-emerald-300 transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-emerald-300 shrink-0">
                  <IconMail className="w-4 h-4" />
                </span>
                <span>{siteConfig.links.email}</span>
              </a>

              <div className="flex items-center gap-3 text-[#B6C7BF]">
                <span className="w-9 h-9 rounded-full bg-white/10 inline-flex items-center justify-center text-emerald-300 shrink-0">
                  <IconMapPin className="w-4 h-4" />
                </span>
                <span>{siteConfig.links.location}</span>
              </div>
            </div>

            {/* Acceso directo para clientes existentes */}
            <div className="pt-4 border-t border-white/12">
              <p className="text-xs text-[#B6C7BF] mb-2">¿Tu agrícola ya cuenta con acceso?</p>
              <a
                href={siteConfig.links.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-emerald-300 transition-colors"
              >
                Ir a iniciar sesión en la App
                <IconExternal className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Formulario directo de contratación */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmitWhatsApp}
              className="rounded-[28px] bg-white text-[#11221B] p-6 sm:p-8 shadow-xl space-y-4"
            >
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-[#11221B]">
                  Solicitar contratación del servicio
                </h3>
                <p className="text-[13.5px] text-[#52635B] mt-1">
                  Envíanos los datos básicos de tu agrícola para cotizar tu plan y activar tu cuenta de
                  forma remota.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-[#2C3A33]">Tu nombre *</span>
                  <input
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm((p) => ({ ...p, nombre: e.target.value }))}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F6] border border-[#11221B]/14 text-sm text-[#11221B] placeholder:text-[#8A9991] focus:outline-none focus:border-[#0D7A52] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-[#2C3A33]">Agrícola / Empresa *</span>
                  <input
                    type="text"
                    required
                    value={form.empresa}
                    onChange={(e) => setForm((p) => ({ ...p, empresa: e.target.value }))}
                    placeholder="Ej. Mi Agrícola"
                    className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F6] border border-[#11221B]/14 text-sm text-[#11221B] placeholder:text-[#8A9991] focus:outline-none focus:border-[#0D7A52] focus:ring-2 focus:ring-emerald-500/20"
                  />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-[#2C3A33]">Tamaño de operación</span>
                  <select
                    value={form.sucursales}
                    onChange={(e) => setForm((p) => ({ ...p, sucursales: e.target.value }))}
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#11221B]/14 text-sm text-[#11221B] focus:outline-none focus:border-[#0D7A52] focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="1 a 2 sucursales">1 a 2 sucursales / ranchos</option>
                    <option value="3 a 5 sucursales">3 a 5 sucursales / ranchos</option>
                    <option value="Más de 5 sucursales">Más de 5 sucursales / grupo agrícola</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-[#2C3A33]">¿Qué te urge ordenar primero?</span>
                  <select
                    value={form.interes}
                    onChange={(e) => setForm((p) => ({ ...p, interes: e.target.value }))}
                    className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#11221B]/14 text-sm text-[#11221B] focus:outline-none focus:border-[#0D7A52] focus:ring-2 focus:ring-emerald-500/20"
                  >
                    {INTERESES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-[#2C3A33]">
                  Cultivos o comentarios <span className="font-normal text-[#6B7B73]">(opcional)</span>
                </span>
                <textarea
                  rows={2}
                  value={form.comentarios}
                  onChange={(e) => setForm((p) => ({ ...p, comentarios: e.target.value }))}
                  placeholder="Ej. Tomate saladette en casa sombra, buscamos llevar control de empaque e inocuidad..."
                  className="w-full p-3.5 rounded-xl bg-[#FAF9F6] border border-[#11221B]/14 text-sm text-[#11221B] placeholder:text-[#8A9991] focus:outline-none focus:border-[#0D7A52] focus:ring-2 focus:ring-emerald-500/20 resize-none"
                />
              </label>

              {enviado && (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#0D7A52]">
                  <IconCheck className="w-4 h-4 shrink-0" />
                  ¡Listo! Preparamos tu solicitud con los datos capturados.
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-[#0D7A52] hover:bg-[#0A6443] text-white text-sm font-bold shadow-sm transition-all cursor-pointer active:scale-[0.99]"
                >
                  <IconWhatsApp className="w-4.5 h-4.5" />
                  Contratar por WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleEnviarCorreo}
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-[#F3EFE7] hover:bg-[#E7E0D3] text-[#11221B] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <IconMail className="w-4 h-4" />
                  Por correo
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

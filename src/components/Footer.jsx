import { useState } from "react";
import { siteConfig } from "../config/siteConfig";
import { IconExternal, IconX } from "./Icons";

const LEGAL_CONTENT = {
  privacidad: {
    titulo: "Aviso de Privacidad",
    parrafos: [
      `${siteConfig.brand.name} recopila únicamente la información de contacto que proporcionas de forma voluntaria al solicitar contratación o soporte técnico (nombre, empresa agrícola, correo y teléfono).`,
      "Tus datos comerciales y productivos nunca se venden ni se comparten con terceros. Dentro de la aplicación, la información de cada agrícola se resguarda bajo aislamiento estricto multi-empresa y acceso controlado por usuario.",
      `Para solicitar actualización o eliminación de tus datos de contacto, escríbenos en cualquier momento a ${siteConfig.links.email}.`,
    ],
  },
  terminos: {
    titulo: "Términos del Servicio",
    parrafos: [
      `${siteConfig.brand.name} ofrece software en la nube (SaaS) para captura operativa, analítica productiva y seguimiento de inocuidad agrícola.`,
      "La propiedad de toda la información, bitácoras, históricos y reportes generados dentro de la plataforma pertenece en todo momento a la empresa agrícola contratante, quien puede exportar sus datos en Excel y PDF cuando lo requiera.",
      "El acceso a la plataforma se habilita mediante cuentas personales por rol administradas por el cliente y el equipo de soporte.",
    ],
  },
};

export default function Footer() {
  const [legalKey, setLegalKey] = useState(null);
  const legalActual = legalKey ? LEGAL_CONTENT[legalKey] : null;

  return (
    <>
      <footer className="border-t border-[#11221B]/10 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Marca */}
            <div className="space-y-2.5 max-w-md">
              <div className="flex items-center gap-2.5">
                <img
                  src="/icon-192.png"
                  alt="Logo de AgroPulse, software de gestión agrícola"
                  width={32}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  className="w-8 h-8 rounded-lg ring-1 ring-[#11221B]/10"
                />
                <span className="text-base font-extrabold tracking-tight text-[#11221B]">
                  {siteConfig.brand.name}
                </span>
              </div>
              <p className="text-[13.5px] leading-relaxed text-[#52635B]">
                {siteConfig.brand.shortDescription}
              </p>
            </div>

            {/* Enlaces rápidos */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] font-medium text-[#374840]">
              <a href="#producto" className="hover:text-[#0D7A52] transition-colors">
                La app
              </a>
              <a href="#equipo" className="hover:text-[#0D7A52] transition-colors">
                Roles
              </a>
              <a href="#inocuidad" className="hover:text-[#0D7A52] transition-colors">
                Inocuidad SRRC
              </a>
              <a href="#contratar" className="hover:text-[#0D7A52] transition-colors">
                Contratar
              </a>
              <a
                href={siteConfig.links.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0D7A52] hover:underline"
              >
                Iniciar sesión
                <IconExternal className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#11221B]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6B7B73]">
            <p>
              © {siteConfig.brand.year} {siteConfig.brand.name}. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalKey("privacidad")}
                className="hover:text-[#11221B] transition-colors cursor-pointer"
              >
                Privacidad
              </button>
              <button
                type="button"
                onClick={() => setLegalKey("terminos")}
                className="hover:text-[#11221B] transition-colors cursor-pointer"
              >
                Términos del servicio
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal limpio de información legal */}
      {legalActual && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11221B]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={legalActual.titulo}
          onClick={() => setLegalKey(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#11221B]/10 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold text-[#11221B]">{legalActual.titulo}</h3>
              <button
                type="button"
                onClick={() => setLegalKey(null)}
                aria-label="Cerrar"
                className="w-9 h-9 rounded-full hover:bg-[#F3EFE7] inline-flex items-center justify-center text-[#52635B] cursor-pointer"
              >
                <IconX className="w-4.5 h-4.5" />
              </button>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-[#52635B]">
              {legalActual.parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalKey(null)}
                className="px-4 py-2 rounded-full bg-[#11221B] text-white text-xs font-bold cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

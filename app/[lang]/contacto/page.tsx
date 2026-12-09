import type { Metadata } from "next";
import { BotonLlamada, BotonWhatsApp, direccionLinea, metadatosPagina, telefonoVisible, urlComoLlegar } from "@andrei-leads/core";

import { Pareja } from "@/components/Botones";
import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { Zonas } from "@/components/secciones/ZonasPreguntas";
import { horarioDe } from "@/lib/diccionario";
import { contexto } from "@/lib/idioma";
import { mensajeInicio } from "@/lib/mensajes";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const { idioma, tx, config } = await contexto();
  const { contacto, negocio } = config;
  const horario = horarioDe(contacto.horario, idioma).map((l) => `${l.dias}, ${l.horas}`).join("; ");
  const descripcion =
    idioma === "ca" ? `Contacta amb ${negocio.nombre}: ${direccionLinea(contacto.direccion)}. Telèfon ${telefonoVisible(contacto.telefono)}. ${horario}.` : undefined;
  return metadatosPagina(config, { ruta: "/contacto", titulo: tx.contacto, descripcion });
}

const TARJETA = "flex flex-col gap-2.5 px-[26px] py-7";
const CLAVE = "text-sm font-semibold tracking-[0.08em] text-texto-suave uppercase";
const LINEA = "font-titulo text-[21px] leading-[1.35] [overflow-wrap:anywhere]";
const CTA = "boton boton-tierra mt-1.5 min-h-12 self-start px-5 text-[17px]";

/**
 * /contacto (encargo §7): la pareja arriba del todo y tarjetas de guijarro con WhatsApp, llamada,
 * email, dirección con «Cómo llegar» (enlace, sin mapa) y horario. Debajo, las zonas.
 */
export default async function Page() {
  const { idioma, tx, config } = await contexto();
  const { contacto } = config;
  const emailProvisional = contacto.email.endsWith(".example");
  const mensaje = mensajeInicio(contacto, idioma);
  const d = contacto.direccion;
  return (
    <>
      <CabeceraPagina
        migas={[
          { href: "/", texto: tx.inicio },
          { href: "/contacto", texto: tx.contacto },
        ]}
        titulo={tx.contacto}
        entradilla={contacto.whatsapp ? tx.contactoEntradaWa : emailProvisional ? tx.contactoEntradaDir : tx.contactoEntradaEmail}
        ctas={<Pareja contacto={contacto} mensaje={mensaje} grande />}
      />
      <section aria-label={tx.datosContacto} className="contenedor pb-[clamp(56px,7vw,96px)]">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-5">
          {contacto.whatsapp && (
            <li className={cn(TARJETA, "rounded-guijarro-1 bg-primario-suave")}>
              <h2 className={CLAVE}>{tx.whatsapp}</h2>
              <p className={LINEA}>{tx.mandanosFotos}</p>
              <BotonWhatsApp numero={contacto.whatsapp} mensaje={mensaje} className={CTA}>
                {tx.escribirWa}
              </BotonWhatsApp>
            </li>
          )}
          <li className={cn(TARJETA, "rounded-tarjeta bg-superficie")}>
            <h2 className={CLAVE}>{tx.telefono}</h2>
            <p className={LINEA}>{telefonoVisible(contacto.telefono)}</p>
            <BotonLlamada telefono={contacto.telefono} className={CTA}>
              {tx.llamarAlTaller}
            </BotonLlamada>
          </li>
          {/* Demo: el email provisional (.example) no se enseña. */}
          {!emailProvisional && (
            <li className={cn(TARJETA, "rounded-[28px_8px_28px_28px] bg-superficie")}>
              <h2 className={CLAVE}>{tx.email}</h2>
              <p className={LINEA}>{contacto.email}</p>
              <a href={`mailto:${contacto.email}`} className={CTA}>
                {tx.escribirEmail}
              </a>
            </li>
          )}
          <li className={cn(TARJETA, "rounded-guijarro-2 bg-alterna")}>
            <h2 className={CLAVE}>{tx.elTaller}</h2>
            <p className={LINEA}>
              {d.calle}
              <br />
              {d.cp} {d.ciudad}
            </p>
            <a href={urlComoLlegar(contacto)} target="_blank" rel="noopener" className={cn(CTA, "hover:!bg-superficie")}>
              {tx.comoLlegar}
            </a>
          </li>
          <li className={cn(TARJETA, "rounded-[8px_28px_28px_28px] bg-superficie")}>
            <h2 className={CLAVE}>{tx.horario}</h2>
            <ul className="flex flex-col gap-1">
              {horarioDe(contacto.horario, idioma).map((l) => (
                <li key={l.dias} className={LINEA}>
                  {l.dias}: {l.horas}
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </section>
      <Zonas zonas={config.zonas} />
    </>
  );
}

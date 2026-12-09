import type { Metadata } from "next";
import { listaY, metadatosPagina, minusculaInicial } from "@andrei-leads/core";

import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { ConfiguradorSeccion } from "@/components/secciones/ConfiguradorSeccion";
import { CtaFinal } from "@/components/secciones/CtaFinal";
import { Resenas } from "@/components/secciones/Resenas";
import { Servicios } from "@/components/secciones/Servicios";
import { contexto } from "@/lib/idioma";
import { mensajeInicio } from "@/lib/mensajes";

export async function generateMetadata(): Promise<Metadata> {
  const { idioma, tx, config } = await contexto();
  let descripcion: string | undefined;
  if (idioma === "ca") {
    const titulos = config.servicios.map((s) => minusculaInicial(s.titulo));
    const lista = titulos.length > 4 ? `${titulos.slice(0, 4).join(", ")} i més` : listaY(titulos).replace(/ y /g, " i ");
    descripcion = `${config.negocio.sector} a ${config.contacto.direccion.ciudad}: ${lista}.`;
  }
  return metadatosPagina(config, { ruta: "/servicios", titulo: tx.servicios, descripcion });
}

/** /servicios (encargo §7): todas las tarjetas de arco, reseñas y el configurador. */
export default async function Page() {
  const { idioma, tx, config } = await contexto();
  const { contacto } = config;
  const mensaje = mensajeInicio(contacto, idioma);
  return (
    <>
      <CabeceraPagina
        migas={[
          { href: "/", texto: tx.inicio },
          { href: "/servicios", texto: tx.servicios },
        ]}
        titulo={tx.servicios}
        entradilla={tx.serviciosEntrada}
      />
      <Servicios servicios={config.servicios} />
      <Resenas resenas={config.resenas} valoracion={config.valoracion} fichaGoogle={contacto.fichaGoogle} max={3} />
      <ConfiguradorSeccion servicios={config.servicios} nombre={config.negocio.nombre} contacto={contacto} mensaje={mensaje} />
      <CtaFinal contacto={contacto} mensaje={mensaje} />
    </>
  );
}

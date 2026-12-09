import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hayTrabajos, metadatosPagina } from "@andrei-leads/core";

import { CabeceraPagina } from "@/components/secciones/CabeceraPagina";
import { CtaFinal } from "@/components/secciones/CtaFinal";
import { Obras } from "@/components/secciones/Obras";
import { contexto } from "@/lib/idioma";
import { mensajeInicio } from "@/lib/mensajes";

export async function generateMetadata(): Promise<Metadata> {
  const { idioma, tx, config } = await contexto();
  const n = config.trabajos.length;
  const sector = config.negocio.sector.toLowerCase();
  const ciudad = config.contacto.direccion.ciudad;
  const descripcion =
    idioma === "ca"
      ? n > 0
        ? `${n} ${n === 1 ? "treball real" : "treballs reals"} de ${sector} a ${ciudad}, amb fotos i detalls de cada obra.`
        : `Fotos de treballs de ${sector} a ${ciudad}.`
      : undefined;
  return metadatosPagina(config, { ruta: "/trabajos", titulo: tx.obras, descripcion });
}

/** /trabajos («Obras», encargo §7): rejilla de 2 columnas en escritorio; solo con galería, mosaico. */
export default async function Page() {
  const { idioma, tx, config } = await contexto();
  if (!hayTrabajos(config)) notFound();
  const { contacto } = config;
  return (
    <>
      <CabeceraPagina
        migas={[
          { href: "/", texto: tx.inicio },
          { href: "/trabajos", texto: tx.obras },
        ]}
        titulo={tx.obras}
        entradilla={config.trabajos.length > 0 ? tx.trabajosEntrada : tx.trabajosEntradaGaleria}
      />
      <Obras trabajos={config.trabajos} galeria={config.galeria} modo="lista" />
      <CtaFinal contacto={contacto} mensaje={mensajeInicio(contacto, idioma)} />
    </>
  );
}

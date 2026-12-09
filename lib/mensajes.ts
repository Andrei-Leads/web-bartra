import { mensajeGeneral, mensajeServicio, mensajeTrabajo, minusculaInicial, type Servicio, type SiteConfig, type Trabajo } from "@andrei-leads/core";

import { textosDe, type Idioma } from "@/lib/diccionario";

/** Página 404 (encargo §3). */
export function mensajeNoEncontrada(idioma: Idioma = "es"): string {
  return textosDe(idioma).mensajeNoEncontrada;
}

/** Mensaje general (el neutro de core, Ysst 23/11/2026) en inicio, cabecera, barra móvil, contacto y CTA final; o el del cliente. */
export function mensajeInicio(contacto: Pick<SiteConfig["contacto"], "mensajeWhatsapp">, idioma: Idioma = "es"): string {
  return mensajeGeneral(contacto, textosDe(idioma).mensajeGeneral);
}

/** Ficha de servicio: `mensajeWhatsapp` del servicio o «Hola, quiero información sobre…». */
export function mensajeDeServicio(servicio: Pick<Servicio, "titulo" | "mensajeWhatsapp">, idioma: Idioma = "es"): string {
  return mensajeServicio(servicio, (t) => textosDe(idioma).mensajeServicio(minusculaInicial(t)));
}

/** Ficha de trabajo: «…he visto el trabajo «{titulo}» y quiero algo parecido.». */
export function mensajeDeTrabajo(trabajo: Pick<Trabajo, "titulo">, idioma: Idioma = "es"): string {
  return mensajeTrabajo(trabajo, textosDe(idioma).mensajeTrabajo);
}

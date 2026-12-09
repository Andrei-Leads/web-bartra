import { hayTrabajos, type Ancla, type SiteConfig } from "@andrei-leads/core";

import { textosDe, type Idioma } from "@/lib/diccionario";

/** Menú (encargo §6): Obras (si existe la ruta) · Servicios · El taller · Contacto. */
export function menu(config: Pick<SiteConfig, "trabajos" | "galeria">, idioma: Idioma = "es"): Ancla[] {
  const tx = textosDe(idioma);
  const items: Ancla[] = [];
  if (hayTrabajos(config)) items.push({ href: "/trabajos", texto: tx.obras });
  items.push({ href: "/servicios", texto: tx.servicios }, { href: "/empresa", texto: tx.elTaller }, { href: "/contacto", texto: tx.contacto });
  return items;
}

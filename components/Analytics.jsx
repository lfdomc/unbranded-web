"use client";
import { useEffect } from "react";

/**
 * Conversión principal del sitio: cada clic a WhatsApp se envía a GA4 como
 * `generate_lead` (método whatsapp + desde qué sección) y al dataLayer de GTM.
 * Marcalo como evento clave (conversión) en GA4 → Administrar → Eventos clave.
 */
export default function Analytics({ enabled }) {
  useEffect(() => {
    if (!enabled) return undefined;
    const onClick = (e) => {
      const a = e.target.closest('a[href*="wa.me/"]');
      if (!a) return;
      const where = a.closest("section[id]")?.id || (a.closest("header") ? "menu" : a.closest("footer") ? "footer" : "boton-flotante");
      const payload = { method: "whatsapp", link_text: (a.textContent || "").trim().slice(0, 60), section: where };
      if (typeof window.gtag === "function") window.gtag("event", "generate_lead", payload);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "whatsapp_click", ...payload });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);
  return null;
}

"use client";

import { useEffect } from "react";

// Conversão "Contato" da conta Google Ads AW-18465698711.
const CONVERSION_ID = "AW-18465698711/m3H8CO6XhYAdEJfnkOVE";

/** Registra no Google Ads cada clique em link de WhatsApp, em qualquer página. */
export function WhatsAppConversion() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.('a[href*="wa.me/"]');
      if (!link) return;
      const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
      gtag?.("event", "conversion", { send_to: CONVERSION_ID, value: 1.0, currency: "BRL" });
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}

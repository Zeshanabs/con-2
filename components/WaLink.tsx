"use client";
import type { ReactNode } from "react";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

/** WhatsApp link that also fires a `whatsapp_click` analytics event. */
export function WaLink({ text, source, className, children, ariaLabel }: { text?: string; source: string; className?: string; children: ReactNode; ariaLabel?: string }) {
  return (
    <a
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
      onClick={() => track("whatsapp_click", { source })}
    >
      {children}
    </a>
  );
}

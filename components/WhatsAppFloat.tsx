"use client";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";

/** Floating WhatsApp button on every page (raised on listing pages above the mobile sticky bar). */
export function WhatsAppFloat() {
  const pathname = usePathname() || "";
  const raised = /^\/(buy|rent|properties)/.test(pathname);
  if (pathname.startsWith("/admin")) return null;
  return (
    <motion.a
      href={waLink("Hi Kharal's Ventures, I'd like some help with a property.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onClick={() => track("whatsapp_click", { source: "floating_button" })}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      className={`fixed right-4 z-[900] flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF54] text-white shadow-lift md:right-6 md:bottom-6 ${raised ? "bottom-24" : "bottom-5"}`}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#1FAF54]/30 motion-reduce:hidden" aria-hidden="true" />
      <Icon name="whatsapp" size={28} className="relative" />
    </motion.a>
  );
}

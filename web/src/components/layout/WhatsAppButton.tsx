import React from "react";
import { MessageCircleIcon } from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";

export function WhatsAppButton() {
  const url = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello! I would like to enquire about admissions at Raynott International School."
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Admissions Enquiry"
      className="group hidden md:inline-flex fixed bottom-6 right-6 z-40 size-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_10px_26px_-6px_rgba(21,128,61,0.55)] transition-all duration-150 hover:scale-105 hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <MessageCircleIcon className="size-6" />
      <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-[8px] bg-dark px-2.5 py-1 text-[12px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
        WhatsApp Enquiry
      </span>
    </a>
  );
}

import Link from "next/link";
import React from "react";
import { MessageCircleIcon, PhoneIcon } from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function MobileActionBar() {
  const whatsappUrl = `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello! I would like to enquire about admissions at Raynott International School."
  )}`;

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-white/95 backdrop-blur-sm px-4 py-2 grid grid-cols-3 gap-2 shadow-[0_-4px_20px_-8px_rgba(27,22,80,0.12)]"
      role="region"
      aria-label="Quick contact actions"
    >
      <Button asChild variant="accent" size="sm" className="h-9">
        <Link href="/admissions/apply">Apply</Link>
      </Button>
      <Button asChild variant="outline" size="sm" className="h-9">
        <a href="tel:+918041238900">
          <PhoneIcon className="size-3.5" />
          <span>Call</span>
        </a>
      </Button>
      <Button asChild variant="whatsapp" size="sm" className="h-9">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <MessageCircleIcon className="size-3.5" />
          <span>WhatsApp</span>
        </a>
      </Button>
    </div>
  );
}

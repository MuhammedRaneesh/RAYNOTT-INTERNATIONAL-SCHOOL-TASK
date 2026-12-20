"use client";

import React, { useState } from "react";
import {
  CheckIcon,
  Link2Icon,
  MailIcon,
  MessageCircleIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface ArticleShareBarProps {
  title: string;
  slug: string;
}

export function ArticleShareBar({ title, slug }: ArticleShareBarProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/news/${slug}`;
    }
    return `/news/${slug}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${title} — Raynott International School`
  )}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(
    title
  )}&body=${encodeURIComponent(
    `Read this update from Raynott International School: ${title}`
  )}`;

  return (
    <div className="border-t border-b border-line py-5 flex flex-wrap items-center justify-between gap-4">
      <span className="font-display text-[17px] font-bold text-dark">
        Share this story
      </span>
      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9 px-3.5"
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <CheckIcon className="size-4 text-[#15803D]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Link2Icon className="size-4" />
              <span>Copy link</span>
            </>
          )}
        </Button>
        <Button asChild variant="whatsapp" size="sm" className="h-9 px-3.5">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircleIcon className="size-4" />
            <span>WhatsApp</span>
          </a>
        </Button>
        <Button asChild variant="default" size="sm" className="h-9 px-3.5">
          <a href={emailHref}>
            <MailIcon className="size-4" />
            <span>Email</span>
          </a>
        </Button>
      </div>
    </div>
  );
}

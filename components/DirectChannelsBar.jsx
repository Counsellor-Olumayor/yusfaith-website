"use client";

import { MessageCircle, Phone } from "lucide-react";
import { COMPANY_PROFILE } from "../.github/data/projects";

export default function DirectChannelsBar() {
  const contacts = COMPANY_PROFILE?.contacts || {};
  const priorityWa = contacts.priorityWhatsApp || {
    href: "https://wa.me/2348168214995",
    e164: "+2348168214995",
    display: "+234 816 821 4995",
    label: "Primary WhatsApp Desk",
  };
  const secondaryLines = Array.isArray(contacts.secondaryLines)
    ? contacts.secondaryLines
    : [];

  const waText = encodeURIComponent(
    "Hello Yusfaith Aluminium, I would like to discuss a project."
  );
  const waHref = `${priorityWa.href}?text=${waText}`;

  const channels = [
    {
      key: "whatsapp",
      label: priorityWa.label || "WhatsApp",
      detail: priorityWa.display || priorityWa.e164,
      href: waHref,
      external: true,
      icon: MessageCircle,
    },
    ...secondaryLines.map((line, idx) => ({
      key: `line-${idx}`,
      label: line.label || "Direct Line",
      detail: line.display || line.telHref?.replace("tel:", ""),
      href: line.telHref,
      external: false,
      icon: Phone,
    })),
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {channels.map((ch) => {
        const Icon = ch.icon;
        return (
          <a
            key={ch.key}
            href={ch.href}
            target={ch.external ? "_blank" : undefined}
            rel={ch.external ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <Icon className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{ch.label}</span>
            {ch.detail && (
              <span className="text-slate-500 font-normal">{ch.detail}</span>
            )}
          </a>
        );
      })}
    </div>
  );
}

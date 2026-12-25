import {
    Phone,
    MessageCircle,
    Mail,
    Briefcase,
    Globe,
    Share2,
} from "lucide-react";

const ICON_MAP = {
    call: Phone,
    whatsapp: MessageCircle,
    email: Mail,
    linkedin: Briefcase,
    website: Globe,
};

const DEFAULT_CHANNELS = [
    {
        key: "call",
        label: "Call Desk",
        href: "tel:+2348000000000",
        external: false,
    },
    {
        key: "whatsapp",
        label: "WhatsApp",
        href: "https://wa.me/2348000000000?text=Hello%20Yusfaith%20Aluminium%2C%20I%20would%20like%20to%20discuss%20a%20project.",
        external: true,
    },
    {
        key: "email",
        label: "Email",
        href: "mailto:projects@yusfaithaluminium.com.ng?subject=Project%20Inquiry%20%E2%80%94%20Yusfaith%20Aluminium",
        external: false,
    },
    {
        key: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com",
        external: true,
    },
    {
        key: "website",
        label: "Portal",
        href: "https://yusfaithaluminium.com.ng",
        external: true,
    },
];

export default function DirectChannelsBar({
    variant = "compact", // "compact" | "cards"
    channels = DEFAULT_CHANNELS,
    className = "",
}) {
    if (variant === "cards") {
        return (
            <div className={`grid grid-cols-2 sm:grid-cols-5 gap-2.5 ${className}`}>
                {channels.map(({ key, label, href, external }) => {
                    const Icon = ICON_MAP[key] || Globe;
                    return (
                        <a
                            key={key}
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                            aria-label={label}
                            className="group flex items-center justify-center gap-2 px-3 py-2.5 border border-aluminium bg-white rounded-sm text-xs font-semibold text-slate-ink hover:border-steel-accent hover:text-steel-accent transition-colors"
                        >
                            <Icon className="h-4 w-4 text-steel-accent shrink-0" />
                            <span>{label}</span>
                        </a>
                    );
                })}
            </div>
        );
    }

    return (
        <div
            className={`flex flex-wrap items-center gap-2 ${className}`}
            role="group"
            aria-label="Direct contact and social channels"
        >
            <Share2 className="h-3.5 w-3.5 text-slate-400 mr-1 hidden sm:inline" />
            {channels.map(({ key, label, href, external }) => {
                const Icon = ICON_MAP[key] || Globe;
                return (
                    <a
                        key={key}
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        title={label}
                        aria-label={label}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-aluminium bg-alabaster rounded-sm text-[11px] font-semibold text-slate-700 hover:border-steel-accent hover:text-steel-accent transition-colors"
                    >
                        <Icon className="h-3.5 w-3.5 text-steel-accent shrink-0" />
                        <span>{label}</span>
                    </a>
                );
            })}
        </div>
    );
}

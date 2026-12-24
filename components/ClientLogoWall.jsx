"use client";

import { useState } from "react";
import { CLIENT_SECTORS } from "@/.github/data/projects";

function ClientTile({ client }) {
    const [failed, setFailed] = useState(false);

    return (
        <div className="h-20 border border-aluminium bg-surface rounded-sm px-4 flex items-center justify-center text-center transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-steel-accent hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            {!failed ? (
                <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    onError={() => setFailed(true)}
                    className="max-h-10 w-auto object-contain grayscale contrast-125"
                />
            ) : (
                <span className="text-xs font-semibold tracking-wide text-slate-ink">
                    {client.name}
                </span>
            )}
        </div>
    );
}

export default function ClientLogoWall() {
    return (
        <div className="space-y-8">
            {CLIENT_SECTORS.map((group) => (
                <div key={group.sector}>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mb-3">
                        {group.sector}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {group.clients.map((client) => (
                            <ClientTile key={client.name} client={client} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

"use client";

import { useState } from "react";
import { CLIENT_SECTORS } from "@/.github/data/projects";

function ClientTile({ client }) {
    const [failed, setFailed] = useState(false);

    return (
        <div className="group border border-aluminium bg-white rounded-sm p-4 flex flex-col items-center justify-between gap-3 min-h-[132px] transition-colors hover:border-steel-accent/50">
            <div className="w-full h-16 flex items-center justify-center overflow-hidden px-2">
                {!failed ? (
                    <img
                        src={client.logo}
                        alt={`${client.name} official logo`}
                        loading="lazy"
                        onError={() => setFailed(true)}
                        className="max-h-14 max-w-[168px] w-auto h-auto object-contain grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
                    />
                ) : (
                    <span className="text-xs font-semibold tracking-wide text-slate-ink text-center">
                        {client.name}
                    </span>
                )}
            </div>

            <p className="w-full pt-2.5 border-t border-aluminium/70 text-[11px] font-medium leading-snug text-slate-700 text-center line-clamp-2">
                {client.name}
            </p>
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

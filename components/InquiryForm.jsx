"use client";

import { useState } from "react";
import { COMPANY_PROFILE, SYSTEMS_CATALOG } from "@/.github/data/projects";

export default function InquiryForm() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        location: "",
        inquiryType: "BOQ / Co-Contracting",
        systemCode: "SYS-01",
        details: "",
        website: "",
    });
    const [status, setStatus] = useState("idle");
    const [message, setMessage] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        if (form.website) return;

        if (!form.name.trim() || !form.phone.trim() || !form.details.trim()) {
            setStatus("error");
            setMessage("Please fill in your name, phone/WhatsApp number, and project/feedback details.");
            return;
        }

        const endpoint = COMPANY_PROFILE.contacts.formEndpoint;
        if (!endpoint) {
            setStatus("error");
            setMessage(
                "Direct form endpoint is not configured yet. Use the WhatsApp fallback below to send your brief now."
            );
            return;
        }

        setStatus("submitting");
        setMessage("");

        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error("Submit failed");
            setStatus("success");
            setMessage("Submitted. Our Ilupeju desk has received your brief.");
            setForm({
                name: "",
                phone: "",
                location: "",
                inquiryType: "BOQ / Co-Contracting",
                systemCode: "SYS-01",
                details: "",
                website: "",
            });
        } catch {
            setStatus("error");
            setMessage("Submission failed. Use Priority WhatsApp below.");
        }
    }

    const waText = encodeURIComponent(
        `Hello Yusfaith Aluminium (${COMPANY_PROFILE.rcNumber}) - ${form.inquiryType} [${form.systemCode}]. Name: ${form.name || "N/A"}, Location: ${form.location || "N/A"}, Details: ${form.details || "Requesting quote"}`
    );

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Full Name / Company *
                    </label>
                    <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Adebayo Construction Ltd"
                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Phone / WhatsApp *
                    </label>
                    <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="0816 000 0000"
                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster tabular-nums focus:outline-none focus:border-steel-accent"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Project Location
                    </label>
                    <input
                        type="text"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        placeholder="Ilupeju / Ikeja / Ogun"
                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        Purpose
                    </label>
                    <select
                        value={form.inquiryType}
                        onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                    >
                        <option>BOQ / Co-Contracting</option>
                        <option>Quote / Site Survey</option>
                        <option>Client Feedback</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                        System Code
                    </label>
                    <select
                        value={form.systemCode}
                        onChange={(e) => setForm({ ...form, systemCode: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                    >
                        {SYSTEMS_CATALOG.map((s) => (
                            <option key={s.code} value={s.code}>
                                {s.code}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Scope, Blinds/Glass Specs, or Feedback *
                </label>
                <textarea
                    rows={4}
                    required
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    placeholder="Include approximate quantities, blind/glass preferences, or feedback..."
                    className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                />
            </div>

            {message && (
                <p
                    role="status"
                    className={`text-sm ${status === "success" ? "text-emerald-700" : "text-amber-800"}`}
                >
                    {message}
                </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="px-6 py-3 bg-slate-ink text-white text-sm font-semibold rounded-sm hover:bg-navy-band transition-colors disabled:opacity-60"
                >
                    {status === "submitting" ? "Submitting..." : "Submit Brief / Feedback"}
                </button>
                <a
                    href={`${COMPANY_PROFILE.contacts.priorityWhatsApp.href}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 border border-aluminium text-slate-ink text-sm font-semibold rounded-sm hover:border-steel-accent transition-colors"
                >
                    WhatsApp Fallback ({COMPANY_PROFILE.contacts.priorityWhatsApp.display})
                </a>
            </div>
        </form>
    );
}

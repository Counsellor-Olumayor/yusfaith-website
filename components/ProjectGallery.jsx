"use client";

import { useEffect, useMemo, useState } from "react";

const FILTERS = [
  { id: "ALL", label: "All Projects" },
  { id: "SYS-01", label: "Windows & Doors" },
  { id: "SYS-02", label: "Curtain Walls & Glazing" },
  { id: "SYS-06", label: "Insect Screens" },
  { id: "Residential", label: "Residential" },
  { id: "Commercial", label: "Commercial" },
];

const SYSTEM_ORDER = {
  "SYS-01": 1,
  "SYS-02": 2,
  "SYS-03": 3,
  "SYS-04": 4,
  "SYS-05": 5,
  "SYS-06": 6,
};

const SYSTEM_LABELS = {
  "SYS-01": "Windows, Doors & Glazing",
  "SYS-02": "Curtain Walls & Balustrades",
  "SYS-06": "Insect Screening Systems",
};

function ProjectCard({ project, onOpen, compact = false }) {
  return (
    <article
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className={`group cursor-pointer bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        compact ? "w-full" : "snap-start shrink-0 w-[78vw] sm:w-[300px] md:w-auto"
      }`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative">
        <img
          src={project.image}
          alt={project.alt || project.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
        />
        <span className="absolute top-2 left-2 rounded-md bg-white/90 backdrop-blur px-1.5 py-0.5 text-[10px] font-semibold text-slate-800 shadow-sm">
          {project.systemCode || "SYS"}
        </span>
      </div>

      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <h3 className="text-xs sm:text-base font-bold text-slate-900 leading-snug line-clamp-2 mb-1">
          {project.title}
        </h3>

        <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-1 mb-1 sm:mb-2">
          {project.location || project.client || "Lagos"}
        </p>

        {/* Hide repeated boilerplate on mobile; show full detail on tablet/laptop or inside Lightbox */}
        {project.summary && (
          <p className="hidden md:block text-sm text-slate-600 line-clamp-2 mb-3">
            {project.summary}
          </p>
        )}

        {Array.isArray(project.tags) && project.tags.length > 0 && (
          <div className="mt-auto hidden md:flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function ProjectLightbox({ items, activeIndex, onClose, onNavigate }) {
  const project = items[activeIndex];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % items.length);
      if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
              {project.systemCode || "SYS"}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full px-3 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            Close ✕
          </button>
        </div>

        {/* Full uncropped image */}
        <div className="bg-slate-950 flex items-center justify-center max-h-[55vh] overflow-hidden">
          <img
            src={project.image}
            alt={project.alt || project.title}
            className="w-full h-full max-h-[55vh] object-contain"
          />
        </div>

        {/* Project details */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              {project.title}
            </h3>
            <span className="text-xs font-medium text-slate-500 shrink-0">
              {project.year || "Completed"}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-500">
            {[project.client, project.location].filter(Boolean).join(" · ")}
          </p>

          {project.summary && (
            <p className="text-sm text-slate-700 leading-relaxed pt-1">
              {project.summary}
            </p>
          )}

          {Array.isArray(project.tags) && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Prev / Next footer */}
        {items.length > 1 && (
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-100 bg-slate-50">
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectGallery({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      const orderA = SYSTEM_ORDER[a.systemCode] ?? 99;
      const orderB = SYSTEM_ORDER[b.systemCode] ?? 99;
      if (orderA !== orderB) return orderA - orderB;

      // Put system samples before raw installation numbers inside the same system
      const isSampleA = String(a.image || "").includes("-sample") ? 0 : 1;
      const isSampleB = String(b.image || "").includes("-sample") ? 0 : 1;
      if (isSampleA !== isSampleB) return isSampleA - isSampleB;

      const yearA = parseInt(a.year, 10) || 0;
      const yearB = parseInt(b.year, 10) || 0;
      return yearB - yearA;
    });
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return sortedProjects;
    return sortedProjects.filter(
      (p) => p.systemCode === activeFilter || p.category === activeFilter
    );
  }, [sortedProjects, activeFilter]);

  const groupedSections = useMemo(() => {
    if (activeFilter !== "ALL") return null;
    const map = new Map();
    for (const p of filteredProjects) {
      const key = p.systemCode || "OTHER";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(p);
    }
    return Array.from(map.entries()).map(([code, items]) => ({
      code,
      title: SYSTEM_LABELS[code] || items[0]?.track || "Projects",
      items,
    }));
  }, [activeFilter, filteredProjects]);

  const openLightbox = (project) => {
    const idx = filteredProjects.findIndex(
      (p) => p.slug === project.slug && p.image === project.image
    );
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Horizontal Scrollable Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                setActiveFilter(filter.id);
                setLightboxIndex(null);
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Grouped Swipe Rows (Mobile) / 3-Col Grid (Desktop) when "All" is selected */}
      {groupedSections ? (
        <div className="space-y-8 sm:space-y-10">
          {groupedSections.map((section) => (
            <section key={section.code} className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {section.title}
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  {section.items.length} items{" "}
                  <span className="md:hidden">· Swipe →</span>
                </span>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {section.items.map((project, idx) => (
                  <ProjectCard
                    key={project.slug || `${project.image}-${idx}`}
                    project={project}
                    onOpen={openLightbox}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Filtered View: Compact 2-Column Photo Grid on Mobile, 3-Column on Laptop */
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug || `${project.image}-${idx}`}
              project={project}
              onOpen={openLightbox}
              compact
            />
          ))}
        </div>
      )}

      {/* Full-Screen Lightbox / Detail Modal */}
      {lightboxIndex !== null && (
        <ProjectLightbox
          items={filteredProjects}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";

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

function ProjectCard({ project }) {
  return (
    <article className="snap-start shrink-0 w-[85vw] sm:w-[320px] md:w-auto bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={project.image}
          alt={project.alt || project.title}
          loading="lazy"
          className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
            {project.systemCode || "SYS"}
          </span>
          <span className="text-xs text-slate-500 font-medium">
            {project.year || "Completed"}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-1">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-slate-500 mb-2">
          {[project.client, project.location].filter(Boolean).join(" · ")}
        </p>

        {project.summary && (
          <p className="text-sm text-slate-600 line-clamp-2 mb-3">
            {project.summary}
          </p>
        )}

        {Array.isArray(project.tags) && project.tags.length > 0 && (
          <div className="mt-auto flex flex-nowrap md:flex-wrap gap-1.5 overflow-x-auto md:overflow-visible pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="shrink-0 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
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

export default function ProjectGallery({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState("ALL");

  // Explicit sort: systemCode order first, then newest year first
  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      const orderA = SYSTEM_ORDER[a.systemCode] ?? 99;
      const orderB = SYSTEM_ORDER[b.systemCode] ?? 99;
      if (orderA !== orderB) return orderA - orderB;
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

  // Group by systemCode when viewing "ALL" so each category gets its own swipe row on mobile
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

  return (
    <div className="space-y-8">
      {/* Horizontal Scrollable Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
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
        <div className="space-y-10">
          {groupedSections.map((section) => (
            <section key={section.code} className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  {section.title}
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  {section.items.length} projects{" "}
                  <span className="md:hidden">· Swipe →</span>
                </span>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {section.items.map((project, idx) => (
                  <ProjectCard
                    key={project.slug || `${project.image}-${idx}`}
                    project={project}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Filtered Single View: Responsive Grid on both Mobile & Desktop */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug || `${project.image}-${idx}`}
              project={project}
            />
          ))}
        </div>
      )}
    </div>
  );
}

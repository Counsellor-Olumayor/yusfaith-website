import Link from "next/link";
import ArchiveDossierBanner from "@/components/ArchiveDossierBanner";
import {
  BLIND_STYLE_ILLUSTRATIONS,
  COMPANY_PROFILE,
  PARTITION_GALLERY,
  PENDING_PROJECT_SLOTS,
  PROJECT_STORIES,
  PROJECT_TRACKS,
  SYSTEMS_CATALOG,
} from "@/.github/data/projects";

function toTrackAnchor(track) {
  return `track-${track
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

function groupProjectsByTrack(stories, pendingSlots) {
  const combined = [
    ...stories.map((item) => ({ ...item, isPendingSlot: false })),
    ...pendingSlots.map((item) => ({ ...item, isPendingSlot: true })),
  ];

  const grouped = new Map(PROJECT_TRACKS.map((track) => [track, []]));

  for (const item of combined) {
    const targetTrack = grouped.has(item.track)
      ? item.track
      : PROJECT_TRACKS[0];
    grouped.get(targetTrack).push(item);
  }

  return PROJECT_TRACKS.map((track) => ({
    track,
    anchor: toTrackAnchor(track),
    items: grouped.get(track) || [],
  }));
}

function ProjectCard({ project }) {
  const hasImage = Boolean(project.image) && project.status !== "pending-media";

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[16/10] w-full bg-slate-100">
        {hasImage ? (
          <img
            src={project.image}
            alt={project.alt || project.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-4 text-center text-slate-500">
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
              Plate Pending
            </span>
            <p className="text-xs">Photo &amp; final site plate staging</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-800">
              {project.systemCode || "SYS"}
            </span>
            <span>{project.year || "Completed"}</span>
          </div>

          <h3 className="text-base font-semibold text-slate-900">
            {project.title}
          </h3>

          <p className="text-xs text-slate-600">
            {[project.client, project.location].filter(Boolean).join(" · ")}
          </p>

          {project.summary && (
            <p className="text-sm leading-relaxed text-slate-700">
              {project.summary}
            </p>
          )}
        </div>

        {Array.isArray(project.scope) && project.scope.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {project.scope.map((entry) => (
              <li
                key={entry}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700"
              >
                {entry}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const trackGroups = groupProjectsByTrack(
    PROJECT_STORIES,
    PENDING_PROJECT_SLOTS
  );

  return (
    <main className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {COMPANY_PROFILE.rcNumber} · Completed Site Installations Across Nigeria
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Architectural Glazing, Screening &amp; Project Archive
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Explore our system specifications and verified installations organized
          by procurement track—including architectural insect and treated
          vector-control screening.
        </p>
      </header>

      <ArchiveDossierBanner variant="compact" />

      <section aria-labelledby="specs-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="specs-heading"
              className="text-2xl font-bold text-slate-900"
            >
              System Specifications (SYS-01 to SYS-06)
            </h2>
            <p className="text-sm text-slate-600">
              Standardized glazing, security fabrication, fit-out, and insect
              screening assemblies.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Request BOQ / Quote
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SYSTEMS_CATALOG.map((sys) => (
            <div
              key={sys.code}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="space-y-2">
                <span className="inline-block rounded bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
                  {sys.code}
                </span>
                <h3 className="text-lg font-semibold text-slate-900">
                  {sys.name}
                </h3>
                <p className="text-sm text-slate-600">{sys.spec}</p>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <strong className="font-semibold text-slate-700">
                  Ideal for:
                </strong>{" "}
                {sys.idealFor}
              </p>
            </div>
          ))}
        </div>
      </section>

      <nav
        aria-label="Project tracks"
        className="sticky top-0 z-10 -mx-4 flex gap-2 overflow-x-auto border-y border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border"
      >
        {trackGroups.map(({ track, anchor, items }) => (
          <a
            key={anchor}
            href={`#${anchor}`}
            className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100"
          >
            {track} ({items.length})
          </a>
        ))}
      </nav>

      <div className="space-y-14">
        {trackGroups.map(({ track, anchor, items }) => (
          <section
            key={anchor}
            id={anchor}
            aria-labelledby={`${anchor}-heading`}
            className="scroll-mt-20 space-y-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-2">
              <h2
                id={`${anchor}-heading`}
                className="text-2xl font-bold text-slate-900"
              >
                {track}
              </h2>
              <span className="text-xs font-medium text-slate-500">
                {items.length} {items.length === 1 ? "record" : "records"}
              </span>
            </div>

            {items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
                No records staged under this track yet. Add an entry with{" "}
                <code className="rounded bg-slate-200 px-1 py-0.5 text-xs">
                  track: &quot;{track}&quot;
                </code>{" "}
                in <code className="text-xs">.github/data/projects.js</code>.
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((project) => (
                  <ProjectCard
                    key={`${anchor}-${project.slug}-${project.image || "pending"}`}
                    project={project}
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {Array.isArray(PARTITION_GALLERY) && PARTITION_GALLERY.length > 0 && (
        <section className="space-y-4 border-t border-slate-200 pt-8">
          <h2 className="text-xl font-bold text-slate-900">
            Reference Fit-Out Plates
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {PARTITION_GALLERY.map((src) => (
              <div
                key={src}
                className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
              >
                <img
                  src={src}
                  alt="Partition and interior glazing reference plate"
                  className="aspect-[4/3] h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {Array.isArray(BLIND_STYLE_ILLUSTRATIONS) &&
        BLIND_STYLE_ILLUSTRATIONS.length > 0 && (
          <section className="space-y-4 border-t border-slate-200 pt-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Available Blind & Shading Styles
              </h2>
              <p className="text-sm text-slate-600">
                Illustrative style options available for custom fabrication and
                office fit-outs.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {BLIND_STYLE_ILLUSTRATIONS.map((style) => (
                <div
                  key={style.id}
                  className="flex flex-col items-center rounded-lg border border-slate-200 bg-white p-3 text-center"
                >
                  <img
                    src={style.image}
                    alt={style.label}
                    className="aspect-square w-full object-contain"
                    loading="lazy"
                  />
                  <span className="mt-2 text-xs font-medium text-slate-700">
                    {style.label}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

    </main>
  );
}

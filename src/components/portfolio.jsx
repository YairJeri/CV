import { useState } from "preact/hooks";

export default function Portfolio({ projects, lang, t, base = "" }) {
    const [selectedTag, setSelectedTag] = useState("All");
    const isEs = lang === "es";

    const allTags = Array.from(new Set(projects.flatMap(p => p.data.tags)));

    const filteredProjects =
        selectedTag === "All"
            ? projects
            : projects.filter(p => p.data.tags.includes(selectedTag));

    const orderedProjects = [...filteredProjects].sort((a, b) => {
        const orderDiff = (a.data.order ?? 99) - (b.data.order ?? 99);
        return orderDiff !== 0 ? orderDiff : a.data.title.localeCompare(b.data.title);
    });

    const featuredProject =
        selectedTag === "All"
            ? orderedProjects.find(p => p.data.featured)
            : null;
    const remainingProjects = featuredProject
        ? orderedProjects.filter(p => p !== featuredProject)
        : orderedProjects;

    const coreTrio = selectedTag === "All" ? remainingProjects.slice(0, 3) : remainingProjects;
    const archiveProjects = selectedTag === "All" ? remainingProjects.slice(3) : [];

    const cleanBase = base.replace(/\/$/, "");

    return (
        <section id="Portfolio" className="relative">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 block mb-2">
                        {t.portfolio.badge}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight mb-2">
                        {t.portfolio.title}
                    </h2>
                    <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed">
                        {t.portfolio.description}
                    </p>
                </div>
            </div>

            {/* Tag Filter Pills */}
            <div className="flex flex-wrap gap-1.5 mb-8 items-center">
                <button
                    onClick={() => setSelectedTag("All")}
                    className={`px-3 py-1 rounded-lg text-xs font-mono transition-all border ${
                        selectedTag === "All"
                            ? "bg-white text-black border-white font-bold"
                            : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/20"
                    }`}
                >
                    {t.portfolio.allTag} ({projects.length})
                </button>
                {allTags.map(tag => (
                    <button
                        key={tag}
                        onClick={() => setSelectedTag(tag)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono transition-all border ${
                            selectedTag === tag
                                ? "bg-sky-400 text-black border-sky-400 font-bold"
                                : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/20"
                        }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            {/* Tier 1: Flagship Spotlight */}
            {featuredProject && (() => {
                const featuredId = (featuredProject.id || featuredProject.slug || "").split("/").pop();
                return (
                    <div className="mb-8 group rounded-2xl bg-surface/90 border border-sky-400/25 shadow-2xl overflow-hidden hover:border-sky-400/50 transition-all duration-300">
                        <div className="flex items-center justify-between px-5 py-2.5 border-b border-white/[0.06] bg-black/40 text-[11px] font-mono">
                            <span className="text-sky-400 font-semibold flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                {isEs ? "ÚLTIMO PROYECTO · 2026" : "LATEST PROJECT · 2026"}
                            </span>
                            <span className="text-zinc-500">
                                {featuredProject.data.tags.slice(0, 3).join(" · ")}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12">
                            <div className="lg:col-span-5 relative aspect-video lg:aspect-auto overflow-hidden bg-black border-b lg:border-b-0 lg:border-r border-white/[0.06]">
                                <img
                                    src={featuredProject.optimizedImage?.src ?? featuredProject.data.image}
                                    alt={featuredProject.data.title}
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                                />
                            </div>
                            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight mb-3 group-hover:text-sky-300 transition-colors">
                                        {featuredProject.data.title}
                                    </h3>
                                    <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                                        {featuredProject.data.description}
                                    </p>

                                    {featuredProject.data.metrics && featuredProject.data.metrics.length > 0 && (
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                                            {featuredProject.data.metrics.map(metric => (
                                                <div
                                                    key={metric}
                                                    className="px-2.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.07] text-sky-300 text-[11px] font-mono font-semibold text-center"
                                                >
                                                    {metric}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="flex flex-wrap gap-1.5 mb-6">
                                        {featuredProject.data.tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/50 text-zinc-400 border border-white/[0.06]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/[0.06]">
                                    <a
                                        href={`${cleanBase}/${lang}/portfolio/${featuredId}`}
                                        className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-mono font-bold bg-white hover:bg-sky-300 text-black transition-colors"
                                    >
                                        {t.portfolio.caseStudy}
                                    </a>
                                    {featuredProject.data.url && (
                                        <a
                                            href={featuredProject.data.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-mono font-semibold text-emerald-300 hover:text-black bg-emerald-500/10 hover:bg-emerald-400 border border-emerald-500/25 transition-colors"
                                        >
                                            {t.portfolio.seeWebsite} ↗
                                        </a>
                                    )}
                                    {featuredProject.data.github && (
                                        <a
                                            href={featuredProject.data.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs font-mono text-zinc-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] transition-colors"
                                        >
                                            {t.portfolio.sourceCode}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })()}

            {/* Tier 2: Core Engineering Trio */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {coreTrio.map((project) => {
                    const projectId = (project.id || project.slug || "").split("/").pop();
                    return (
                        <div
                            key={project.data.title}
                            className="group flex flex-col rounded-2xl bg-surface/80 border border-white/[0.08] overflow-hidden hover:border-white/25 transition-all duration-300"
                        >
                            <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-white/[0.06]">
                                <img
                                    src={project.optimizedImage?.src ?? project.data.image}
                                    alt={project.data.title}
                                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                                    loading="lazy"
                                />
                            </div>

                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-base font-heading font-bold text-white tracking-tight mb-2 group-hover:text-sky-300 transition-colors">
                                    {project.data.title}
                                </h3>
                                <p className="text-xs text-zinc-400 leading-relaxed mb-4 flex-1 line-clamp-3">
                                    {project.data.description}
                                </p>

                                <div className="flex flex-wrap gap-1 mb-4">
                                    {project.data.tags.slice(0, 4).map(tag => (
                                        <span
                                            key={tag}
                                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/50 text-zinc-400 border border-white/[0.05]"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2 pt-3 border-t border-white/[0.06] mt-auto">
                                    <a
                                        href={`${cleanBase}/${lang}/portfolio/${projectId}`}
                                        className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white/[0.05] hover:bg-white text-zinc-200 hover:text-black border border-white/[0.08] transition-colors"
                                    >
                                        {t.portfolio.caseStudy}
                                    </a>
                                    {project.data.url && (
                                        <a
                                            href={project.data.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg text-xs font-mono text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 transition-colors"
                                        >
                                            Demo ↗
                                        </a>
                                    )}
                                    {project.data.github && (
                                        <a
                                            href={project.data.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="ml-auto text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                                        >
                                            GitHub ↗
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Tier 3: Additional & Academic Projects (Compact Archive) */}
            {archiveProjects.length > 0 && (
                <div className="mt-10 pt-8 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                            {isEs ? "Otros Proyectos y Exploraciones" : "Additional Projects & Explorations"}
                        </h3>
                        <span className="text-xs font-mono text-zinc-500">
                            {archiveProjects.length} {isEs ? "proyectos" : "projects"}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {archiveProjects.map((project) => {
                            const projectId = (project.id || project.slug || "").split("/").pop();
                            return (
                                <div
                                    key={project.data.title}
                                    className="group p-4 rounded-xl bg-surface/60 border border-white/[0.07] hover:border-white/20 transition-all flex flex-col justify-between gap-3"
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-3 mb-1.5">
                                            <a
                                                href={`${cleanBase}/${lang}/portfolio/${projectId}`}
                                                className="text-sm font-heading font-bold text-white group-hover:text-sky-300 transition-colors"
                                            >
                                                {project.data.title}
                                            </a>
                                            <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono">
                                                {project.data.github && (
                                                    <a
                                                        href={project.data.github}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="text-zinc-400 hover:text-white"
                                                    >
                                                        GitHub ↗
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                                            {project.data.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.05]">
                                        <div className="flex flex-wrap gap-1">
                                            {project.data.tags.slice(0, 3).map(tag => (
                                                <span
                                                    key={tag}
                                                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-zinc-400 border border-white/[0.05]"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <a
                                            href={`${cleanBase}/${lang}/portfolio/${projectId}`}
                                            className="text-[11px] font-mono text-sky-400 hover:text-sky-300 shrink-0"
                                        >
                                            {t.portfolio.caseStudy}
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}

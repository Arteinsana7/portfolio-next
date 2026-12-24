import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, categoryLabels } from "@/data/projects";
import PopIn from "@/components/ui/PopIn";
import ProjectIntro from "@/components/ui/ProjectIntro";
import { FloatingNav } from "@/components/ui/FloatingNav";

// Same bar as the home page, with its own links. Links must start with "/"
const projectNavItems = [
    { name: "← Projets", link: "/#projects" },
    { name: "Accueil", link: "/" },
    { name: "Contact", link: "/#contact", side: "right" as const },
];

// Static export: only the slugs listed here exist, anything else is a 404
// export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) return {};
    return {
        title: `${project.title} | Eliana Yepez`,
        description: project.des,
        openGraph: {
            title: project.title,
            description: project.des,
            images: project.img ? [project.img] : [],
        },
    };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
    const index = projects.findIndex((p) => p.slug === params.slug);
    if (index === -1) notFound();

    const project = projects[index];
    const { body, iconLists, link, year, context, categories } = project;

    // Next project (loops back to the first one at the end of the list)
    const next = projects[(index + 1) % projects.length];

    // Only show the info blocks that actually have a value
    const infos = [
        year && { label: "Année", value: year },
        context && { label: "Contexte", value: context },
        { label: "Catégorie", value: categories.map((c) => categoryLabels[c]).join(" · ") },
    ].filter(Boolean) as { label: string; value: string }[];

    return (
        <>
            {/* Full-page intro: color + title, then the image opens, then the band */}
            <ProjectIntro project={project} />
            <FloatingNav
                navItems={projectNavItems}
                ariaLabel="Navigation du projet"
                hideOnScroll={false}
            />

            <section className="section px-6 md:px-10 dark:text-white text-black">
                <div className="mx-auto w-full max-w-[92vw] lg:max-w-[75vw]">
                    {/* Info blocks: year, context, category */}
                    <PopIn>
                        <dl className="grid gap-6 md:grid-cols-3">
                            {infos.map((info) => (
                                <div key={info.label}>
                                    <dt className="text-xs font-bold uppercase tracking-wide opacity-60">
                                        {info.label}
                                    </dt>
                                    <dd className="mt-1 text-lg">{info.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </PopIn>

                    {/* Long text (only if provided) + technologies */}
                    {(body || iconLists.length > 0) && (
                        <PopIn className="mt-12">
                            <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
                                {body && (
                                    <p className="max-w-prose whitespace-pre-line text-lg leading-relaxed">
                                        {body}
                                    </p>
                                )}
                                {iconLists.length > 0 && (
                                    <ul className="flex flex-wrap content-start gap-3" aria-label="Technologies utilisées">
                                        {iconLists.map((icon) => (
                                            <li
                                                key={icon}
                                                className="flex h-12 w-12 items-center justify-center rounded-full border border-current/30 bg-black-200 p-2.5"
                                            >
                                                {/* Decorative icon */}
                                                <img src={icon} alt="" className="h-full w-full object-contain" />
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </PopIn>
                    )}

                    {link && (
                        <PopIn className="mt-10">
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block border-2 border-current px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                            >
                                Voir le projet en ligne ↗
                                <span className="sr-only"> (s’ouvre dans un nouvel onglet)</span>
                            </a>
                        </PopIn>
                    )}

                    {/* Next project */}
                    <PopIn className="mt-24 border-t border-current/30 pt-8">
                        <Link href={`/projets/${next.slug}`} className="group block">
                            <p className="text-xs font-bold uppercase tracking-wide opacity-60">
                                Projet suivant
                            </p>
                            <p className="mt-2 text-3xl font-black uppercase tracking-tight transition-transform group-hover:translate-x-2 md:text-5xl">
                                {next.title} →
                            </p>
                        </Link>
                    </PopIn>
                </div>
            </section>
        </>
    );
}
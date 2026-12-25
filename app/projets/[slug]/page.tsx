import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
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

    // Next project (loops back to the first one at the end of the list)
    const next = projects[(index + 1) % projects.length];

    return (
        <>
            {/* Full-page intro: color + title, then the image opens.
                The colored band under the image holds all the project information
                (category, year, technologies, link, and the "more details" panel) */}
            <ProjectIntro project={project} />
            <FloatingNav
                navItems={projectNavItems}
                ariaLabel="Navigation du projet"
                hideOnScroll={false}
            />

            {/* Next project */}
            <section className="section px-6 md:px-10 dark:text-white text-black">
                <div className="mx-auto w-full max-w-[92vw] lg:max-w-[75vw]">
                    <PopIn>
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
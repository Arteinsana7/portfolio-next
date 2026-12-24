"use client";
import { useState } from "react";
import { projects, categoryLabels, type Category } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import RevealHeading from "./RevealHeading";


type Filter = "all" | Category;
const filters: Filter[] = ["all", "identite", "ux-ui", "developpement"];

export default function Projects() {
    const [filter, setFilter] = useState<Filter>("all");
    const visible =
        filter === "all"
            ? projects
            : projects.filter((p) => p.categories.includes(filter));

    return (
        <section className="section px-6 md:px-10" id="projects">
            <RevealHeading>
                Mes <span className="text-purple">projets</span>
            </RevealHeading>

            <div
                role="group"
                aria-label="Filtrer les projets par catégorie"
                className="mb-12 flex flex-wrap justify-center gap-3"
            >
                {filters.map((f) => (
                    <button
                        key={f}
                        type="button"
                        aria-pressed={filter === f}
                        onClick={() => setFilter(f)}
                        className={`border-2 border-current px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors ${filter === f
                            ? "bg-black text-white dark:bg-white dark:text-black"
                            : "hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                            } dark:text-white text-black`}
                    >
                        {f === "all" ? "Tout" : categoryLabels[f]}
                    </button>
                ))}
            </div>

            <div className="flex w-full flex-col gap-16 md:gap-24">
                {visible.map((p) => (

                    <ProjectCard key={p.id} project={p} />

                ))}
            </div>
        </section>
    );
}
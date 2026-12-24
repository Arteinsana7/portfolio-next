"use client";
import Link from "next/link";
import { categoryLabels, type Project } from "@/data/projects";
import LazyVideo from "./LazyVideo";

export default function ProjectCard({ project }: { project: Project }) {
    const { title, img, imgMobile, video, videoMobile, slug, year, categories } = project;

    const mediaClass = "h-full w-full object-cover";

    return (
        <Link href={`/projets/${slug}`} className="group block w-full">
            {/* Frame: portrait on mobile, wide on desktop. Media fills it exactly */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-black-200 md:aspect-[16/9]">
                {video || videoMobile ? (
                    <>
                        {/* Mobile video: only visible below md, so only it plays there */}
                        {videoMobile && (
                            <LazyVideo
                                src={videoMobile}
                                poster={imgMobile ?? img}
                                className={`${mediaClass} md:hidden`}
                            />
                        )}
                        {/* Desktop video: hidden on mobile when a mobile version exists */}
                        {video && (
                            <LazyVideo
                                src={video}
                                poster={img}
                                className={`${mediaClass} ${videoMobile ? "hidden md:block" : ""}`}
                            />
                        )}
                    </>
                ) : img ? (
                    <picture className="block h-full w-full">
                        {/* The browser downloads only the matching file */}
                        {imgMobile && <source media="(max-width: 767px)" srcSet={imgMobile} />}
                        <img
                            src={img}
                            // Empty alt: the title below is part of the same link
                            alt=""
                            loading="lazy"
                            className={mediaClass}
                        />
                    </picture>
                ) : null}
            </div>

            {/* Title and year on one line, categories below */}
            <div className="mt-4 flex items-baseline justify-between gap-4 dark:text-white text-black">
                <h3 className="text-2xl font-black uppercase tracking-tight md:text-4xl">
                    {title}
                </h3>
                {year && <span className="text-sm opacity-70 md:text-base">({year})</span>}
            </div>
            <p className="mt-1 text-sm opacity-70 dark:text-white text-black">
                {categories.map((c) => categoryLabels[c]).join(" · ")}
            </p>
        </Link>
    );
}
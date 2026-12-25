


import type { Metadata } from "next";
import PageIntro from "@/components/ui/PageIntro";
import { FloatingNav } from "@/components/ui/FloatingNav";
import Experience from "@/components/Experience";
import Approach from "@/components/Approach";

// Same bar as the home page, with its own links. Links must start with "/",
// so they go to the home page instead of looking for the section on this page.
// "About" is the current page: it stays in italic
const aboutNavItems = [
    { name: "← Accueil", link: "/" },
    { name: "About", link: "/a-propos" },
    { name: "Contact", link: "/#contact", side: "right" as const },
];

export const metadata: Metadata = {
    title: "À propos",
    description:
        "Eliana, designeuse digitale et développeuse front end. Créative 360°, typographie et identité visuelle.",
};

export default function AboutPage() {
    return (
        <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-clip mx-auto md:p-0">
            <div className="w-full">
                {/* The bar stays visible while scrolling, like on the project pages */}
                <FloatingNav
                    navItems={aboutNavItems}
                    ariaLabel="Navigation"
                    hideOnScroll={false}
                />

                {/* openAt: the title is long, so the opening waits for the letters to be read */}
                <PageIntro title="Bonjour, je suis Eliana" openAt={1800}>
                    {/* Placeholder: this is what opens from the center. It will be replaced by an image,
                        a video or the first block of the page */}
                    <div className="main-grid h-full content-center">
                        <p className="col-span-full text-xl font-black text-white md:col-start-6 md:text-3xl">
                            Ici s’ouvrira ta présentation.
                        </p>
                    </div>
                </PageIntro>

                <Experience />
                <Approach />
            </div>
        </main>
    );
}
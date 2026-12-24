// import Image from "next/image";
import Hero from "../components/Hero";
import Grid from "../components/Grid";
import GraphicProjects from "../components/GraphicProjets";

import { FloatingNav } from "../components/ui/FloatingNav";
import { navItems } from "@/data";
import RecentProjects from "@/components/RecentProjects";
import Experience from "@/components/Experience";
import Approach from "@/components/Approach";
import Foother from "@/components/Foother";
import Projects from "@/components/ui/Projects";
const Home = () => {
  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-clip mx-auto sm:px-10 md:p-0">
      <div className=" w-full ">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <Projects />
        {/* <RecentProjects />
        <GraphicProjects /> */}
        <Experience />
        <Approach />
        <Foother />
      </div>
    </main>
  );
};

export default Home;
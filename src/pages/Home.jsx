import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Achievements } from "@/sections/Achievements";
import { FocusAreas } from "@/sections/FocusAreas";
import { FeaturedProjects } from "@/sections/FeaturedProjects";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";

export const Home = () => (
  <>
    <title>Nam Hoang | Software, AI & Data</title>
    <Hero />
    <About />
    <Achievements />
    <FocusAreas />
    <FeaturedProjects />
    <Testimonials />
    <Contact />
  </>
);

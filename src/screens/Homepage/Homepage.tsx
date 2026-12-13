"use client";

import { Articles, Education, Experience, Hero, Projects } from "@/components/layouts";
import { Footer, Navbar } from "@/components/templates";
import type { Article, Experience as ExperienceType, Project } from "../../../sanity";
import type { Education as EducationType } from "../../../sanity/types/education";

interface HomeProps {
  experiences?: ExperienceType[];
  educations?: EducationType[];
  projects?: Project[];
  articles?: Article[];
}

export default function Home({ experiences, educations, projects, articles }: HomeProps) {
  return (
    <main>
      <Navbar logoText="Henrique" highlightedText="Costa" />
      <Hero />
      <Experience initialData={experiences} />
      <Education initialData={educations} />
      <Projects initialData={projects} />
      <Articles initialData={articles} />
      <Footer />
    </main>
  );
}

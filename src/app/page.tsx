import { HomepageScreen } from "@/screens";
import { getArticles, getEducations, getExperiences, getProjects } from "@/services";

// A failed fetch passes undefined, so the section falls back to loading on the client.
const orUndefined = <T,>(request: Promise<T>) => request.catch(() => undefined);

export default async function Home() {
  const [experiences, educations, projects, articles] = await Promise.all([
    orUndefined(getExperiences()),
    orUndefined(getEducations()),
    orUndefined(getProjects()),
    orUndefined(getArticles()),
  ]);

  return (
    <HomepageScreen
      experiences={experiences}
      educations={educations}
      projects={projects}
      articles={articles}
    />
  );
}

'use client';

import { Project } from "@/components/layouts";
import type { Project as ProjectType } from "../../../sanity";

interface ProjectScreenProps {
   projectSlug: string;
   initialProject?: ProjectType | null;
}

export default function ProjectScreen({ projectSlug, initialProject }: ProjectScreenProps) {
    return (
        <Project projectSlug={projectSlug} initialProject={initialProject} />
    )
}
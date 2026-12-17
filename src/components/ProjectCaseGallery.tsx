"use client";
import { useState } from "react";
import type { Project } from "@/content/projects";
import { ProjectStage } from "./ProjectStage";
import styles from "./ProjectExplorer.module.css";
export function ProjectCaseGallery({ project }: { project: Project }) {
  const [screen, setScreen] = useState(0);
  return (
    <div className={styles.caseGallery}>
      <ProjectStage
        project={project}
        screenIndex={screen}
        onScreenChange={setScreen}
      />
    </div>
  );
}

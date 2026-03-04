"use client";

import { Project } from "@/types";
import { ExternalLink, Github } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <ScrollReveal delay={0.1 * index}>
      <motion.article
        className="card-glow group rounded-lg border border-border bg-card p-6 transition-all duration-300"
        whileHover={{
          borderColor: "var(--muted-foreground)",
          y: -2,
          transition: { duration: 0.2 },
        }}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold text-card-foreground group-hover:text-foreground transition-colors">
              {project.title}
            </h3>
            <div className="flex shrink-0 items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-all hover:text-foreground hover:scale-110"
                  aria-label={`${project.title} GitHub`}
                >
                  <Github size={16} />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-all hover:text-foreground hover:scale-110"
                  aria-label={`${project.title} canlı site`}
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground/70"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </ScrollReveal>
  );
}

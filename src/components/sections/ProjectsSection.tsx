"use client";

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projeler" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <ScrollReveal>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Projeler
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Üzerinde çalıştığım bazı projeler.
          </p>
        </ScrollReveal>

        {featuredProjects.length > 0 && (
          <div className="mt-10 grid gap-4">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}

        {otherProjects.length > 0 && (
          <>
            <ScrollReveal className="mt-12">
              <h3 className="text-lg font-medium text-muted-foreground">
                Diğer Projeler
              </h3>
            </ScrollReveal>
            <div className="mt-4 grid gap-4">
              {otherProjects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i + featuredProjects.length}
                />
              ))}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}

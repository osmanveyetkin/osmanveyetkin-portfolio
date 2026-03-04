"use client";

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { experiences, education, courses } from "@/data/experience";
import { skills } from "@/data/skills";
import { GraduationCap, Award } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="deneyim" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        {/* İş Deneyimi */}
        <ScrollReveal>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Deneyim
          </h2>
        </ScrollReveal>

        <div className="mt-10 space-y-10">
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.id} delay={0.1 * i}>
              <div className="group relative border-l-2 border-border pl-6">
                <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-muted-foreground" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-xs font-medium tracking-wide text-muted-foreground/70">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
                {exp.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {exp.highlights.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Eğitim */}
        <div id="egitim" className="mt-16 scroll-mt-20">
          <ScrollReveal>
            <div className="flex items-center gap-3">
              <GraduationCap size={22} className="text-foreground" />
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                Eğitim
              </h3>
            </div>
          </ScrollReveal>

          <div className="mt-8 space-y-8">
            {education.map((edu, i) => (
              <ScrollReveal key={edu.id} delay={0.1 * i}>
                <div className="group relative border-l-2 border-border pl-6">
                  <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-muted-foreground" />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="text-base font-semibold text-foreground">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-0.5">
                      <span className="text-xs font-medium tracking-wide text-muted-foreground/70">
                        {edu.period}
                      </span>
                      {edu.gpa && (
                        <span className="text-xs font-semibold text-foreground">
                          GPA: {edu.gpa}
                        </span>
                      )}
                    </div>
                  </div>
                  {edu.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {edu.highlights.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Sertifikalar */}
        <div className="mt-16">
          <ScrollReveal>
            <div className="flex items-center gap-3">
              <Award size={22} className="text-foreground" />
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                Sertifikalar
              </h3>
            </div>
          </ScrollReveal>

          <div className="mt-6 grid gap-3">
            {courses.map((course, i) => (
              <ScrollReveal key={course.id} delay={0.05 * i}>
                <div className="flex items-center justify-between rounded-lg border border-border bg-card px-5 py-3.5 transition-all duration-300 hover:border-muted-foreground/20">
                  <div>
                    <p className="text-sm font-medium text-card-foreground">
                      {course.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {course.provider} &middot; {course.period}
                    </p>
                  </div>
                  {course.ongoing ? (
                    <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                      Devam Ediyor
                    </span>
                  ) : course.grade ? (
                    <span className="shrink-0 text-sm font-semibold text-foreground">
                      {course.grade}/100
                    </span>
                  ) : null}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Yetenekler */}
        <div className="mt-16">
          <ScrollReveal>
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Yetenekler
            </h3>
          </ScrollReveal>

          <div className="mt-6 space-y-6">
            {skills.map((category, i) => (
              <ScrollReveal key={category.category} delay={0.1 * i}>
                <div>
                  <h4 className="mb-3 text-sm font-medium uppercase tracking-widest text-muted-foreground/70">
                    {category.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <SkillBadge key={skill} skill={skill} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

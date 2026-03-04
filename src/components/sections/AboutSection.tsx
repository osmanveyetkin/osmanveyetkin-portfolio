"use client";

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { aboutText } from "@/data/site";

export function AboutSection() {
  return (
    <section id="hakkimda" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <ScrollReveal>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Hakkımda
          </h2>
        </ScrollReveal>

        <div className="mt-8 space-y-4">
          {aboutText.map((paragraph, i) => (
            <ScrollReveal key={i} delay={0.1 * (i + 1)}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {paragraph}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

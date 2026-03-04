"use client";

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/data/site";
import { Mail, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  return (
    <section id="iletisim" className="scroll-mt-20 py-20 md:py-28">
      <Container>
        <ScrollReveal>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            İletişim
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
            Bir projeniz mi var ya da sadece merhaba demek mi istiyorsunuz?
            Bana ulaşmaktan çekinmeyin.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="mt-10">
          <a
            href={`mailto:${siteConfig.links.email}`}
            className="group inline-flex items-center gap-3 rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-muted-foreground/20 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
              <Mail size={18} className="text-muted-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                E-posta Gönder
              </span>
              <span className="text-sm text-muted-foreground">
                {siteConfig.links.email}
              </span>
            </div>
            <ArrowUpRight
              size={16}
              className="ml-auto text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-muted-foreground"
            />
          </a>
        </ScrollReveal>
      </Container>
    </section>
  );
}

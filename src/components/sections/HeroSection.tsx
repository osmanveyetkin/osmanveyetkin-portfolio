"use client";

import { Container } from "@/components/layout/Container";
import { siteConfig, heroTagline } from "@/data/site";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const Wrapper = prefersReducedMotion ? "div" : motion.div;
  const Item = prefersReducedMotion ? "div" : motion.div;

  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center pt-16 overflow-hidden">
      {/* Subtle radial gradient bg */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-foreground/[0.02] blur-3xl" />
      </div>

      <Container>
        <Wrapper
          {...(!prefersReducedMotion && {
            variants: containerVariants,
            initial: "hidden",
            animate: "visible",
          })}
          className="flex flex-col items-start gap-6"
        >
          <Item
            {...(!prefersReducedMotion && { variants: itemVariants })}
          >
            <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
              Merhaba, ben
            </p>
          </Item>

          <Item
            {...(!prefersReducedMotion && { variants: itemVariants })}
          >
            <h1 className="text-5xl font-bold tracking-tight text-foreground md:text-7xl">
              {siteConfig.name}
              <span className="text-muted-foreground">.</span>
            </h1>
          </Item>

          <Item
            {...(!prefersReducedMotion && { variants: itemVariants })}
          >
            <p className="text-xl text-muted-foreground md:text-2xl font-light">
              {siteConfig.title}
            </p>
          </Item>

          <Item
            {...(!prefersReducedMotion && { variants: itemVariants })}
          >
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground/80">
              {heroTagline}
            </p>
          </Item>

          {/* Animated stats bar - outplane style */}
          <Item
            {...(!prefersReducedMotion && { variants: itemVariants })}
            className="w-full mt-4"
          >
            <div className="flex flex-wrap items-center gap-8 rounded-lg border border-border bg-card/50 px-6 py-4 backdrop-blur-sm">
              {[
                { value: "3.91", label: "GPA — Bölüm 1." },
                { value: "25+", label: "GitHub Repos" },
                { value: "4+", label: "Sertifika" },
                { value: "6+", label: "Yıl Deneyim" },
              ].map((stat, i) => (
                <div key={stat.label} className="flex flex-col">
                  <motion.span
                    className="text-xl font-semibold text-foreground font-mono"
                    initial={!prefersReducedMotion ? { opacity: 0, scale: 0.5 } : undefined}
                    animate={!prefersReducedMotion ? { opacity: 1, scale: 1 } : undefined}
                    transition={{ delay: 1 + i * 0.15, duration: 0.4, ease: "easeOut" }}
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-xs text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Item>

          <Item
            {...(!prefersReducedMotion && { variants: itemVariants })}
          >
            <div className="flex gap-4 pt-2">
              <a
                href="#projeler"
                className="group inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-all hover:opacity-80 hover:shadow-lg hover:shadow-foreground/5"
              >
                Projelerimi Gör
                <motion.span
                  className="inline-block"
                  animate={!prefersReducedMotion ? { x: [0, 3, 0] } : undefined}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  &darr;
                </motion.span>
              </a>
              <a
                href="#iletisim"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-muted hover:border-muted-foreground/30"
              >
                İletişime Geç
              </a>
            </div>
          </Item>

          {/* Scroll indicator with animated line */}
          <motion.div
            className="mt-16 flex flex-col items-center gap-3 self-center"
            initial={!prefersReducedMotion ? { opacity: 0 } : undefined}
            animate={!prefersReducedMotion ? { opacity: 1 } : undefined}
            transition={{ delay: 1.8, duration: 0.6 }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground/40">
              scroll
            </span>
            <motion.div
              className="h-8 w-px bg-gradient-to-b from-muted-foreground/40 to-transparent"
              animate={!prefersReducedMotion ? { scaleY: [0.3, 1, 0.3] } : undefined}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              style={{ transformOrigin: "top" }}
            />
          </motion.div>
        </Wrapper>
      </Container>
    </section>
  );
}

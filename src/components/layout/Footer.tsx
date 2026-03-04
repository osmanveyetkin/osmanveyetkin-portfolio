import { Container } from "./Container";
import { siteConfig } from "@/data/site";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: siteConfig.links.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: Linkedin,
  },
  ...(siteConfig.links.twitter
    ? [
        {
          label: "Twitter",
          href: siteConfig.links.twitter,
          icon: Twitter,
        },
      ]
    : []),
  {
    label: "Email",
    href: `mailto:${siteConfig.links.email}`,
    icon: Mail,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label !== "Email" ? "_blank" : undefined}
              rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label={link.label}
            >
              <link.icon size={18} />
            </a>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Tüm hakları
          saklıdır.
        </p>
      </Container>
    </footer>
  );
}

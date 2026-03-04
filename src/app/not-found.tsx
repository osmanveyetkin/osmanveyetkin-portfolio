import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center">
      <Container className="text-center">
        <h1 className="text-6xl font-bold tracking-tight text-foreground">
          404
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Aradığınız sayfa bulunamadı.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex items-center rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-80"
        >
          Ana Sayfaya Dön
        </a>
      </Container>
    </div>
  );
}

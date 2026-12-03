import { createFileRoute } from "@tanstack/react-router";

const SITE_URL = "https://decobayinteriors.com";
const PAGE_TITLE = "DECOBAY Interiors LLC — Coming Soon";
const PAGE_DESCRIPTION =
  "We're working on our new website. DECOBAY Interiors — architectural & interior design firm in San Ramon, CA. Back soon.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "robots", content: "noindex" },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: ComingSoon,
});

function ComingSoon() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm md:text-base tracking-[0.3em] uppercase text-muted-foreground">
          Architectural &amp; Interior Design Firm
        </p>

        <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl leading-[0.95] font-display">
          DECOBAY
        </h1>

        <div className="mt-8 h-px w-16 bg-accent mx-auto" />

        <h2 className="mt-8 text-2xl md:text-3xl font-display italic text-accent">
          We're working on something new
        </h2>

        <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
          Our website is currently under construction. We'll be back soon with a fresh look and
          everything you need to know about our architectural and interior design services across
          the Bay Area.
        </p>

        <p className="mt-10 text-sm tracking-wide text-muted-foreground">
          For inquiries, reach us at{" "}
          <a
            href="mailto:Susan@decobayinteriors.com"
            className="text-foreground underline underline-offset-4 hover:text-accent transition-colors"
          >
            Susan@decobayinteriors.com
          </a>
        </p>

        <p className="mt-16 text-xs tracking-[0.2em] uppercase text-muted-foreground/70">
          © {new Date().getFullYear()} DECOBAY Interiors LLC · San Ramon, CA
        </p>
      </div>
    </main>
  );
}
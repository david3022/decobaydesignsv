import { useCallback, useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  Maximize2,
  Clock,
  CheckCircle2,
  Users,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Consultation } from "@/components/consultation";

import SHOOTZVideo2 from "@/assets/shootzvideo.mp4";
import SHOOTZVideo from "@/assets/shootz/mainvid.mp4";

// --- BANNERS CON CLIENTES FELICES (una sola vez cada uno) ---
const banner1 = "https://live.staticflickr.com/65535/55703673530_06587fd47f_b.jpg";
const banner2 = "https://live.staticflickr.com/65535/55703459484_595526ebd5_b.jpg";

// --- LOGOS / MASCOTAS (no sustituir) ---
const logo = "https://live.staticflickr.com/65535/55590216106_99a2e25ca6_b.jpg";
const mascot1 = "https://live.staticflickr.com/65535/55589171142_6277aaf292_b.jpg";
const mascot2 = "https://live.staticflickr.com/65535/55590323938_f960afd939_b.jpg";

// --- PÓSTER DEL VIDEO ---
const heroImage = "https://live.staticflickr.com/65535/55703273176_c009ecd182_b.jpg";

// --- IMÁGENES NUEVAS (cada una se usa UNA sola vez) ---
const counter1 = "https://live.staticflickr.com/65535/55723048868_06ca1db61e_b.jpg";
const counter2 = "https://live.staticflickr.com/65535/55723117709_e6f4aa195f_b.jpg";
const counter3 = "https://live.staticflickr.com/65535/55723048903_5a2cf8fd6a_b.jpg";
const counter4 = "https://live.staticflickr.com/65535/55723117734_50a576ac4f_b.jpg";

const outdoor1 = "https://live.staticflickr.com/65535/55721935222_413473dff6_b.jpg";
const outdoor2 = "https://live.staticflickr.com/65535/55723318735_680388bbc8_b.jpg";

const kitchen1 = "https://live.staticflickr.com/65535/55721935227_3ee9f9a5c1_b.jpg";
const kitchen2 = "https://live.staticflickr.com/65535/55722908166_e38c1c0c2f_b.jpg";
const kitchen3 = "https://live.staticflickr.com/65535/55723318725_659fde23b3_b.jpg";

/* ------------------------------------------------------------
   Helpers visuales
------------------------------------------------------------ */

function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-[0.68rem] tracking-[0.32em] uppercase text-muted-foreground ${className}`}
    >
      {children}
    </p>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.65rem] tracking-[0.28em] uppercase text-muted-foreground mt-3 text-center md:text-left">
      {children}
    </p>
  );
}

/* ------------------------------------------------------------
   BLOQUE 1 — Editorial: Outdoor
------------------------------------------------------------ */
function OutdoorEditorial() {
  return (
    <div className="reveal reveal-up mt-16 md:mt-28">
      <div className="grid grid-cols-12 gap-8 md:gap-14 items-center">
        <div className="col-span-12 md:col-span-7">
          <div className="relative overflow-hidden rounded-sm border border-border/40 group">
            <img
              src={outdoor1}
              alt="SHOOTZ outdoor seating"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
              Outdoors
            </div>
          </div>
          <Caption>Outdoor terrace · natural light &amp; open air</Caption>
        </div>

        <div className="col-span-12 md:col-span-5 md:pl-4 flex flex-col justify-center items-center md:items-start text-center md:text-left">
          <SectionLabel>Open Air</SectionLabel>
          <h3 className="mt-4 text-2xl md:text-4xl leading-tight">
            A breath of <em className="italic text-accent">island air</em> in every seat.
          </h3>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
            The outdoor area extends the SHOOTZ experience beyond four walls — shaded seating,
            warm timber tones, and a layout that invites guests to linger. Every finish was
            selected to age gracefully under Southern California sun.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   BLOQUE 2 — Social Proof (banner1, UNA vez)
------------------------------------------------------------ */
function SocialProofMoment() {
  return (
    <div className="reveal reveal-zoom mt-16 md:mt-28">
      <div className="relative overflow-hidden rounded-sm max-w-6xl mx-auto">
        <img
          src={banner1}
          alt="SHOOTZ lobby filled with happy customers"
          loading="lazy"
          className="w-full h-auto object-cover aspect-[21/9]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 md:bottom-10 md:left-10 md:right-10">
          <p className="text-[0.65rem] tracking-[0.3em] uppercase text-white/70">
            The space in action
          </p>
          <h4 className="mt-2 text-lg md:text-3xl text-white max-w-2xl">
            Designed for <em className="italic text-accent">people</em>, not just for photos.
          </h4>
        </div>
      </div>
      <Caption>The lobby at full energy · real customers, real flow</Caption>
    </div>
  );
}

/* ------------------------------------------------------------
   BLOQUE 3 — Counter (asimétrico) con texto centrado
------------------------------------------------------------ */
function CounterMoment() {
  return (
    <div className="reveal reveal-up mt-16 md:mt-28">
      <div className="grid grid-cols-12 gap-8 md:gap-14 items-center">
        <div className="col-span-12 md:col-span-5 md:order-2">
          <div className="relative overflow-hidden rounded-sm border border-border/40 group">
            <img
              src={counter1}
              alt="SHOOTZ counter detail"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
              Counter
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 md:order-1 md:pr-6 flex flex-col justify-center items-center md:items-start text-center md:text-left">
          <SectionLabel>Flow &amp; Function</SectionLabel>
          <h3 className="mt-4 text-2xl md:text-4xl leading-tight">
            The counter as the <em className="italic text-accent">heartbeat</em> of the space.
          </h3>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
            Every line of sight, every material, every millimeter of the counter was engineered
            for speed without sacrificing warmth. Guests move through the space effortlessly —
            and staff work in a rhythm that feels natural.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   BLOQUE 4 — Kitchen (panorámica)
------------------------------------------------------------ */
function KitchenMoment() {
  return (
    <div className="reveal reveal-up mt-16 md:mt-28">
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-sm border border-border/40 group">
          <img
            src={kitchen1}
            alt="SHOOTZ commercial kitchen"
            loading="lazy"
            className="w-full aspect-[21/9] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
            Kitchen
          </div>
        </div>
        <Caption>Back of house · engineered for volume and consistency</Caption>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   BLOQUE 5 — Galería editorial mixta
------------------------------------------------------------ */
function MixedGallery() {
  return (
    <div className="reveal reveal-up mt-16 md:mt-28">
      <div className="grid grid-cols-12 gap-6 md:gap-10 items-start">
        <div className="col-span-12 md:col-span-7">
          <div className="relative overflow-hidden rounded-sm border border-border/40 group">
            <img
              src={counter2}
              alt="SHOOTZ counter and seating"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
              Counter
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-5 md:mt-12">
          <div className="relative overflow-hidden rounded-sm border border-border/40 group">
            <img
              src={outdoor2}
              alt="SHOOTZ outdoor detail"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
              Outdoors
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 bg-muted/30 rounded-lg p-5 sm:p-6 md:p-8 border border-border/50 max-w-4xl mx-auto">
        <p className="text-sm text-muted-foreground leading-relaxed text-center md:text-left">
          <span className="font-medium text-foreground">
            Design &amp; construction integrity.
          </span>{" "}
          Every detail — from the flow of the lobby to the efficiency of the kitchen — was
          coordinated by DECOBAY Interiors LLC. The commercial design balances high-volume
          operations with a warm, island-inspired aesthetic. Durable finishes, strategic lighting,
          and a layout that supports both staff and guests were developed simultaneously to ensure
          the space feels effortless.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   BLOQUE 6 — Kitchen prep (texto centrado)
------------------------------------------------------------ */
function KitchenPrepMoment() {
  return (
    <div className="reveal reveal-up mt-16 md:mt-28">
      <div className="grid grid-cols-12 gap-8 md:gap-14 items-center">
        <div className="col-span-12 md:col-span-5">
          <div className="relative overflow-hidden rounded-sm border border-border/40 group">
            <img
              src={kitchen2}
              alt="SHOOTZ kitchen prep area"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
              Kitchen · prep
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 md:pl-4 flex flex-col justify-center items-center md:items-start text-center md:text-left">
          <SectionLabel>Precision</SectionLabel>
          <h3 className="mt-4 text-2xl md:text-4xl leading-tight">
            Where the <em className="italic text-accent">craft</em> actually happens.
          </h3>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
            The prep area was designed around movement — clear sightlines, durable surfaces,
            and equipment placement that reduces friction during peak hours. It's a kitchen
            built to perform, not just to photograph.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   BLOQUE 7 — Counter + Kitchen final
------------------------------------------------------------ */
function ClosingGallery() {
  return (
    <div className="reveal reveal-up mt-16 md:mt-28">
      <div className="grid grid-cols-12 gap-6 md:gap-10 items-start">
        <div className="col-span-12 md:col-span-6">
          <div className="relative overflow-hidden rounded-sm border border-border/40 group">
            <img
              src={counter3}
              alt="SHOOTZ counter finish detail"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
              Counter
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 md:mt-12">
          <div className="relative overflow-hidden rounded-sm border border-border/40 group">
            <img
              src={kitchen3}
              alt="SHOOTZ kitchen detail"
              loading="lazy"
              className="w-full aspect-[16/10] object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-sm text-[0.62rem] tracking-[0.22em] uppercase backdrop-blur bg-black/45 text-white">
              Kitchen
            </div>
          </div>
        </div>
      </div>
      <Caption>Finishes &amp; details · materials chosen to last</Caption>
    </div>
  );
}

/* ------------------------------------------------------------
   BLOQUE 8 — Banner2 (cierre visual)
------------------------------------------------------------ */
function ClosingBanner() {
  return (
    <div className="reveal reveal-zoom mt-16 md:mt-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-sm">
        <img
          src={banner2}
          alt="SHOOTZ lobby with happy customers"
          loading="lazy"
          className="w-full h-auto object-cover aspect-[21/9]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 md:bottom-10 md:left-10">
          <p className="text-[0.65rem] tracking-[0.3em] uppercase text-white/70">
            SHOOTZ · Southern California
          </p>
          <p className="mt-2 text-base md:text-2xl text-white max-w-xl">
            A space designed to be <em className="italic text-accent">lived in</em>.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------
   NUEVO BLOQUE — Video SHOOTZVideo2 (cinemático, full-width)
------------------------------------------------------------ */
function VideoShowcaseMoment() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnded = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    }, 4000);
  }, []);

  return (
    <div className="reveal reveal-zoom mt-20 md:mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-[0.7rem] font-medium tracking-[0.28em] uppercase text-accent">
            In Motion
          </span>
        </div>

        <div className="relative overflow-hidden rounded-sm border border-border/40 bg-black shadow-xl">
          <video
            ref={videoRef}
            src={SHOOTZVideo2}
            poster={heroImage}
            autoPlay
            muted
            playsInline
            loop={false}
            onEnded={handleEnded}
            className="w-full aspect-[16/9] object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
            <p className="text-[0.62rem] tracking-[0.3em] uppercase text-white/70">
              SHOOTZ · walkthrough
            </p>
            <p className="mt-1.5 text-base md:text-2xl text-white max-w-xl">
              The space, <em className="italic text-accent">in motion.</em>
            </p>
          </div>
        </div>

        <Caption>Designed &amp; built by DECOBAY Interiors LLC</Caption>
      </div>
    </div>
  );
}

/* ============================================================
   SECCIÓN PRINCIPAL
   ============================================================ */

function SHOOTZSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onScroll = () => {
      const el = parallaxRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${center * 0.08}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleVideoEnded = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    }, 6000);
  }, []);

  return (
    <section id="SHOOTZ-build" className="relative py-12 md:py-24 px-4 sm:px-6 lg:px-10 overflow-hidden">
      <div
        ref={parallaxRef}
        aria-hidden
        className="absolute -top-24 -right-24 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-accent/10 blur-3xl will-change-transform"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* ── HERO ── */}
        <div className="reveal reveal-zoom relative mb-16 overflow-hidden rounded-sm min-h-[380px] sm:min-h-[460px] md:min-h-[560px] flex items-center">
          <img
            src={heroImage}
            alt="SHOOTZ — Hawaiian-inspired fast casual"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-transparent" />

          <div className="relative z-10 py-12 px-5 sm:px-8 lg:px-12 w-full">
            <div className="max-w-3xl">
              <p className="reveal reveal-fade text-[0.68rem] tracking-[0.32em] uppercase text-white/70 mb-4">
                Featured project · Southern California · 2026
              </p>
              <h1 className="reveal reveal-up text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-white font-normal drop-shadow-xl">
                SHOOTZ — a <em className="italic text-accent">commercial design</em> by DECOBAY
              </h1>
              <p className="reveal reveal-fade mt-5 max-w-xl text-white/85 text-sm md:text-lg drop-shadow-md leading-relaxed">
                A Hawaiian-inspired fast-casual space where movement, warmth, and brand identity
                converge. Designed and built end-to-end by DECOBAY Interiors LLC.
              </p>
            </div>
          </div>
        </div>

        {/* ── INTRO + VIDEO ── */}
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div className="text-center md:text-left w-full md:w-auto">
            <SectionLabel>Designed by DECOBAY</SectionLabel>
            <h2 className="reveal reveal-up mt-4 text-3xl md:text-6xl leading-tight">
              <em className="italic text-accent">Hawaiian-Inspired Food,</em>
              <br />
              Made From the Soul
            </h2>
          </div>
          <p className="reveal reveal-fade max-w-md text-muted-foreground leading-relaxed text-center md:text-left mx-auto md:mx-0">
            SHOOTZ is more than a restaurant — it's a movement. DECOBAY designed the commercial
            space that brings that movement to life.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-8 md:gap-10 items-start">
          {/* Video 9:16 */}
          <div className="reveal reveal-left col-span-12 lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-[340px] aspect-[9/16] overflow-hidden rounded-sm bg-muted shadow-xl ring-1 ring-border/40">
              <video
                ref={videoRef}
                src={SHOOTZVideo}
                poster={heroImage}
                autoPlay
                muted
                playsInline
                loop={false}
                onEnded={handleVideoEnded}
                className="h-full w-full object-cover"
              />
            </div>

            <ul className="mt-6 w-full max-w-[340px] space-y-2.5 text-sm border-t border-border/70 pt-5">
              <li className="flex justify-between">
                <span className="text-muted-foreground">Location</span>
                <span>Southern California</span>
              </li>
              <li className="flex justify-between">
                <span className="text-muted-foreground">Client</span>
                <span>SHOOTZ</span>
              </li>
              <li className="flex justify-between">
                <span className="text-muted-foreground">Year</span>
                <span>2026</span>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div className="reveal reveal-right col-span-12 lg:col-span-7 flex flex-col justify-start lg:pl-6 items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-[0.7rem] font-medium tracking-[0.28em] uppercase text-accent">
                Commercial Design
              </span>
            </div>
            <h3 className="text-2xl md:text-4xl leading-tight">
              Designed for the brand.
            </h3>
            <p className="text-sm text-muted-foreground mt-4 leading-relaxed max-w-xl">
              DECOBAY handled the full design and construction of the SHOOTZ commercial space —
              from layout and flow to finishes and brand identity. The result is a fast-casual
              environment that feels warm, fast, and unmistakably SHOOTZ.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <img
                src={logo}
                alt="SHOOTZ logo"
                className="h-12 w-12 rounded-full object-cover border border-border/60"
              />
              <div>
                <p className="text-sm font-medium">SHOOTZ</p>
                <p className="text-xs text-muted-foreground">Hawaiian-Inspired Fast Casual</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              {[
                {
                  icon: Clock,
                  title: "Timeline",
                  desc: "Complete commercial design",
                },
                {
                  icon: Maximize2,
                  title: "Scope",
                  desc: "Design · Construction · Branding",
                },
                {
                  icon: CheckCircle2,
                  title: "Key features",
                  desc: "Open layout · Fast flow · Island finishes",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-sm border border-border/50 bg-muted/20 p-4 text-center sm:text-left"
                >
                  <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center mb-3 mx-auto sm:mx-0">
                    <Icon className="h-4 w-4 text-accent" />
                  </div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FLOOR PLAN ── */}
        <div className="reveal reveal-fade mt-16 md:mt-28">
          <div
            className="w-full overflow-hidden rounded-sm border border-border/50 bg-white/60 p-2 sm:p-3"
            style={{ aspectRatio: "1267 / 416" }}
          >
            <img
              src="https://live.staticflickr.com/65535/55703382993_330fe89b35_b.jpg"
              alt="SHOOTZ floor plan — commercial layout"
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </div>
          <Caption>Floor plan · SHOOTZ commercial layout</Caption>
        </div>

        {/* ── MOMENTOS EDITORIALES ── */}

        <OutdoorEditorial />

        <SocialProofMoment />

        <CounterMoment />

        <KitchenMoment />

        <MixedGallery />

        <KitchenPrepMoment />

        <ClosingGallery />

        <ClosingBanner />

        {/* ── THE COMMUNITY ── */}
        <div className="reveal reveal-up mt-20 md:mt-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="h-5 w-5 text-accent" />
              <span className="text-xs font-medium tracking-[0.28em] uppercase text-accent">
                The Community
              </span>
            </div>
            <h4 className="text-2xl md:text-4xl leading-tight">
              A following designed on <em className="italic text-accent">real connection.</em>
            </h4>
            <p className="text-muted-foreground mt-5 leading-relaxed">
              SHOOTZ has built one of the most engaged followings of any independent fast-casual
              brand in Southern California. Our content consistently generates organic reach
              through food influencers, customer-created videos, and brand-driven storytelling —
              and DECOBAY designed the space that makes it all possible.
            </p>

            <div className="mt-12">
              <h5 className="text-[0.68rem] font-medium tracking-[0.3em] uppercase text-muted-foreground mb-6">
                The Mascots
              </h5>
              <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
                <img
                  src={mascot1}
                  alt="SHOOTZ mascot"
                  className="w-[42%] max-w-[200px] rounded-sm object-cover aspect-[3/4] shadow-md"
                />
                <img
                  src={mascot2}
                  alt="SHOOTZ mascot alternate"
                  className="w-[42%] max-w-[200px] rounded-sm object-cover aspect-[3/4] shadow-md"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                Brand mascots designed to carry the SHOOTZ personality across the space and beyond
              </p>
            </div>
          </div>
        </div>

        <p className="reveal reveal-fade mt-16 md:mt-20 text-[0.65rem] tracking-[0.3em] uppercase text-muted-foreground text-center">
          Commercial space designed by DECOBAY Designs
        </p>
      </div>
    </section>
  );
}

function SHOOTZPage() {
  useReveal();
  return (
    <main className="bg-background text-foreground">
      <Header />
      <article className="pt-2 md:pt-6">
        <SHOOTZSection />

        {/* ── NUEVA SECCIÓN DE VIDEO (SHOOTZVideo2) antes del footer ── */}
        <section className="px-4 sm:px-6 lg:px-10 pb-12 md:pb-20">
          <VideoShowcaseMoment />
        </section>

        <Consultation />
        <nav
          aria-label="Related"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-16 flex flex-wrap gap-4 text-sm"
        >
          <Link
            to="/"
            className="underline underline-offset-4 hover:text-accent transition-colors"
          >
            ← Back to DECOBAY Interiors
          </Link>
          <Link
            to="/"
            hash="projects"
            className="underline underline-offset-4 hover:text-accent transition-colors"
          >
            More projects
          </Link>
        </nav>
      </article>
      <Footer />
    </main>
  );
}

export const Route = createFileRoute("/shootz")({
  head: () => ({
    meta: [
      { title: "SHOOTZ — Commercial Build-Out | DECOBAY Interiors LLC" },
      {
        name: "description",
        content:
          "SHOOTZ commercial build-out by DECOBAY Interiors LLC. Hawaiian-inspired fast casual designed in Southern California.",
      },
      {
        name: "keywords",
        content:
          "SHOOTZ, commercial build-out, fast casual design, Southern California restaurant, DECOBAY Interiors LLC, Hawaiian-inspired restaurant",
      },
      { property: "og:title", content: "SHOOTZ Commercial Build-Out — DECOBAY Interiors LLC" },
      {
        property: "og:description",
        content:
          "Hawaiian-Inspired Food, Made From the Soul. Designed by DECOBAY Interiors LLC.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://decobayinteriors.com/shootz" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SHOOTZ Commercial Build-Out — DECOBAY Interiors LLC" },
      {
        name: "twitter:description",
        content:
          "Hawaiian-Inspired Food, Made From the Soul. Designed by DECOBAY Interiors LLC",
      },
    ],
    links: [{ rel: "canonical", href: "https://decobayinteriors.com/shootz" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: "SHOOTZ Commercial Build-Out",
          about:
            "Commercial design and construction project by DECOBAY Interiors LLC in California",
          url: "https://decobayinteriors.com/shootz",
          locationCreated: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressRegion: "CA", addressCountry: "US" },
          },
          creator: {
            "@type": "Organization",
            name: "DECOBAY Interiors LLC",
            url: "https://decobayinteriors.com/",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://decobayinteriors.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "SHOOTZ Commercial Build-Out",
              item: "https://decobayinteriors.com/shootz",
            },
          ],
        }),
      },
    ],
  }),
  component: SHOOTZPage,
});


// import { useCallback, useEffect, useRef, useState } from "react";
// import { createFileRoute, Link } from "@tanstack/react-router";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Move,
//   Sparkles,
//   Maximize2,
//   Clock,
//   CheckCircle2,
//   Users,
// } from "lucide-react";
// import { useReveal } from "@/hooks/use-reveal";
// import { Header } from "@/components/Header";
// import { Footer } from "@/components/Footer";
// import { Consultation } from "@/components/consultation";

// // Importamos el video local
// import SHOOTZVideo from "@/assets/shootzvideo.mp4";

// // --- VARIABLES DE IMÁGENES ---
// const banner1 = "https://live.staticflickr.com/65535/55703673530_06587fd47f_b.jpg"; // Lobby con clientes
// const banner2 = "https://live.staticflickr.com/65535/55703459484_595526ebd5_b.jpg"; // Lobby con otros clientes
// const logo = "https://live.staticflickr.com/65535/55590216106_99a2e25ca6_b.jpg"; // Logo original
// const mascot1 = "https://live.staticflickr.com/65535/55590323938_f960afd939_b.jpg"; // Mascota original
// const mascot2 = "https://live.staticflickr.com/65535/55589171142_6277aaf292_b.jpg"; // Mascota original
// const heroImage = "https://live.staticflickr.com/65535/55703273176_c009ecd182_b.jpg"; // Lobby sin clientes (Póster del video)

// /* ============================================================
//    NUEVAS SECCIONES (complemento)
//    ============================================================ */

// function ExtendedStorySection() {
//   return (
//     <>
//       {/* ---------- SECCIÓN 2: Solo texto ---------- */}
//       <div className="reveal reveal-fade mt-14 md:mt-20">
//         <p className="text-sm text-muted-foreground leading-relaxed">
//           The dining experience is all around movement — warm materials, focused lighting, and a
//           layout that feels open yet intimate.
//         </p>
//       </div>

//       {/* ---------- SECCIÓN 3: Galería de imágenes (sin repetir) ---------- */}
//       <div className="reveal reveal-up mt-14 md:mt-20">
//         <div className="grid grid-cols-12 gap-6 md:gap-8 items-start">
          
//           {/* Columna izquierda: 3 imágenes — OUTDOORS */}
//           <div className="col-span-12 md:col-span-6 space-y-6 md:space-y-8">
//             <div className="relative overflow-hidden rounded-sm border border-border/50">
//               <img
//                 src="https://live.staticflickr.com/65535/55703382958_f33b1e5246_b.jpg"
//                 alt="SHOOTZ outdoor area"
//                 loading="lazy"
//                 className="w-full aspect-[16/9] object-cover"
//               />
//               <div className="absolute bottom-3 left-3 px-2 py-1 rounded-sm text-[0.65rem] tracking-wider uppercase backdrop-blur bg-black/40 text-white">
//                 Outdoors
//               </div>
//             </div>
            
//             <div className="relative overflow-hidden rounded-sm border border-border/50 md:ml-4">
//               <img
//                 src="https://live.staticflickr.com/65535/55703382953_b9524d7817_b.jpg"
//                 alt="SHOOTZ outdoor seating detail"
//                 loading="lazy"
//                 className="w-full aspect-[16/9] object-cover"
//               />
//               <div className="absolute bottom-3 left-3 px-2 py-1 rounded-sm text-[0.65rem] tracking-wider uppercase backdrop-blur bg-black/40 text-white">
//                 Outdoors
//               </div>
//             </div>

//             {/* Imagen de counter/interior (antes mal etiquetada como Outdoors) */}
//             <div className="relative overflow-hidden rounded-sm border border-border/50 md:ml-2">
//               <img
//                 src="https://live.staticflickr.com/65535/55703459479_84f8d2615d_b.jpg"
//                 alt="SHOOTZ counter and seating detail"
//                 loading="lazy"
//                 className="w-full aspect-[16/9] object-cover"
//               />
//               <div className="absolute bottom-3 left-3 px-2 py-1 rounded-sm text-[0.65rem] tracking-wider uppercase backdrop-blur bg-black/40 text-white">
//                 Counter · flow
//               </div>
//             </div>
//           </div>

//           {/* Columna derecha: 3 imágenes — INTERIORES */}
//           <div className="col-span-12 md:col-span-6 space-y-6 md:space-y-8 md:-mt-10">
//             {/* Imagen de lobby/interior (antes mal etiquetada como Outdoors) */}
//             <div className="relative overflow-hidden rounded-sm border border-border/50">
//               <img
//                 src="https://live.staticflickr.com/65535/55703273156_0073a7f80f_b.jpg"
//                 alt="SHOOTZ commercial space"
//                 loading="lazy"
//                 className="w-full aspect-[16/9] object-cover"
//               />
//               <div className="absolute bottom-3 left-3 px-2 py-1 rounded-sm text-[0.65rem] tracking-wider uppercase backdrop-blur bg-black/40 text-white">
//                 Interior
//               </div>
//             </div>
            
//             <div className="relative overflow-hidden rounded-sm border border-border/50 md:ml-6">
//               <img
//                 src="https://live.staticflickr.com/65535/55703459509_dab384caac_b.jpg"
//                 alt="Commercial kitchen interior — SHOOTZ"
//                 loading="lazy"
//                 className="w-full aspect-[16/9] object-cover"
//               />
//               <div className="absolute bottom-3 left-3 px-2 py-1 rounded-sm text-[0.65rem] tracking-wider uppercase backdrop-blur bg-black/40 text-white">
//                 Kitchen
//               </div>
//             </div>

//             <div className="relative overflow-hidden rounded-sm border border-border/50 md:ml-2">
//               <img
//                 src="https://live.staticflickr.com/65535/55595417881_befb954613_b.jpg"
//                 alt="Kitchen prep area and equipment"
//                 loading="lazy"
//                 className="w-full aspect-[16/9] object-cover"
//               />
//               <div className="absolute bottom-3 left-3 px-2 py-1 rounded-sm text-[0.65rem] tracking-wider uppercase backdrop-blur bg-black/40 text-white">
//                 Kitchen · prep
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-10 bg-muted/30 rounded-lg p-6 border border-border/50">
//           <p className="text-sm text-muted-foreground leading-relaxed">
//             <span className="font-medium text-foreground">
//               Design &amp; construction integrity.
//             </span>{" "}
//             Every detail — from the flow of the lobby to the efficiency of the kitchen — was
//             coordinated by DECOBAY Interiors LLC. The commercial design balances high-volume
//             operations with a warm, island-inspired aesthetic. Durable finishes, strategic lighting,
//             and a layout that supports both staff and guests were developed simultaneously to ensure
//             the space feels effortless. The result is a seamless environment where construction
//             serves the brand, not the other way around.
//           </p>
//         </div>
//       </div>

//       <div className="reveal reveal-up mt-14 md:mt-20 border-t border-border/70 pt-8">
//         <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground text-center">
//           Commercial space designed by DECOBAY Designs
//         </p>
//       </div>
//     </>
//   );
// }

// function SHOOTZSection() {
//   const parallaxRef = useRef<HTMLDivElement>(null);
//   const videoRef = useRef<HTMLVideoElement>(null);

//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     const onScroll = () => {
//       const el = parallaxRef.current;
//       if (!el) return;
//       const r = el.getBoundingClientRect();
//       const center = r.top + r.height / 2 - window.innerHeight / 2;
//       el.style.transform = `translate3d(0, ${center * 0.08}px, 0)`;
//     };
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Lógica para repetir cada 6 segundos después de terminar
//   const handleVideoEnded = useCallback(() => {
//     const video = videoRef.current;
//     if (!video) return;
//     setTimeout(() => {
//       if (videoRef.current) {
//         videoRef.current.currentTime = 0;
//         videoRef.current.play().catch(() => {});
//       }
//     }, 6000); // 6000 milisegundos = 6 segundos
//   }, []);

//   return (
//     <section id="SHOOTZ-build" className="relative py-12 md:py-24 px-6 lg:px-10 overflow-hidden">
//       <div
//         ref={parallaxRef}
//         aria-hidden
//         className="absolute -top-24 -right-24 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-accent/10 blur-3xl will-change-transform"
//       />

//       <div className="relative max-w-7xl mx-auto">
//         {/* Banner principal */}
//         <div className="reveal reveal-zoom relative mb-10 overflow-hidden rounded-sm min-h-[420px] sm:min-h-[460px] md:min-h-[520px] flex items-center">
//           <img
//             src={banner1}
//             alt="SHOOTZ — Hawaiian-inspired fast casual"
//             className="absolute inset-0 w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-black/40" />
//           <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-black/40 md:from-black/90 md:via-black/60 md:to-transparent" />

//           <div className="relative z-10 py-12 px-6 sm:px-8 lg:px-10 w-full">
//             <div className="max-w-3xl">
//               <h1 className="reveal reveal-up text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-[1.15] md:leading-[0.95] text-white font-normal drop-shadow-xl">
//                 SHOOTZ — a <em className="italic text-accent">commercial Design</em> by DECOBAY Designs
//               </h1>
//               <p className="reveal reveal-fade mt-4 max-w-xl text-white/90 text-xs sm:text-sm md:text-lg drop-shadow-md leading-relaxed">
//                 See how DECOBAY Interiors designed the SHOOTZ commercial space — from
//                 layout and construction to branding and atmosphere. Explore the gallery and the
//                 finished space below.
//               </p>
//               <div className="mt-6">
//                 <p className="kicker reveal reveal-fade !text-white font-medium text-xs sm:text-sm tracking-wide uppercase drop-shadow whitespace-normal sm:whitespace-nowrap">
//                   Featured project · Southern California Year 2026
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
//           <div>
//             <p className="kicker reveal reveal-fade">Designed by DECOBAY Designs</p>
//             <h2 className="reveal reveal-up mt-4 text-3xl md:text-6xl">
//               <em className="italic text-accent">Hawaiian-Inspired Food,</em> Made From the Soul
//             </h2>
//             <p className="reveal reveal-up mt-3 text-sm text-muted-foreground tracking-[0.2em] uppercase">
//               Southern California Year 2026 · Commercial Design
//             </p>
//           </div>
//           <p className="reveal reveal-fade max-w-md text-muted-foreground">
//             SHOOTZ is more than a restaurant — it's a movement. DECOBAY designed the
//             commercial space that brings that movement to life, expanding across Southern California
//             and beyond.
//           </p>
//         </div>

//         <div className="grid grid-cols-12 gap-6 md:gap-6 items-start">
//           {/* 
//             Columna del video con Formato 9:16
//             Se ha ajustado para que sea más estrecha y vertical 
//           */}
//           <div className="reveal reveal-left col-span-12 lg:col-span-5 flex flex-col items-center lg:items-start">
//             {/* Contenedor vertical 9:16 */}
//             <div className="relative w-full max-w-[340px] aspect-[9/16] overflow-hidden rounded-sm bg-muted shadow-lg">
//               <video
//                 ref={videoRef}
//                 src={SHOOTZVideo}
//                 poster={heroImage}
//                 autoPlay
//                 muted
//                 playsInline
//                 loop={false}
//                 onEnded={handleVideoEnded}
//                 className="h-full w-full object-cover"
//               />
//             </div>
            
//             <ul className="mt-6 w-full max-w-[340px] space-y-2 text-sm border-t border-border/70 pt-4">
//               <li className="flex justify-between">
//                 <span className="text-muted-foreground">Location</span>
//                 <span>Southern California</span>
//               </li>
//               <li className="flex justify-between">
//                 <span className="text-muted-foreground">Client</span>
//                 <span>SHOOTZ</span>
//               </li>
//               <li className="flex justify-between">
//                 <span className="text-muted-foreground">Year</span>
//                 <span>2026</span>
//               </li>
//             </ul>
//           </div>

//           {/* Texto informativo */}
//           <div className="reveal reveal-right col-span-12 lg:col-span-7 flex flex-col justify-start lg:pl-6">
//             <div className="flex items-center gap-2 mb-4">
//               <Sparkles className="h-4 w-4 text-accent" />
//               <span className="text-[0.7rem] font-medium tracking-widest uppercase text-accent">
//                 Commercial Design
//               </span>
//             </div>
//             <h3 className="text-2xl md:text-3xl">
//               Designed for <br className="hidden sm:block" />
//               the brand.
//             </h3>
//             <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
//               DECOBAY handled the full design and construction of the SHOOTZ commercial space — from
//               layout and flow to finishes and brand identity. The result is a fast-casual
//               environment that feels warm, fast, and unmistakably SHOOTZ.
//             </p>

//             <div className="mt-4 flex items-center gap-3">
//               <img
//                 src={logo}
//                 alt="SHOOTZ logo"
//                 className="h-11 w-11 rounded-full object-cover border border-border/60"
//               />
//               <div>
//                 <p className="text-sm font-medium">SHOOTZ</p>
//                 <p className="text-xs text-muted-foreground">Hawaiian-Inspired Fast Casual</p>
//               </div>
//             </div>

//             <div className="mt-4 space-y-2.5">
//               <div className="flex items-center gap-3">
//                 <div className="h-7 w-7 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
//                   <Clock className="h-3.5 w-3.5 text-accent" />
//                 </div>
//                 <div>
//                   <p className="text-sm font-medium">Timeline</p>
//                   <p className="text-xs text-muted-foreground">Complete commercial design</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="h-7 w-7 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
//                   <Maximize2 className="h-3.5 w-3.5 text-accent" />
//                 </div>
//                 <div>
//                   <p className="text-sm font-medium">Scope</p>
//                   <p className="text-xs text-muted-foreground">Design · Construction · Branding</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="h-7 w-7 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
//                   <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
//                 </div>
//                 <div>
//                   <p className="text-sm font-medium">Key features</p>
//                   <p className="text-xs text-muted-foreground">
//                     Open layout · Fast-casual flow · Island-inspired finishes
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Plano */}
//         <div className="reveal reveal-fade mt-14 md:mt-20">
//           <div
//             className="w-full overflow-hidden rounded-sm border border-border/50 bg-white/50 p-2"
//             style={{ aspectRatio: "1267 / 416" }}
//           >
//             <img
//               src="https://live.staticflickr.com/65535/55703382993_330fe89b35_b.jpg"
//               alt="SHOOTZ floor plan — commercial layout"
//               loading="lazy"
//               className="w-full h-full object-contain"
//             />
//           </div>
//           <p className="text-xs text-muted-foreground mt-3 tracking-[0.25em] uppercase text-center">
//             Floor plan · SHOOTZ commercial{" "}
//           </p>
//         </div>

//         {/* Galerías */}
//         <ExtendedStorySection />

//         {/* ── SECCIÓN: Social Proof ── */}
//         <div className="reveal reveal-zoom mt-14 md:mt-20 overflow-hidden rounded-sm max-w-5xl mx-auto">
//           <img
//             src={banner1}
//             alt="SHOOTZ lobby filled with customers"
//             loading="lazy"
//             className="w-full h-auto object-cover aspect-[21/9]"
//           />
//           <p className="text-xs text-muted-foreground mt-3 tracking-[0.25em] uppercase text-center">
//             The space in action · Social proof
//           </p>
//         </div>

//         {/* The Community */}
//         <div className="reveal reveal-up mt-14 md:mt-20">
//           <div className="max-w-3xl mx-auto text-center">
//             <div className="flex items-center justify-center gap-2 mb-4">
//               <Users className="h-5 w-5 text-accent" />
//               <span className="text-xs font-medium tracking-widest uppercase text-accent">
//                 The Community
//               </span>
//             </div>
//             <h4 className="text-2xl md:text-3xl">
//               A following designed on <em className="italic text-accent">real connection.</em>
//             </h4>
//             <p className="text-muted-foreground mt-4 leading-relaxed">
//               SHOOTZ has built one of the most engaged followings of any independent fast-casual
//               brand in Southern California. Our content consistently generates organic reach through
//               food influencers, customer-created videos, and brand-driven storytelling — and DECOBAY
//               designed the space that makes it all possible.
//             </p>

//             <div className="mt-10">
//               <h5 className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-6">
//                 The Mascots
//               </h5>
//               <div className="flex gap-6 justify-center">
//                 <img
//                   src={mascot1}
//                   alt="SHOOTZ mascot"
//                   className="w-1/2 max-w-[200px] rounded-sm object-cover aspect-[3/4]"
//                 />
//                 <img
//                   src={mascot2}
//                   alt="SHOOTZ mascot alternate"
//                   className="w-1/2 max-w-[200px] rounded-sm object-cover aspect-[3/4]"
//                 />
//               </div>
//               <p className="text-sm text-muted-foreground mt-6">
//                 Brand mascots designed to carry the SHOOTZ personality across the space and beyond
//               </p>
//             </div>
//           </div>
//         </div>

//         <p className="reveal reveal-fade mt-14 text-xs tracking-[0.25em] uppercase text-muted-foreground text-center">
//           Commercial space designed by DECOBAY Designs
//         </p>
//       </div>
//     </section>
//   );
// }

// function SHOOTZPage() {
//   useReveal();
//   return (
//     <main className="bg-background text-foreground">
//       <Header />
//       <article className="pt-2 md:pt-6">
//         <SHOOTZSection />

//         <div className="reveal reveal-zoom max-w-7xl mx-auto px-6 lg:px-10 mt-14 mb-14 overflow-hidden rounded-sm">
//           <img src={banner2} alt="SHOOTZ banner" className="w-full h-auto object-cover" />
//         </div>

//         <Consultation />
//         <nav
//           aria-label="Related"
//           className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 flex flex-wrap gap-4 text-sm"
//         >
//           <Link to="/" className="underline underline-offset-4 hover:text-accent transition-colors">
//             ← Back to DECOBAY Interiors
//           </Link>
//           <Link
//             to="/"
//             hash="projects"
//             className="underline underline-offset-4 hover:text-accent transition-colors"
//           >
//             More projects
//           </Link>
//         </nav>
//       </article>
//       <Footer />
//     </main>
//   );
// }

// export const Route = createFileRoute("/shootz")({
//   head: () => ({
//     meta: [
//       { title: "SHOOTZ — Commercial Build-Out | DECOBAY Interiors LLC" },
//       {
//         name: "description",
//         content:
//           "SHOOTZ commercial build-out by DECOBAY Interiors LLC. Hawaiian-inspired fast casual designed in Southern California.",
//       },
//       {
//         name: "keywords",
//         content:
//           "SHOOTZ, commercial build-out, fast casual design, Southern California restaurant, DECOBAY Interiors LLC, Hawaiian-inspired restaurant",
//       },
//       { property: "og:title", content: "SHOOTZ Commercial Build-Out — DECOBAY Interiors LLC" },
//       {
//         property: "og:description",
//         content:
//           "Hawaiian-Inspired Food, Made From the Soul. Designed by DECOBAY Interiors LLC.",
//       },
//       { property: "og:type", content: "article" },
//       { property: "og:url", content: "https://decobayinteriors.com/shootz" },
//       { name: "twitter:card", content: "summary_large_image" },
//       { name: "twitter:title", content: "SHOOTZ Commercial Build-Out — DECOBAY Interiors LLC" },
//       {
//         name: "twitter:description",
//         content:
//           "Hawaiian-Inspired Food, Made From the Soul. Designed by DECOBAY Interiors LLC",
//       },
//     ],
//     links: [{ rel: "canonical", href: "https://decobayinteriors.com/shootz" }],
//     scripts: [
//       {
//         type: "application/ld+json",
//         children: JSON.stringify({
//           "@context": "https://schema.org",
//           "@type": "CreativeWork",
//           name: "SHOOTZ Commercial Build-Out",
//           about:
//             "Commercial design and construction project by DECOBAY Interiors LLC in California",
//           url: "https://decobayinteriors.com/shootz",
//           locationCreated: {
//             "@type": "Place",
//             address: { "@type": "PostalAddress", addressRegion: "CA", addressCountry: "US" },
//           },
//           creator: {
//             "@type": "Organization",
//             name: "DECOBAY Interiors LLC",
//             url: "https://decobayinteriors.com/",
//           },
//         }),
//       },
//       {
//         type: "application/ld+json",
//         children: JSON.stringify({
//           "@context": "https://schema.org",
//           "@type": "BreadcrumbList",
//           itemListElement: [
//             {
//               "@type": "ListItem",
//               position: 1,
//               name: "Home",
//               item: "https://decobayinteriors.com/",
//             },
//             {
//               "@type": "ListItem",
//               position: 2,
//               name: "SHOOTZ Commercial Build-Out",
//               item: "https://decobayinteriors.com/shootz",
//             },
//           ],
//         }),
//       },
//     ],
//   }),
//   component: SHOOTZPage,
// });




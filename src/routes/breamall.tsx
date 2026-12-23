// src/routes/breamall.tsx
import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  Clock,
  CheckCircle2,
  Layers,
  MapPin,
  Calendar,
  PenTool,
  ShieldCheck,
  Utensils,
  Sofa,
  Coffee,
  Flame,
  ChevronLeft,
  ChevronRight,
  Play,
  Users,
  Store,
  Award,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Consultation } from "@/components/consultation";

// Brea Mall image imports
import banner from "@/assets/breamall/design.jpeg";
import counter1 from "@/assets/breamall/counter.jpeg";
import counter2 from "@/assets/breamall/counter2.jpeg";
import counter3 from "@/assets/breamall/counter3.jpeg";
import social from "@/assets/breamall/social.jpeg";
import projectVideo from "@/assets/breamall/video.mp4";

// 16 project images: DECOBAY_PS BREA MALL_26.12.22_page-0001 ... page-0015
// (page-0001 through page-0015 = 15, plus one more = 16)
import p01 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0001.jpg";
import p02 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0002.jpg";
import p03 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0003.jpg";
import p04 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0004.jpg";
import p05 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0005.jpg";
import p06 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0006.jpg";
import p07 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0007.jpg";
import p08 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0008.jpg";
import p09 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0009.jpg";
import p10 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0010.jpg";
import p11 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0011.jpg";
import p12 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0012.jpg";
import p13 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0013.jpg";
import p14 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0014.jpg";
import p15 from "@/assets/breamall/DECOBAY_PS BREA MALL_26.12.22_page-0015.jpg";


const galleryImages = [
  p01, p02, p03, p04, p05, p06, p07, p08,
  p09, p10, p11, p12, p13, p14, p15
];

// ─── Parallax wrapper ────────────────────────────────────────────────
function Parallax({
  children,
  speed = 0.08,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${offset * -speed}px, 0)`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

// ─── Manual carousel (arrows only, no autoplay) ──────────────────────
function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((i: number) => {
    const clamped = Math.max(0, Math.min(galleryImages.length - 1, i));
    setIndex(clamped);
  }, []);

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  // Keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  return (
    <div className="relative">
      {/* Track */}
      <div className="relative overflow-hidden rounded-sm bg-muted/20 border border-border/30">
        <div
          ref={trackRef}
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {galleryImages.map((src, i) => (
            <div
              key={i}
              className="min-w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] flex items-center justify-center bg-black/5 dark:bg-white/5"
            >
              <img
                src={src}
                alt={`Brea Mall project — image ${i + 1}`}
                loading={i < 2 ? "eager" : "lazy"}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          aria-label="Previous image"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-black/50 hover:bg-black/70 disabled:opacity-30 disabled:cursor-not-allowed text-white flex items-center justify-center backdrop-blur transition-all"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
        <button
          type="button"
          onClick={next}
          disabled={index === galleryImages.length - 1}
          aria-label="Next image"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-black/50 hover:bg-black/70 disabled:opacity-30 disabled:cursor-not-allowed text-white flex items-center justify-center backdrop-blur transition-all"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        {/* Counter pill */}
        <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-black/50 backdrop-blur text-white text-[11px] sm:text-xs tracking-wider">
          {index + 1} / {galleryImages.length}
        </div>
      </div>

      {/* Dots (also manual) */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-4">
        {galleryImages.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to image ${i + 1}`}
            className={`h-1.5 sm:h-2 rounded-full transition-all ${
              i === index
                ? "w-6 sm:w-8 bg-accent"
                : "w-1.5 sm:w-2 bg-border hover:bg-accent/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Stats strip ─────────────────────────────────────────────────────
function ProjectStats() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Store, label: "Location", value: "Brea Mall" },
    { icon: Sofa, label: "Front", value: "Counter Area" },
    { icon: Users, label: "Social", value: "Gathering Space" },
    { icon: MapPin, label: "City", value: "Brea, CA" },
  ];

  return (
    <div
      ref={statsRef}
      className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 py-8 md:py-12 border-y border-border/30 my-6 sm:my-8 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } transition-all duration-700`}
    >
      {stats.map((stat, idx) => (
        <div
          key={stat.label}
          className="text-center p-2"
          style={{ transitionDelay: `${idx * 100}ms` }}
        >
          <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 mx-auto text-accent mb-2 sm:mb-3" />
          <p className="text-xl sm:text-2xl font-display">{stat.value}</p>
          <p className="text-[10px] sm:text-xs text-muted-foreground tracking-widest uppercase mt-1">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── Featured space cards (counter + social) ─────────────────────────
function FeaturedSpaces() {
  const cards = [
    {
      src: counter1,
      title: "The Counter",
      description:
        "A clean, welcoming counter that greets every guest and sets the tone for the Brea Mall experience.",
      icon: Coffee,
      badge: "Counter",
    },
    {
      src: counter2,
      title: "Counter Details",
      description:
        "Thoughtful materials and finishes that balance warmth with durability for a high-traffic mall location.",
      icon: Utensils,
      badge: "Counter",
    },
    {
      src: counter3,
      title: "Service Flow",
      description:
        "A layout built for smooth service — organized, efficient, and ready for peak hours.",
      icon: Flame,
      badge: "Counter",
    },
    {
      src: social,
      title: "A Social Space",
      description:
        "A place where people come together — designed to feel open, comfortable, and full of life.",
      icon: Users,
      badge: "Social",
    },
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      <div className="mb-8 sm:mb-12">
        <p className="kicker reveal reveal-fade">Featured Spaces</p>
        <h2 className="reveal reveal-up mt-2 sm:mt-4 text-3xl sm:text-4xl md:text-5xl">
          <em className="italic text-accent">Palmetto</em> Brea Mall
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="reveal reveal-up group relative overflow-hidden rounded-sm border border-border/40 bg-muted/10"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black/5 dark:bg-white/5">
                <img
                  src={card.src}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider uppercase backdrop-blur bg-black/50 text-white border border-white/20">
                    {card.badge}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-accent flex-shrink-0" />
                  <h3 className="text-lg sm:text-xl font-display">
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Video section ───────────────────────────────────────────────────

function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Asegurar muted para autoplay (política de navegadores)
    video.muted = true;

    // Reiniciar cada 5 segundos
    const interval = setInterval(() => {
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {
          // Si el navegador bloquea el autoplay, se ignora
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
      <div className="mb-8 sm:mb-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Play className="h-4 w-4 text-accent" />
          <span className="text-xs text-accent font-medium tracking-widest uppercase">
            Watch the Space
          </span>
        </div>
        <h2 className="reveal reveal-up text-2xl sm:text-3xl md:text-4xl font-display">
          Inside <em className="italic text-accent">Brea Mall</em>
        </h2>
        <p className="reveal reveal-fade mt-3 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
          A closer look at the energy, the details, and the people that bring
          this space to life.
        </p>
      </div>

      <div className="reveal reveal-up relative overflow-hidden rounded-sm border border-border/40 bg-black/5 dark:bg-white/5">
        <video
          ref={videoRef}
          src={projectVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-auto max-h-[70vh] object-contain"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}


// ─── Highlight banner (design.jpeg) ──────────────────────────────────
function FeaturedHighlightSection() {
  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 my-8">
      <div className="p-8 sm:p-12 md:p-16 rounded-sm bg-muted/20 border border-border/40 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <Parallax speed={0.05}>
            <div className="relative overflow-hidden rounded-sm bg-muted/30 aspect-square sm:aspect-[4/3] lg:aspect-square flex items-center justify-center">
              <img
                src={banner}
                alt="Palmetto Brea Mall featured design"
                loading="lazy"
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium tracking-wider uppercase backdrop-blur bg-amber-500/80 text-white border border-amber-400/30">
                  Palmetto Brea Mall
                </span>
              </div>
            </div>
          </Parallax>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-xs text-accent font-medium tracking-widest uppercase">
                Featured Design
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display mb-4">
              Designed to Feel <em className="italic text-accent">Connected</em>
            </h3>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              At Palmetto Brea Mall, every element works together — from the
              counter that welcomes guests to the social space that brings people
              together. The design balances warmth, functionality, and a sense of
              place that fits naturally inside the mall.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border/30">
              <div className="flex items-center gap-3">
                <Sofa className="h-5 w-5 text-accent flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold">Inviting Counter</p>
                  <p className="text-[11px] text-muted-foreground">
                    Warm, welcoming first impression
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-accent flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold">Built for Flow</p>
                  <p className="text-[11px] text-muted-foreground">
                    Efficient service, consistent quality
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Main project section ────────────────────────────────────────────
function PalmettoBreaMallSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onScroll = () => {
      const el = parallaxRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${center * -0.06}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="breamall-gallery"
      className="relative py-16 sm:py-24 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-10 overflow-hidden"
    >
      {/* Decorative parallax blobs */}
      <div
        ref={parallaxRef}
        aria-hidden
        className="absolute -top-24 -right-24 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-accent/5 blur-3xl will-change-transform pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-32 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-blue-500/5 blur-3xl will-change-transform pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <p className="kicker reveal reveal-fade">Project Gallery</p>
            <h2 className="reveal reveal-up mt-2 sm:mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              <em className="italic text-accent">Palmetto</em> Brea Mall
            </h2>
            <p className="reveal reveal-up mt-3 text-xs sm:text-sm text-muted-foreground tracking-[0.15em] sm:tracking-[0.2em] uppercase flex items-center gap-2 sm:gap-3">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              Brea, California · Mall Location
            </p>
          </div>
          <p className="reveal reveal-fade max-w-md text-sm sm:text-base text-muted-foreground">
            Explore the full project — 16 images that walk through the counter,
            the social space, and every detail that makes Palmetto Brea Mall
            feel like home.
          </p>
        </div>

        <ProjectStats />

        {/* Carousel */}
        <div className="reveal reveal-up mt-8 sm:mt-12">
          <ProjectCarousel />
        </div>

        {/* Extra project details */}
        <div className="reveal reveal-fade mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 sm:p-8 bg-muted/20 rounded-sm border border-border/30">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
              <PenTool className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium">Design Concept</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Warm, welcoming spaces with a local feel
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Layers className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium">Key Features</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Counter · Social space · Smart flow
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 sm:col-span-2 md:col-span-1">
            <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Calendar className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium">Location</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Brea Mall, Brea, CA
              </p>
            </div>
          </div>
        </div>

        <p className="reveal reveal-fade mt-12 sm:mt-16 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.25em] uppercase text-muted-foreground text-center">
          Palmetto Brea Mall · Local roots, thoughtful design
        </p>
      </div>
    </section>
  );
}

// ─── Pre-footer banner ───────────────────────────────────────────────
function BeforeFooterBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="relative w-full overflow-hidden rounded-sm min-h-[260px] sm:min-h-[320px] md:min-h-[380px] lg:aspect-[21/9]">
        <img
          src={social}
          alt="Palmetto Brea Mall — atmosphere banner"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/85 via-black/50 to-black/25" />
        <div className="relative h-full min-h-[260px] sm:min-h-[320px] md:min-h-[380px] lg:min-h-0 w-full flex flex-col justify-end md:justify-center p-5 sm:p-8 md:p-12 lg:p-16 z-10 box-border">
          <p className="kicker reveal reveal-fade !text-white/80 text-xs sm:text-sm">
            Visit Palmetto Brea Mall
          </p>
          <h2 className="reveal reveal-up mt-2 sm:mt-4 text-2xl sm:text-4xl md:text-5xl text-white leading-[1.1] max-w-2xl font-display">
            Come See It <span className="text-accent/90">For Yourself</span>
          </h2>
          <p className="reveal reveal-fade mt-3 sm:mt-4 text-white/80 max-w-md text-xs sm:text-sm md:text-base leading-relaxed">
            Great spaces are best experienced in person. Stop by and feel the
            warmth of the counter and the energy of the social space.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Main page ───────────────────────────────────────────────────────
function PalmettoBreaMallPage() {
  useReveal();

  return (
    <main className="bg-background text-foreground w-full overflow-x-hidden">
      <Header />
      <article className="pt-20 sm:pt-24 md:pt-28 w-full">
        {/* Banner */}
        <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-6 sm:mb-8">
          <div className="relative w-full overflow-hidden rounded-sm min-h-[350px] sm:min-h-[400px] md:min-h-[450px] lg:aspect-[21/9]">
            <img
              src={banner}
              alt="Palmetto Brea Mall — business banner"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/85 via-black/50 to-black/25" />

            <div className="relative h-full min-h-[350px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-0 w-full flex flex-col justify-end md:justify-center p-5 sm:p-8 md:p-12 lg:p-16 z-10 box-border">
              <p className="kicker reveal reveal-fade !text-white/80 text-xs sm:text-sm">
                Featured Business · <span className="whitespace-nowrap">Palmetto Brea Mall</span>
              </p>
              <h1 className="reveal reveal-up mt-2 sm:mt-4 text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] max-w-2xl font-display">
                Brea Mall&apos;s <br className="hidden sm:inline" />
                <span className="text-accent/90">Counter &amp; Social Space</span>
              </h1>
              <p className="reveal reveal-fade mt-3 sm:mt-4 text-white/80 max-w-md text-xs sm:text-sm md:text-base leading-relaxed">
                A look inside Palmetto Brea Mall — a welcoming counter and a
                social space designed to feel connected, comfortable, and full of
                local character.
              </p>
              <div className="reveal reveal-fade mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-6 text-white/70 text-xs sm:text-sm">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                  Open daily
                </span>
                <span className="w-px h-3.5 sm:h-6 bg-white/20" />
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Sofa className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0" />
                  Welcoming counter
                </span>
                <span className="w-px h-3.5 sm:h-6 bg-white/20" />
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-400 flex-shrink-0" />
                  Brea, CA
                </span>
              </div>
            </div>
          </div>
        </header>

        <PalmettoBreaMallSection />
        <FeaturedSpaces />
        <VideoSection />
        <FeaturedHighlightSection />
        <BeforeFooterBanner />
        <Consultation />

        <nav
          aria-label="Related"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-12 sm:pb-16 flex flex-wrap gap-4 text-xs sm:text-sm"
        >
          <Link
            to="/"
            className="underline underline-offset-4 hover:text-accent transition-colors"
          >
            ← Back to DECOBAY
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

// ─── Route ───────────────────────────────────────────────────────────
export const Route = createFileRoute("/breamall")({
  head: () => ({
    meta: [
      { title: "Palmetto Brea Mall — Counter & Social Space | DECOBAY" },
      {
        name: "description",
        content:
          "A look inside Palmetto Brea Mall — a welcoming counter and a social space in Brea, California. Warm, connected spaces designed by DECOBAY.",
      },
      {
        name: "keywords",
        content:
          "Palmetto Brea Mall, counter design, social space, Brea California, DECOBAY, hospitality spaces, residential and commercial design",
      },
      { property: "og:title", content: "Palmetto Brea Mall — Counter & Social Space" },
      {
        property: "og:description",
        content:
          "Inside Palmetto Brea Mall — a welcoming counter and a social space designed to feel connected and full of local character.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://decobayinteriors.com/breamall" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Palmetto Brea Mall — Counter & Social Space" },
      {
        name: "twitter:description",
        content:
          "Inside Palmetto Brea Mall — a welcoming counter and a social space designed to feel connected and full of local character.",
      },
    ],
    links: [{ rel: "canonical", href: "https://decobayinteriors.com/breamall" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: "Palmetto Brea Mall — Counter & Social Space",
          about: "Residential and commercial design showcase of a counter and social space in Brea, California",
          url: "https://decobayinteriors.com/breamall",
          locationCreated: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Brea",
              addressRegion: "CA",
              addressCountry: "US",
            },
          },
          creator: {
            "@type": "Organization",
            name: "DECOBAY",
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
              name: "Palmetto Brea Mall",
              item: "https://decobayinteriors.com/breamall",
            },
          ],
        }),
      },
    ],
  }),
  component: PalmettoBreaMallPage,
});
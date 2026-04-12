"use client";

import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  CarFront,
  CheckCircle,
  ChevronDown,
  Clock,
  CloudRain,
  Droplets,
  Fence,
  Footprints,
  Home as HomeIcon,
  Layers,
  Phone,
  Shield,
  Sparkles,
  SprayCan,
  Star,
  Trash2,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const PHONE_DISPLAY = "440-600-0355";
const PHONE_TEL = "tel:+14406000355";

/** Section shell: clear step + accent + vertical rhythm */
const sectionShell =
  "border-t-4 border-blue-500 px-4 py-24 transition-colors duration-300";

const btnCall =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-[#16a34a] px-7 py-4 text-lg font-extrabold text-white shadow-lg shadow-green-700/35 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-[#15803d] hover:shadow-xl active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700";

const btnCallPulse = `${btnCall} animate-pulse-glow shadow-[0_0_40px_-4px_rgba(34,197,94,0.65)]`;

const btnBlue =
  "inline-flex items-center justify-center rounded-2xl bg-[#0f3b5f] px-8 py-4 text-lg font-extrabold text-white shadow-lg shadow-[#0f3b5f]/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-[#0c3252] hover:shadow-xl active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a6fa3]";

const btnWhiteOutline =
  "inline-flex items-center justify-center rounded-2xl border-2 border-white bg-white/10 px-8 py-4 text-lg font-extrabold text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:border-white hover:bg-white/20 hover:shadow-xl active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const btnWhiteSolid =
  "inline-flex items-center justify-center rounded-2xl border-2 border-white bg-white px-8 py-4 text-lg font-extrabold text-[#0f3b5f] shadow-md transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:bg-slate-50 hover:shadow-lg active:scale-[0.98]";

const services: { name: string; Icon: LucideIcon }[] = [
  { name: "Driveways", Icon: CarFront },
  { name: "Sidewalks", Icon: Footprints },
  { name: "Patios", Icon: Armchair },
  { name: "Decks", Icon: Layers },
  { name: "Trash Cans", Icon: Trash2 },
  { name: "House Siding", Icon: HomeIcon },
  { name: "Fences", Icon: Fence },
  { name: "Roof Cleaning", Icon: CloudRain },
  { name: "Sealing", Icon: Droplets },
];

const faqItems: { question: string; answer: string }[] = [
  {
    question: "How much does pressure washing cost?",
    answer:
      "Pricing depends on the size of the area, surface type, and how much buildup we are removing. We provide free estimates in Lorain County so you get an exact price before any work begins — no surprises.",
  },
  {
    question: "How long does it take?",
    answer:
      "Most residential jobs take a few hours to a full day. We will give you a realistic time window when you book and keep you updated on site.",
  },
  {
    question: "Is it safe for my home?",
    answer:
      "Yes. We adjust pressure, spray patterns, and cleaning methods for siding, concrete, wood, and other materials so surfaces are cleaned thoroughly without unnecessary wear.",
  },
  {
    question: "Do you bring your own equipment?",
    answer:
      "Yes — we arrive with professional-grade pressure washing equipment, hoses, and the right cleaners for your job. You only provide access to water and the areas to be cleaned.",
  },
  {
    question: "Do you offer free estimates?",
    answer: `Absolutely. Call or text ${PHONE_DISPLAY} or use the quote form on this page. We will follow up with pricing and availability, usually very quickly.`,
  },
];

export default function Home() {
  const [position, setPosition] = useState(50);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [sliderWidth, setSliderWidth] = useState(0);
  const slider1Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = slider1Ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setSliderWidth(el.offsetWidth));
    ro.observe(el);
    setSliderWidth(el.offsetWidth);
    return () => ro.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#eef6ff] via-white to-[#f8fafc] ...text-neutral-900 antialiased">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b-4 border-blue-500 bg-[#0f3b5f] shadow-[0_6px_28px_-10px_rgba(15,59,95,0.18)] backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a
            href="#"
            className="flex min-w-0 items-center gap-3 transition-all duration-300 hover:opacity-90 sm:gap-4"
          >
            <Image
              src="/logo.png"
              alt="AP Pressure Washing logo"
              width={50}
              height={50}
              className="h-12 w-auto shrink-0 object-contain sm:h-[50px] sm:w-auto"
              priority
            />
            <span className="truncate text-lg font-extrabold tracking-tight text-white sm:text-xl">
              AP Pressure Washing
            </span>
          </a>
          <nav className="flex shrink-0 items-center gap-3 sm:gap-8" aria-label="Primary">
            <a
              href="#services"
              className="text-sm font-bold text-white underline-offset-4 transition-all duration-300 hover:scale-105 hover:text-blue-200 hover:underline sm:text-base"
            >
              Services
            </a>
            <a
              href="#quote"
              className="text-sm font-bold text-white underline-offset-4 transition-all duration-300 hover:scale-105 hover:text-blue-200 hover:underline sm:text-base"
            >
              Quote
            </a>
            <a
              href={PHONE_TEL}
              className={`${btnCall} !rounded-2xl !px-4 !py-2.5 !text-sm sm:!px-5 sm:!py-3 sm:!text-base`}
            >
              Call
            </a>
          </nav>
        </div>
      </header>

      {/* STICKY CTA (FAB) */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href={PHONE_TEL}
          className={`${btnCallPulse} rounded-full !px-6 !py-4 text-sm shadow-2xl ring-2 ring-white transition-all duration-300 hover:scale-105 sm:!text-base`}
        >
          <Phone className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" strokeWidth={2.25} aria-hidden />
          Call Now

        </a>
      </div>

      {/* HERO — dark blue → primary blue + cleaner.jpg + overlays */}
      <section className="relative isolate flex min-h-[560px] flex-col justify-center overflow-hidden px-4 py-24 text-center sm:min-h-[600px]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/cleaner.jpg"
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/50" aria-hidden />


          <div
            className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0f3b5f]/70"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_0%,rgba(42,111,163,0.35),transparent_55%)]"
            aria-hidden
          />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl space-y-8">
          <p className="mx-auto inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg backdrop-blur-md sm:text-sm">
            <span>Lorain County</span>
            <span className="text-white/45">|</span>
            <span>Free Estimates</span>
            <span className="text-white/45">|</span>
            <span>Residential &amp; Commercial</span>
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_40px_rgba(0,0,0,0.6)] sm:text-5xl md:text-6xl lg:text-7xl">
            Make Your Home Look Brand New
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-white/95 sm:text-xl md:text-2xl">
            ⭐⭐⭐⭐⭐ Rated 5 Stars in Lorain County

            ✔ Student-Owned Local Business
          </p>
          <div className="space-y-3 pt-1">
            <p className="text-xl font-bold text-white sm:text-2xl md:text-3xl">
              Professional Pressure Washing
            </p>
            <p className="text-base font-medium leading-relaxed text-sky-100/95 sm:text-lg md:text-xl">
              Serving Lorain County
            </p>
          </div>
          <div className="flex flex-col items-stretch justify-center gap-4 pt-12 sm:flex-row sm:flex-wrap sm:justify-center">
            <a href={PHONE_TEL} className={btnCallPulse}>
              <Phone className="h-6 w-6" aria-hidden />
              Call Now
            </a>
            <a href="#quote" className={btnWhiteOutline}>
              Get Free Quote
            </a>



          </div>
        </div>
      </section>
      <section className="px-4 py-16 bg-[#f1f7f3] text-center">
        <h2 className="text-3xl font-extrabold text-[#0f3b5f]">
          Simple, Affordable Pricing
        </h2>

        <p className="mt-4 text-lg text-neutral-700">
          Driveways starting at $99 <br />
          Most homes: $150–$300 <br />
          Free quotes — no surprises
        </p>

        <a
          href="#quote"
          className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-3 font-bold text-white"
        >
          Get Free Quote
        </a>
      </section>

      {/* SERVICES — white */}
      <section
        id="services"
        className={`${sectionShell} scroll-mt-[80px] bg-gradient-to-b from-white to-[#eef6ff]`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-center text-4xl font-extrabold tracking-tight text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Our Services
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-neutral-500 sm:text-lg md:text-xl">
            Complete exterior cleaning with sharp attention to detail.
          </p>
          <ul className="mt-16 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3">
            {services.map(({ name, Icon }) => (
              <li key={name}>
                <button
                  type="button"
                  className="group relative flex h-full min-h-[172px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-[#1c5a85]/15 bg-gradient-to-b from-white to-[#eef6ff] p-6 text-center shadow-md transition-all duration-300 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-[#0f3b5f] before:via-[#2a6fa3] before:to-[#1c5a85] before:opacity-0 before:transition-opacity before:duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[#2a6fa3] hover:shadow-xl group-hover:before:opacity-100 sm:min-h-[184px]"
                  onClick={() => document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <span className="mb-4 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-[#eef6ff] text-[#0f3b5f] shadow-inner ring-2 ring-[#2a6fa3]/25 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1c5a85] group-hover:text-white group-hover:ring-[#2a6fa3]/40">
                    <Icon className="h-8 w-8" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="text-sm font-bold text-neutral-900 sm:text-base">{name}</span>
                  <span className="mt-2 text-xs font-semibold text-[#2a6fa3] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Tap for a quote
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BEFORE / AFTER — light blue */}
      <section className={`${sectionShell} bg-gradient-to-b from-[#cfe8ff] to-[#e0f2fe]`}>
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-4xl font-extrabold tracking-tight text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            See The Difference
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#1c5a85] sm:text-lg md:text-xl">
            Drag the divider to compare a real local job — professional results you can expect at
            your property.
          </p>
        </div>

        <div
          ref={slider1Ref}
          className="relative mx-auto mt-16 max-w-2xl cursor-ew-resize select-none overflow-hidden rounded-2xl border-2 border-[#1c5a85]/20 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl ring-1 ring-[#2a6fa3]/15"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setPosition(((e.clientX - rect.left) / rect.width) * 100);
          }}
          onTouchMove={(e) => {
            const t = e.touches[0];
            if (!t) return;
            const rect = e.currentTarget.getBoundingClientRect();
            setPosition(
              Math.min(100, Math.max(0, ((t.clientX - rect.left) / rect.width) * 100)),
            );
          }}
          role="img"
          aria-label="Before and after comparison"
        >
          <div className="relative aspect-[4/3] w-full min-h-[260px] sm:min-h-[320px]">
            <img
              src="/after1.jpg"
              alt="After cleaning — featured project"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
              aria-hidden
            />
            <p className="pointer-events-none absolute left-1/2 top-5 z-20 max-w-[92%] -translate-x-1/2 rounded-2xl bg-black/50 px-4 py-2 text-center text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm sm:text-sm">
              Slide to reveal the transformation
            </p>
            <span className="absolute bottom-4 right-4 z-20 rounded-xl bg-neutral-950/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white ring-1 ring-white/25 sm:text-sm">
              After
            </span>
            <div
              className="absolute inset-y-0 left-0 z-10 overflow-hidden border-r-[3px] border-white shadow-[8px_0_24px_rgba(0,0,0,0.35)]"
              style={{ width: `${position}%` }}
            >
              <img
                src="/before1.jpg"
                alt="Before cleaning — featured project"
                className="absolute left-0 top-0 h-full object-cover"
                style={{ width: sliderWidth ? `${sliderWidth}px` : "100%", maxWidth: "none" }}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                aria-hidden
              />
              <span className="absolute bottom-4 left-4 z-20 rounded-xl bg-neutral-950/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white ring-1 ring-white/25 sm:text-sm">
                Before
              </span>
            </div>
            <div
              className="pointer-events-none absolute bottom-0 top-0 z-30 w-1 bg-white shadow-lg"
              style={{ left: `${position}%`, transform: "translateX(-50%)" }}
            />
          </div>
        </div>
      </section>

      {/* HOUSE BEFORE / AFTER — gray */}
      <section
        id="house-before-after"
        className={`${sectionShell} bg-[#f8fafc]`}
      >
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-4xl font-extrabold tracking-tight text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Whole-Home Curb Appeal
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-500 sm:text-lg md:text-xl">
            Siding, trim, and exteriors — a clear before and after from a full house wash (not the
            same photos as the slider above).
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-2">
          <figure className="group relative overflow-hidden rounded-2xl border-2 border-[#1c5a85]/15 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/before2.jpg"
                alt="House exterior before soft washing"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f3b5f]/50 via-black/25 to-transparent"
                aria-hidden
              />
            </div>
            <figcaption className="pointer-events-none absolute bottom-4 left-4 rounded-xl bg-neutral-950/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white ring-1 ring-white/25 sm:text-sm">
              Before
            </figcaption>
          </figure>
          <figure className="group relative overflow-hidden rounded-2xl border-2 border-[#1c5a85]/15 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/after2.jpg"
                alt="House exterior after soft washing"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f3b5f]/50 via-black/25 to-transparent"
                aria-hidden
              />
            </div>
            <figcaption className="pointer-events-none absolute bottom-4 right-4 rounded-xl bg-neutral-950/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white ring-1 ring-white/25 sm:text-sm">
              After
            </figcaption>
          </figure>
        </div>
      </section>

      {/* FEATURED JOB — driveway.jpg (mid-page) */}
      <section
        id="featured-job"
        className={`${sectionShell} bg-white`}
      >
        <div className="mx-auto max-w-6xl text-center">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-4xl font-extrabold tracking-tight text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Featured Job
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-500 sm:text-lg md:text-xl">
            Driveway and concrete that look like new — full-width results from a recent Lorain County
            wash.
          </p>
        </div>
        <div className="mx-auto mt-14 max-w-6xl">
          <figure className="group relative w-full overflow-hidden rounded-2xl border-2 border-[#1c5a85]/20 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="relative aspect-[16/9] w-full min-h-[220px] sm:min-h-[320px] md:aspect-[2.2/1]">
              <Image
                src="/driveway.jpg"
                alt="Driveway pressure washing result"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="100vw"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f3b5f]/75 via-[#0f3b5f]/25 to-black/20"
                aria-hidden
              />
              <figcaption className="absolute inset-x-0 bottom-0 z-10 px-6 pb-8 pt-16 text-center sm:pb-10">
                <p className="text-2xl font-extrabold tracking-tight text-white drop-shadow-lg sm:text-3xl md:text-4xl">
                  Real Results from Local Jobs
                </p>
                <p className="mt-2 text-sm font-semibold text-sky-100/95 sm:text-base">
                  Same crew. Same standards. Your street next.
                </p>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>


      {/* TRUST — gray */}
      <section className={`${sectionShell} bg-white`}>
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-center text-4xl font-extrabold text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Why Homeowners Trust Us
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-neutral-500 sm:text-lg md:text-xl">
            Straight talk, fair pricing, and workmanship you can see from the curb.
          </p>
          <div className="mt-16 flex flex-col items-center gap-6 md:flex-row md:items-stretch md:justify-center">
            {[
              {
                title: "Affordable",
                body: "Premium results without the premium price tag — clear quotes every time.",
                Icon: CheckCircle,
              },
              {
                title: "Reliable",
                body: "We show up when we say we will and communicate every step of the way.",
                Icon: Clock,
              },
              {
                title: "Local",
                body: "Student-owned and Lorain County–proud. Your neighbors are our reputation.",
                Icon: Shield,
              },
            ].map(({ title, body, Icon }) => (
              <div
                key={title}
                className="group flex w-full max-w-md flex-1 flex-col rounded-2xl border-2 border-[#1c5a85]/12 bg-white p-10 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[#2a6fa3]/35 hover:shadow-xl md:max-w-none"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#eef6ff] text-[#0f3b5f] shadow-inner ring-2 ring-[#2a6fa3]/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1c5a85] group-hover:text-[#0f3b5f]">
                  <Icon className="h-9 w-9" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="text-xl font-extrabold text-white">{title}</h3>
                <p className="mt-4 flex-1 text-sm font-medium leading-relaxed text-neutral-600 sm:text-base">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — white */}
      <section className={`${sectionShell} bg-white`}>
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-center text-4xl font-extrabold text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Why Choose Us
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-neutral-600 sm:text-lg md:text-xl">
            Four reasons customers keep coming back — and referring friends.
          </p>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Fast Response",
                body: "Quick replies and scheduling that fits your week — not ours.",
                Icon: Zap,
              },
              {
                title: "Detail Obsessed",
                body: "Edges, corners, and finish lines get the same care as the big areas.",
                Icon: Sparkles,
              },
              {
                title: "Pro Equipment",
                body: "Commercial-grade pressure washing gear for even, safe cleaning.",
                Icon: SprayCan,
              },
              {
                title: "Satisfaction Focused",
                body: "We treat your home like our own — respectful crews and clean job sites.",
                Icon: Shield,
              },
            ].map(({ title, body, Icon }) => (
              <div
                key={title}
                className="group flex min-h-[228px] flex-col rounded-2xl border-2 border-[#1c5a85]/12 bg-gradient-to-b from-[#eef6ff]/80 to-white p-8 shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[#2a6fa3]/40 hover:shadow-xl"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#eef6ff] text-[#0f3b5f] shadow-inner ring-2 ring-[#2a6fa3]/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#1c5a85] group-hover:text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="text-lg font-extrabold text-[#0f3b5f]">{title}</h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-neutral-600">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAST RESPONSE GUARANTEE — gradient with accent */}
      <section className="relative overflow-hidden border-t-4 border-[#2a6fa3] bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85] px-4 py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background: "radial-gradient(circle at 15% 40%, rgba(255,255,255,0.2), transparent 42%), radial-gradient(circle at 85% 60%, rgba(238,246,255,0.12), transparent 40%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/15 p-4 text-white shadow-lg ring-2 ring-white/30 transition-all duration-300 hover:scale-105">
              <Zap className="h-10 w-10 sm:h-11 sm:w-11" strokeWidth={1.75} aria-hidden />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-sky-100">Our promise</p>
              <p className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
                Fast Response Guarantee
              </p>
              <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-sky-50/95 sm:text-base">
                Messages returned quickly and scheduling that respects your time — because nobody
                likes waiting around for a callback.
              </p>
            </div>
          </div>
          <a
            href="#quote"
            className={`${btnWhiteSolid} shrink-0 !border-white !text-[#0f3b5f] !shadow-lg transition-all duration-300 hover:scale-105`}
          >
            Book Now
          </a>
        </div>
      </section>

      {/* REVIEWS — light blue */}
      <section className={`${sectionShell} bg-[#eef6ff]`}>
        <div className="mx-auto max-w-6xl text-center">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-4xl font-extrabold text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Customer Reviews
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-500 sm:text-lg md:text-xl">
            Five-star experiences from homeowners across Lorain County.
          </p>
        </div>

        <div className="mx-auto mt-16 flex max-w-5xl flex-col gap-6 md:flex-row md:items-start md:justify-center md:gap-5">
          {[
            {
              quote: "My driveway looks brand new. Payton showed up on time, explained everything, and didn’t miss a single spot. You can tell they actually care about the work.",
              author: "John D. — Elyria",
            },
            {
              quote: "Andy and Payton did an amazing job on our house and sidewalk. Super respectful, worked hard the whole time, and the results honestly surprised me.",
              author: "Sarah M. — Lorain",
            },
            {
              quote: "Fast, affordable, and way better than I expected. These guys are legit — I’ll definitely be calling them again.",
              author: "Mike R. — Amherst",
            },
          ].map((r, i) => (
            <div
              key={r.author}
              className={`group flex min-h-[228px] flex-1 flex-col rounded-2xl border-2 border-[#1c5a85]/12 bg-white p-8 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-xl md:max-w-sm ${i === 1 ? "md:mt-10" : ""
                }`}
            >
              <div className="flex gap-0.5 text-amber-500" aria-hidden>
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-amber-400" strokeWidth={0} />
                ))}
              </div>

              <p className="mt-5 flex-1 text-lg font-semibold leading-relaxed text-neutral-900">
                &ldquo;{r.quote}&rdquo;
              </p>

              <p className="mt-6 text-sm font-extrabold text-[#1c5a85]">
                — {r.author}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT — gray */}
      <section className={`${sectionShell} bg-[#f8fafc]`}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85] lg:mx-0" aria-hidden />
            <h2 className="text-center text-4xl font-extrabold text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-left lg:text-7xl">
              About Us
            </h2>
            <p className="mt-6 text-center text-lg font-medium leading-relaxed text-neutral-600 sm:text-xl lg:text-left">
              AP Pressure Washing is run by Payton Gilles and Andy Malloy, two student athletes from
              Lorain County. We bring the same discipline, hustle, and teamwork from the field into
              every job — with a focus on quality, respect for your property, and results you can be
              proud of.
            </p>
          </div>
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="flex aspect-[4/5] w-full max-w-md flex-col items-center justify-center gap-6 rounded-2xl border-2 border-[#2a6fa3]/20 bg-gradient-to-br from-[#eef6ff] to-white p-10 shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl lg:max-w-lg">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#0f3b5f] text-white shadow-lg ring-4 ring-[#2a6fa3]/35">
                <Shield className="h-14 w-14" strokeWidth={1.5} aria-hidden />
              </div>
              <p className="text-center text-sm font-semibold uppercase tracking-widest text-neutral-500">
                Locally owned · Lorain County
              </p>
              <p className="text-center text-lg font-bold text-[#0f3b5f]">
                Focused on quality, results, and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE — soft gradient strip */}
      <section
        id="quote"
        className={`${sectionShell} scroll-mt-[80px] bg-gradient-to-b from-[#eef6ff] via-white to-[#f8fafc]`}
      >
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-4xl font-extrabold text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Get a Free Quote
          </h2>
          <p className="mt-6 text-base font-medium leading-relaxed text-neutral-500 sm:text-lg md:text-xl">
            Tell us what you need cleaned — we&apos;ll follow up with pricing and availability.
          </p>
        </div>
        <form action="https://formspree.io/f/xzdknyzj" method="POST" className="mx-auto mt-16 flex max-w-xl flex-col gap-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="rounded-2xl border-2 border-[#1c5a85]/15 bg-white px-5 py-4 font-medium text-neutral-900 shadow-sm outline-none transition-all duration-300 focus:border-[#2a6fa3] focus:ring-4 focus:ring-[#2a6fa3]/20"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="rounded-2xl border-2 border-[#1c5a85]/15 bg-white px-5 py-4 font-medium text-neutral-900 shadow-sm outline-none transition-all duration-300 focus:border-[#2a6fa3] focus:ring-4 focus:ring-[#2a6fa3]/20"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            className="rounded-2xl border-2 border-[#1c5a85]/15 bg-white px-5 py-4 font-medium text-neutral-900 shadow-sm outline-none transition-all duration-300 focus:border-[#2a6fa3] focus:ring-4 focus:ring-[#2a6fa3]/20"
          />
          <textarea
            name="details"
            placeholder="What do you need cleaned?"
            rows={4}
            className="rounded-2xl border-2 border-[#1c5a85]/15 bg-white px-5 py-4 font-medium text-neutral-900 shadow-sm outline-none transition-all duration-300 focus:border-[#2a6fa3] focus:ring-4 focus:ring-[#2a6fa3]/20"
          />
          <button type="submit" className={`${btnBlue} w-full !py-5`}>
            Get My Free Quote
          </button>
        </form>
      </section>

      {/* MAP — white */}
      <section className={`${sectionShell} bg-gradient-to-r from-[#1e3a5f] to-[#2c5f8a] text-white`}>
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Serving Lorain County
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-white/80 md:text-xl">
            Based locally — fast response times and reliable service.
          </p>
          <div className="mx-auto mt-14 overflow-hidden rounded-2xl border-2 border-[#1c5a85]/15 bg-[#eef6ff] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ring-1 ring-[#2a6fa3]/10">
            <iframe
              title="Map of Lorain County, Ohio"
              src="https://www.google.com/maps?q=Lorain%20County%20Ohio&output=embed"
              className="h-[400px] w-full min-h-[280px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ — gray */}
      <section id="faq" className={`${sectionShell} bg-[#f8fafc]`}>
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85]" aria-hidden />
          <h2 className="text-center text-4xl font-extrabold text-[#0f3b5f] sm:text-5xl md:text-6xl lg:text-7xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-neutral-500 sm:text-lg">
            Honest answers before you book — no pressure, just clear information.
          </p>
          <div className="mt-14 space-y-4">
            {faqItems.map((item, i) => {
              const open = faqOpen === i;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border-2 border-[#1c5a85]/12 bg-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setFaqOpen(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-all duration-300 hover:bg-[#eef6ff]/70"
                    aria-expanded={open}
                  >
                    <span className="text-base font-bold leading-snug text-[#0f3b5f] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-6 w-6 shrink-0 text-[#2a6fa3] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </button>
                  {open ? (
                    <p className="border-t border-slate-200/80 px-6 pb-5 pt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT — CTA gradient, big white phone, glow call */}
      <section className="relative overflow-hidden border-t-4 border-blue-500 bg-gradient-to-br from-[#0f3b5f] via-[#2a6fa3] to-[#1c5a85] px-4 py-24 text-center text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(34,197,94,0.22), transparent 55%), radial-gradient(circle at 10% 20%, rgba(238,246,255,0.08), transparent 35%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-3xl space-y-8">
          <h2 className="text-4xl font-extrabold sm:text-5xl md:text-6xl lg:text-7xl">Free Estimates</h2>
          <p className="text-lg font-medium leading-relaxed text-sky-50/95 sm:text-xl md:text-2xl">
            Call or Text
          </p>
          <a
            href={PHONE_TEL}
            className="block text-5xl font-extrabold leading-none tracking-tight text-white underline-offset-[10px] drop-shadow-[0_0_28px_rgba(255,255,255,0.18)] transition-all duration-300 hover:scale-105 hover:text-white hover:underline sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl"
          >
            {PHONE_DISPLAY}
          </a>
          <p className="text-xl font-extrabold text-amber-200 sm:text-2xl md:text-3xl">
            ⚠️ Limited spots this week — book before we’re full
          </p>
          <div className="mx-auto flex max-w-lg flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
            <a href={PHONE_TEL} className={`${btnCallPulse} !py-5 !text-lg`}>
              <Phone className="h-6 w-6" aria-hidden />
              Call or Text Now
            </a>
            <a href="#quote" className={btnWhiteSolid}>
              Get Free Quote
            </a>
          </div>
        </div>
      </section>
      <section className="bg-[#1e3a5f] text-white px-6 py-16">
        <p className="text-white/90">
          Email:
          <a href="mailto:info@apwashohio.com" className="underline ml-1">
            info@apwashohio.com
          </a>
        </p>
        <div className="max-w-5xl mx-auto text-center space-y-6">

          <img
            src="/logo.png"
            alt="AP Pressure Washing"
            className="mx-auto h-24 drop-shadow-lg"
          />

          <h2 className="text-3xl font-extrabold">
            AP Pressure Washing
          </h2>

          <p className="text-white/80">
            Serving Lorain County with reliable, affordable exterior cleaning.
          </p>

          <div className="space-y-2 text-white/90">
            <p>✔ Local Student-Owned Business</p>
            <p>✔ Fast Response Times</p>
            <p>✔ Free Estimates</p>
            <p>✔ 100% Satisfaction Guaranteed</p>
          </div>



          <p className="text-sm text-white/70 pt-4">
            No pressure. No commitment. Just a fast, free quote.
          </p>

        </div>
      </section>
    </main>
  );
}

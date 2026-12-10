"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useHeroMode } from "./utils";

gsap.registerPlugin(ScrollTrigger);

const RestaurantCanvas = dynamic(() => import("./RestaurantCanvas"), {
  ssr: false,
});

export default function CinematicHero() {
  const mode = useHeroMode();
  const [canvasReady, setCanvasReady] = useState(false);
  const [staticView, setStaticView] = useState("exterior");

  const sectionRef = useRef(null);
  const scrollCueRef = useRef(null);
  const progressFillRef = useRef(null);
  const posterExtRef = useRef(null);
  const posterIntRef = useRef(null);

  // Staggered Hero Typography Refs (hidden initially, revealed stylishly on scroll)
  const ruleRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const actionsRef = useRef(null);

  // Shared mutable state read by Three.js useFrame at 60fps without React re-renders
  const scrollState = useRef({
    camProgress: 0,
    doorProgress: 0,
  });

  useEffect(() => {
    if (mode === "pending" || mode === "static") return;
    const section = sectionRef.current;
    if (!section) return;

    scrollState.current.camProgress = 0;
    scrollState.current.doorProgress = 0;

    // Prevent mobile browser URL-bar height changes from jittering GSAP pin/scrub
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=85%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Bottom architectural progress hairline (0 -> 1)
      if (progressFillRef.current) {
        tl.fromTo(
          progressFillRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: "none" },
          0
        );
      }

      // Initial welcome heading fades out smoothly on the first scroll
      if (scrollCueRef.current) {
        tl.to(
          scrollCueRef.current,
          {
            autoAlpha: 0,
            y: -16,
            filter: "blur(6px)",
            duration: 0.09,
            ease: "power2.inOut",
          },
          0
        );
      }

      // Camera forward dolly along the stone walkway up to the open porch threshold
      tl.to(
        scrollState.current,
        {
          camProgress: 1,
          duration: 1,
          ease: "power2.inOut",
        },
        0
      );

      // Double entrance doors swing inward in coordination as camera approaches porch
      tl.to(
        scrollState.current,
        {
          doorProgress: 1,
          duration: 0.68,
          ease: "power2.inOut",
        },
        0.18
      );

      // Fallback poster mode choreography (if WebGL is unavailable / saveData)
      if (mode === "poster" && posterExtRef.current && posterIntRef.current) {
        tl.fromTo(
          posterExtRef.current,
          { scale: 1 },
          { scale: 1.24, autoAlpha: 0, duration: 0.72, ease: "power2.inOut" },
          0.12
        );
        tl.fromTo(
          posterIntRef.current,
          { scale: 1.1, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.65, ease: "power2.out" },
          0.22
        );
      }

      // FIRST-SCROLL HERO TEXT REVEAL (completes right after the 1st scroll)
      if (ruleRef.current) {
        tl.fromTo(
          ruleRef.current,
          { autoAlpha: 0, scaleX: 0 },
          { autoAlpha: 1, scaleX: 1, duration: 0.14, ease: "power3.out" },
          0.06
        );
      }

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { autoAlpha: 0, y: 16, filter: "blur(6px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.16,
            ease: "power3.out",
          },
          0.08
        );
      }

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { autoAlpha: 0, y: 26, scale: 0.96, filter: "blur(8px)" },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.2,
            ease: "power3.out",
          },
          0.11
        );
      }

      if (subtitleRef.current) {
        tl.fromTo(
          subtitleRef.current,
          { autoAlpha: 0, y: 18, filter: "blur(5px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.18,
            ease: "power2.out",
          },
          0.15
        );
      }

      if (actionsRef.current) {
        tl.fromTo(
          actionsRef.current,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.18,
            ease: "power2.out",
          },
          0.19
        );
      }
    }, section);

    return () => ctx.revert();
  }, [mode]);

  // Reduced-motion accessible experience
  if (mode === "static") {
    return (
      <section
        aria-label="Isnapulla Heritage Family Restaurant"
        className="relative min-h-screen w-full bg-[#0c0a09] text-[#f4ece0] flex flex-col justify-end overflow-hidden pt-28"
      >
        <div className="absolute inset-0">
          <Image
            src={
              staticView === "exterior"
                ? "/images/cinematic/exterior-poster.jpg"
                : "/images/cinematic/interior-poster.jpg"
            }
            alt={
              staticView === "exterior"
                ? "Exterior of Isnapulla Heritage Family Restaurant at dusk"
                : "Warm illuminated interior of Isnapulla Heritage Family Restaurant"
            }
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/90 via-[#090807]/25 to-[#090807]/50" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 pb-16 text-center">
          <div className="flex justify-center gap-2 mb-6">
            <button
              type="button"
              onClick={() => setStaticView("exterior")}
              className={`px-4 py-2 rounded-full text-xs tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                staticView === "exterior"
                  ? "bg-[#c9a66b] text-[#0c0a09] border-[#c9a66b] font-semibold"
                  : "bg-[#14110f]/75 text-[#e6dac6] border-[#c9a66b]/35"
              }`}
            >
              Exterior
            </button>
            <button
              type="button"
              onClick={() => setStaticView("interior")}
              className={`px-4 py-2 rounded-full text-xs tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                staticView === "interior"
                  ? "bg-[#c9a66b] text-[#0c0a09] border-[#c9a66b] font-semibold"
                  : "bg-[#14110f]/75 text-[#e6dac6] border-[#c9a66b]/35"
              }`}
            >
              Entrance Reveal
            </button>
          </div>

          <p className="text-xs sm:text-sm tracking-[0.36em] uppercase text-[#d1ab67] mb-3">
            GOOD FOOD. GREAT TIMES.
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold text-[#f6efe3] tracking-tight mb-4">
            Isnapulla Heritage Family Restaurant
          </h1>
          <p className="text-sm sm:text-base text-[#d8ccb8]/90 max-w-xl mx-auto leading-relaxed">
            A place where tradition meets taste... for you and your family.
          </p>
        </div>
      </section>
    );
  }

  const isWebGLMode = mode === "high" || mode === "low";

  return (
    <div className="bg-[#0b0908] text-[#f4ece0]">
      <section
        ref={sectionRef}
        aria-label="Isnapulla Heritage Family Restaurant Entrance"
        className="relative h-screen supports-[height:100svh]:h-[100svh] min-h-[520px] w-full overflow-hidden bg-[#0b0908] select-none"
      >
        {/* Pre-hydration / Poster Backdrop */}
        <div
          ref={posterExtRef}
          className={`absolute inset-0 z-[1] transition-opacity duration-700 ${
            isWebGLMode && canvasReady ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <Image
            src="/images/cinematic/exterior-poster.jpg"
            alt="Isnapulla Heritage Family Restaurant exterior at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {mode === "poster" && (
          <div ref={posterIntRef} className="absolute inset-0 z-[2] opacity-0">
            <Image
              src="/images/cinematic/interior-poster.jpg"
              alt="Open entrance revealing the warm dining interior"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        )}

        {/* Real-Time Interactive 3D Environment */}
        {isWebGLMode && (
          <div className="absolute inset-0 z-[3] pointer-events-none">
            <RestaurantCanvas
              scrollState={scrollState}
              quality={mode}
              onReady={() => setCanvasReady(true)}
            />
          </div>
        )}

        {/* Subtle Atmospheric Lower Vignette for Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[5] pointer-events-none bg-[linear-gradient(to_bottom,rgba(9,8,7,0.18)_0%,rgba(9,8,7,0.0)_48%,rgba(9,8,7,0.88)_100%)]"
        />

        {/* Bottom Architectural Scroll Progress Hairline */}
        <div className="absolute bottom-0 left-0 right-0 z-[10] h-[2px] bg-[#f4ece0]/10 pointer-events-none overflow-hidden">
          <div
            ref={progressFillRef}
            className="h-full w-full bg-[#c9a66b] origin-left scale-x-0"
          />
        </div>

        {/* Initial Welcome Heading + Logo (visible at scroll = 0, fades out on 1st scroll) */}
        <div
          ref={scrollCueRef}
          className="absolute inset-x-0 bottom-8 sm:bottom-14 z-[10] px-4 sm:px-6 text-center pointer-events-none"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <div className="relative w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-[#c9a66b]/60 shadow-[0_8px_30px_rgba(0,0,0,0.85)] mb-3 sm:mb-4">
              <Image
                src="/logo.png"
                alt="Isnapulla Heritage Logo"
                fill
                priority
                sizes="80px"
                className="object-contain"
              />
            </div>
            <span className="block w-12 sm:w-14 h-px bg-gradient-to-r from-transparent via-[#c9a66b] to-transparent mb-3 sm:mb-3.5" />
            <h2 className="font-display font-medium text-lg min-[380px]:text-xl sm:text-3xl lg:text-[36px] leading-[1.25] text-[#f6efe3] tracking-[-0.01em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.92)]">
              Welcome to{" "}
              <span className="italic text-[#dfc085]">
                Dharga Town&apos;s Finest
              </span>{" "}
              Family Table
            </h2>
          </div>
        </div>

        {/* CHOREOGRAPHED HERO TEXT — Hidden at start, reveals in style on scroll */}
        <div className="absolute inset-x-0 bottom-24 md:bottom-12 z-[10] px-4 sm:px-6 text-center pointer-events-none">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <span
              ref={ruleRef}
              className="block w-14 sm:w-16 h-px bg-gradient-to-r from-transparent via-[#c9a66b] to-transparent mb-2.5 sm:mb-3.5 opacity-0 invisible origin-center"
            />

            <p
              ref={eyebrowRef}
              className="font-ui text-[10px] sm:text-xs tracking-[0.26em] sm:tracking-[0.42em] uppercase text-[#d8b474] font-semibold mb-2 sm:mb-3 opacity-0 invisible drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
            >
              GOOD FOOD. GREAT TIMES.
            </p>

            <h1
              ref={titleRef}
              className="font-display font-medium text-2xl min-[380px]:text-3xl sm:text-4xl lg:text-[54px] leading-[1.14] text-[#f6efe3] tracking-[-0.01em] mb-2.5 sm:mb-3.5 opacity-0 invisible drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
            >
              Isnapulla Heritage Family Restaurant
            </h1>

            <p
              ref={subtitleRef}
              className="font-sans text-xs min-[380px]:text-sm sm:text-base lg:text-[17px] text-[#e0d4c0]/92 max-w-xl mx-auto leading-relaxed mb-4 sm:mb-6 opacity-0 invisible drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]"
            >
              A place where tradition meets taste... for you and your family.
            </p>

            <div
              ref={actionsRef}
              className="flex flex-col min-[380px]:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 w-full min-[380px]:w-auto max-w-xs min-[380px]:max-w-none opacity-0 invisible pointer-events-auto"
            >
              <Link
                href="/menu"
                className="w-full min-[380px]:w-auto text-center px-6 sm:px-7 py-3 rounded-full bg-[#c9a66b] hover:bg-[#dfc089] text-[#0c0a09] text-xs font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase transition-all duration-300 shadow-lg"
              >
                Explore Menu
              </Link>
              <Link
                href="/book"
                className="w-full min-[380px]:w-auto text-center px-6 sm:px-7 py-3 rounded-full bg-[#120e0b]/70 hover:bg-[#f4ece0]/15 backdrop-blur-md border border-[#c9a66b]/55 text-[#f5ede0] text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase transition-all duration-300"
              >
                Book A Table
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

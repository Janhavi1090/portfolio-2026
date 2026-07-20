"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Script from "next/script";
import HorizontalWaterfall from "@/components/HorizontalWaterfall/HorizontalWaterfall";


gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const spacerRef = useRef<HTMLDivElement>(null);
  const page1Ref = useRef<HTMLDivElement>(null);
  const page2Ref = useRef<HTMLDivElement>(null);
  const page3Ref = useRef<HTMLDivElement>(null);
  const page4Ref = useRef<HTMLDivElement>(null);
  const page5Ref = useRef<HTMLDivElement>(null);
  const page6Ref = useRef<HTMLDivElement>(null);

  const intro1Ref = useRef<HTMLParagraphElement>(null);
  const intro2Ref = useRef<HTMLParagraphElement>(null);
  const thisIsRef = useRef<HTMLParagraphElement>(null);
  const janhaviRef = useRef<HTMLHeadingElement>(null);
  const khanvilkarRef = useRef<HTMLHeadingElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const REELS = [
    { url: "https://www.instagram.com/p/Da2Ml2GJyhu/", video: "/reels/reel-2.mp4" },
    { url: "https://www.instagram.com/p/DZThmZIoZII/", video: "/reels/reel-1.mp4" },
  ];
  const [activeReel, setActiveReel] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function toggleAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  }
  

  // ── Envelope hover interaction ────────────────────────────
  function handleEnvelopeHover() {
    gsap.to("#resume-letter", { y: -22, duration: 0.4, ease: "power2.out" });
    gsap.to("#envelope-base-front", { opacity: 0.45, duration: 0.4, ease: "power2.out" });
  }

  function handleEnvelopeUnhover() {
    gsap.to("#resume-letter", { y: 0, duration: 0.4, ease: "power2.out" });
    gsap.to("#envelope-base-front", { opacity: 1, duration: 0.4, ease: "power2.out" });
  }

  useEffect(() => {

    function pathLength(id: string): number {
      const el = document.getElementById(id) as SVGPathElement | null;
      return el ? el.getTotalLength() : 300;
    }
    

    const dashedLen = pathLength("line-dashed");
    const scribbleLen = pathLength("line-scribble");
    const solidLen = pathLength("line-solid");


    gsap.set("#line-dashed", { strokeDasharray: dashedLen, strokeDashoffset: dashedLen });
    gsap.set("#line-scribble", { strokeDasharray: scribbleLen, strokeDashoffset: scribbleLen });
    gsap.set("#line-solid", { strokeDasharray: solidLen, strokeDashoffset: solidLen });
    gsap.set("#arrowhead", { opacity: 0, scale: 0, transformOrigin: "center" });
    gsap.set("#travel-svg", { opacity: 0 });
    gsap.set(["#circle-sports","#circle-visual","#circle-design","#circle-code","#circle-art"], {
      strokeDasharray: 1,
      strokeDashoffset: 1,
    });
    gsap.set("#pen", {
      opacity: 0,
    });
    gsap.set("#p5-puzzle-wrap", { opacity: 0, y: 24, scale: 0.94 });
    gsap.set(".cl-word", { opacity: 0, y: 6 });
    gsap.set("#p4-cards-wrap", { opacity: 0, y: 24 });

    // ── Envelope initial state ──────────────────────────────
    gsap.set("#envelope-zone", { opacity: 0, y: 140 });
    gsap.set("#envelope-base-front", { opacity: 1 });

    gsap.set("#hand-phone", { opacity: 0, x: -90, rotate: -8 });
    gsap.set(["#num-1", "#num-2"], { opacity: 0, x: -14 });
    gsap.set(["#social-1", "#social-2", "#social-3"], { opacity: 0, scale: 0.5 });

    // Para 2 typewriter setup
    const para2El = document.getElementById("para2");
    const originalText = para2El?.innerText ?? "";
    if (para2El) {
      para2El.innerHTML = "";
      originalText.split("").forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = "0";
        para2El.appendChild(span);
      });
      para2El.style.opacity = "1";
    }

    // Para 1 typewriter setup
    const para1El = document.getElementById("para1");
    const para1Text = para1El?.innerText ?? "";
    if (para1El) {
      para1El.innerHTML = "";
      para1Text.split("").forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = "0";
        para1El.appendChild(span);
      });
      para1El.style.opacity = "1";
    }

    // Page 3 typewriter setup
    const p3Ids = [
      "p3-intro",
      "p3-date-1", "p3-title-1", "p3-sub-1",
      "p3-date-2", "p3-title-2", "p3-sub-2",
      "p3-date-3", "p3-title-3", "p3-sub-3",
      "p3-date-4", "p3-title-4", "p3-sub-4",
      "p3-date-5", "p3-title-5", "p3-sub-5",
    ];

    const p3Els: Record<string, HTMLElement> = {};
    p3Ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const text = el.innerText ?? "";
      el.innerHTML = "";
      text.split("").forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.opacity = "0";
        el.appendChild(span);
      });
      el.style.opacity = "1";
      p3Els[id] = el;
    });

    // Page 4 heading typewriter setup
const p4Targets: Record<string, number> = {
  "p4-heading-1": 0.5,
  "p4-heading-2": 0.7,
};

const p4Ids = ["p4-heading-1", "p4-heading-2"];
const p4Els: Record<string, HTMLElement> = {};
p4Ids.forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const text = el.innerText ?? "";
  el.innerHTML = "";
  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char;
    span.style.opacity = "0";
    el.appendChild(span);
  });
  el.style.opacity = "1";           // container itself stays fully "on"
  p4Els[id] = el;
});



    const ctx = gsap.context(() => {

      // ── PAGE 1 load ──────────────────────────────────────────
      gsap.fromTo(intro1Ref.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 0.5 }
      );

      gsap.set([
        intro2Ref.current,
        thisIsRef.current,
        janhaviRef.current,
        khanvilkarRef.current,
        photoRef.current,
      ], { opacity: 0 });

      // ── PAGE 1 scroll reveals ────────────────────────────────
      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "5% top", end: "12% top", scrub: 1,
        animation: gsap.fromTo(intro2Ref.current,
          { opacity: 0, y: 6 }, { opacity: 1, y: 0 }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "15% top", end: "25% top", scrub: 1,
        animation: gsap.fromTo(thisIsRef.current,
          { opacity: 0, y: 6 }, { opacity: 1, y: 0 }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "28% top", end: "40% top", scrub: 1,
        animation: gsap.timeline()
          .fromTo(janhaviRef.current, { opacity: 0 }, { opacity: 1 })
          .fromTo(khanvilkarRef.current, { opacity: 0 }, { opacity: 1 }, "<0.2")
          .fromTo(photoRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "<0.3"),
      });

      // ── PAGE 1 flip ──────────────────────────────────────────
      gsap.set(page1Ref.current, { transformOrigin: "top center", rotateX: 0 });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "50% top", end: "65% top", scrub: 1.5,
        animation: gsap.to(page1Ref.current, { rotateX: 180, ease: "none" }),
      });

      // ── PAGE 2 sequence ──────────────────────────────────────
      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "65% top", end: "67% top", scrub: 1,
        animation: gsap.fromTo("#mumbai-pin-image",
          { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, ease: "back.out(2)" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "67% top", end: "69% top", scrub: 1,
        animation: gsap.fromTo("#mumbai-pin-text",
          { opacity: 0, y: 5 }, { opacity: 1, y: 0, ease: "power2.out" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "69% top", end: "69.5% top", scrub: 1,
        animation: gsap.to("#travel-svg", { opacity: 1, ease: "none" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "69% top", end: "74% top", scrub: 1,
        animation: gsap.to("#line-dashed", { strokeDashoffset: 0, ease: "none" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "74% top", end: "76% top", scrub: 1,
        animation: gsap.fromTo("#photo1",
          { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, ease: "back.out(2)" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "76% top", end: "83% top", scrub: 1,
        animation: gsap.to("#line-scribble", { strokeDashoffset: 0, ease: "none" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "83% top", end: "85% top", scrub: 1,
        animation: gsap.fromTo("#photo2",
          { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, ease: "back.out(2)" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "85% top", end: "90% top", scrub: 1,
        animation: gsap.to("#line-solid", { strokeDashoffset: 0, ease: "none" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "90% top", end: "91% top", scrub: 1,
        animation: gsap.fromTo("#arrowhead",
          { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, ease: "back.out(2)" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "91% top", end: "93% top", scrub: 1,
        animation: gsap.fromTo("#sydney-pin-image",
          { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, ease: "back.out(2)" }),
      });

      ScrollTrigger.create({
        trigger: spacerRef.current,
        start: "93% top", end: "95% top", scrub: 1,
        animation: gsap.fromTo("#sydney-pin-text",
          { opacity: 0, y: 5 }, { opacity: 1, y: 0, ease: "power2.out" }),
      });

      // Para 1 typewriter
      const para1Chars = para1El?.querySelectorAll("span");
      if (para1Chars && para1Chars.length > 0) {
        ScrollTrigger.create({
          trigger: spacerRef.current,
          start: "65% top", end: "70% top", scrub: 1,
          animation: gsap.to(para1Chars, {
            opacity: 1,
            stagger: { each: 0.01, ease: "none" },
            ease: "none",
          }),
        });
      }

      // Para 2 typewriter
      const chars = para2El?.querySelectorAll("span");
      if (chars && chars.length > 0) {
        ScrollTrigger.create({
          trigger: "#spacer2",
          start: "0% top", end: "100% top", scrub: 1,
          animation: gsap.to(chars, {
            opacity: 1,
            stagger: { each: 0.03, ease: "none" },
            ease: "none",
          }),
        });
      }

      // ── PAGE 2 flip (spacer3) ────────────────────────────────
      gsap.set(page2Ref.current, { transformOrigin: "top center", rotateX: 0 });

      ScrollTrigger.create({
        trigger: "#spacer3",
        start: "0% top", end: "100% top", scrub: 1.5,
        animation: gsap.to(page2Ref.current, { rotateX: 180, ease: "none" }),
      });

      // ── PAGE 3 typewriter (spacer4) ──────────────────────────
      function p3Typewriter(id: string, start: string, end: string) {
        const el = p3Els[id];
        const spans = el?.querySelectorAll("span");
        if (!spans || spans.length === 0) return;
        ScrollTrigger.create({
          trigger: "#spacer4",
          start, end, scrub: 1,
          animation: gsap.to(spans, {
            opacity: 1,
            stagger: { each: 0.015, ease: "none" },
            ease: "none",
          }),
        });
      }

      p3Typewriter("p3-intro",   "0% top",  "8% top");
      p3Typewriter("p3-date-1",  "10% top", "14% top");
      p3Typewriter("p3-title-1", "14% top", "18% top");
      p3Typewriter("p3-sub-1",   "18% top", "21% top");
      p3Typewriter("p3-date-2",  "23% top", "27% top");
      p3Typewriter("p3-title-2", "27% top", "30% top");
      p3Typewriter("p3-sub-2",   "30% top", "33% top");
      p3Typewriter("p3-date-3",  "35% top", "39% top");
      p3Typewriter("p3-title-3", "39% top", "43% top");
      p3Typewriter("p3-sub-3",   "43% top", "46% top");
      p3Typewriter("p3-date-4",  "48% top", "52% top");
      p3Typewriter("p3-title-4", "52% top", "55% top");
      p3Typewriter("p3-sub-4",   "55% top", "58% top");
      p3Typewriter("p3-date-5",  "60% top", "64% top");
      p3Typewriter("p3-title-5", "64% top", "68% top");
      p3Typewriter("p3-sub-5",   "68% top", "72% top");

      // ── PAGE 3 flip (spacer5) ────────────────────────────────
      gsap.set(page3Ref.current, { transformOrigin: "top center", rotateX: 0 });

      ScrollTrigger.create({
        trigger: "#spacer5",
        start: "0% top", end: "100% top", scrub: 1.5,
        animation: gsap.to(page3Ref.current, { rotateX: 180, ease: "none" }),
      });

      // ── PAGE 4 flip (spacer6) ────────────────────────────────
      gsap.set(page4Ref.current, { transformOrigin: "top center", rotateX: 0 });

      ScrollTrigger.create({
        trigger: "#spacer6",
        start: "0% top", end: "100% top", scrub: 1.5,
        animation: gsap.to(page4Ref.current, { rotateX: 180, ease: "none" }),
      });



      // ── PAGE 5 flip (spacer7) ────────────────────────────────
      gsap.set(page5Ref.current, { transformOrigin: "top center", rotateX: 0 });

      ScrollTrigger.create({
        trigger: "#spacer7",
        start: "0% top", end: "100% top", scrub: 1.5,
        animation: gsap.to(page5Ref.current, { rotateX: 180, ease: "none" }),
      });


      // ── PAGE 5 sequence (spacer5b) ───────────────────────────

      // Initial states
      gsap.set("#p5-door-left", { rotateY: 0, transformOrigin: "left center" });
      gsap.set("#p5-door-right", { rotateY: 0, transformOrigin: "-10% right" });
      gsap.set("#p5-text", { opacity: 0 });

      gsap.set(["#p5-logo-1","#p5-logo-2","#p5-logo-3","#p5-logo-4","#p5-logo-5","#p5-logo-6","#p5-logo-7","#p5-logo-8"], {
        rotateY: 90, opacity: 0, transformOrigin: "center center",
      });

      gsap.set("#p5-polaroid-back", { opacity: 0, y: -40, rotate: -8 });
      gsap.set("#p5-polaroid-front", { opacity: 0, y: -40, rotate: 6 });

      gsap.set("#p5-phone", { opacity: 0, y: 60, scale: 0.9 });

      // Doors flip open (0–18% of spacer5b)
      ScrollTrigger.create({
        trigger: "#spacer5b",
        start: "0% top",
        end: "18% top",
        scrub: 1.5,
        animation: gsap.timeline()
          .to("#p5-door-left", { rotateY: -180, ease: "power2.inOut" }, 0)
          .to("#p5-door-right", { rotateY: 180, ease: "power2.inOut" }, 0)
          .to("#p5-text", { opacity: 1, ease: "power2.out" }, 0.1),
      });

      // Step 2: Logos flip in (15–35%)
      const logoIds = ["p5-logo-1","p5-logo-2","p5-logo-3","p5-logo-4","p5-logo-5","p5-logo-6","p5-logo-7","p5-logo-8"];
      ScrollTrigger.create({
        trigger: "#spacer5b",
        start: "15% top", end: "35% top", scrub: 1.2,
        animation: gsap.to(logoIds.map(id => `#${id}`), {
          rotateY: 0, opacity: 1, ease: "back.out(1.4)", stagger: 0.08,
        }),
      });

      // Step 3: Polaroids drop in (35–50%)
      ScrollTrigger.create({
        trigger: "#spacer5b",
        start: "35% top", end: "50% top", scrub: 1.2,
        animation: gsap.timeline()
          .to("#p5-polaroid-back", { opacity: 1, y: 0, ease: "back.out(1.6)" }, 0)
          .to("#p5-polaroid-front", { opacity: 1, y: 0, ease: "back.out(1.6)" }, 0.1),
      });

      // Step 3b: Puzzle appears (50–58%)
      ScrollTrigger.create({
        trigger: "#spacer5b",
        start: "50% top", end: "58% top", scrub: 1.2,
        animation: gsap.to("#p5-puzzle-wrap", { opacity: 1, y: 0, scale: 1, ease: "back.out(1.5)" }),
      });

      // Step 4: Phone appears (58–68%)
      ScrollTrigger.create({
        trigger: "#spacer5b",
        start: "58% top", end: "68% top", scrub: 1.2,
        animation: gsap.to("#p5-phone", { opacity: 1, y: 0, scale: 1, ease: "power2.out" }),
      });

      ScrollTrigger.create({
        trigger: "#spacer5b",
        start: "68% top",
        end: "75% top",
        scrub: 1,
        animation: gsap.to("#circle-sports", {
          strokeDashoffset: 0,
          ease: "none",
        }),
      });

      ScrollTrigger.create({ trigger: "#spacer5b", start: "75% top", end: "82% top", scrub: 1, animation: gsap.to("#circle-visual", { strokeDashoffset: 0, ease: "none" }), });
      ScrollTrigger.create({ trigger: "#spacer5b", start: "82% top", end: "89% top", scrub: 1, animation: gsap.to("#circle-design", { strokeDashoffset: 0, ease: "none" }), });
      ScrollTrigger.create({ trigger: "#spacer5b", start: "89% top", end: "95% top", scrub: 1, animation: gsap.to("#circle-code", { strokeDashoffset: 0, ease: "none" }), });
      ScrollTrigger.create({ trigger: "#spacer5b", start: "95% top", end: "100% top", scrub: 1, animation: gsap.to("#circle-art", { strokeDashoffset: 0, ease: "none" }), });


      // ── PAGE 6 — no flip, final page ────────────────────────
      gsap.set(page6Ref.current, { transformOrigin: "top center", rotateX: 0 });

      // ── PAGE 6 content reveal (spacer6b) ─────────────────────
      ScrollTrigger.create({
        trigger: "#spacer6b",
        start: "0% top", end: "15% top", scrub: 1,
        animation: gsap.to(".cl-word", {
          opacity: 1,
          y: 0,
          ease: "none",
          stagger: 0.15,
        }),
      });

      ScrollTrigger.create({
        trigger: "#spacer6b",
        start: "15% top", end: "35% top", scrub: 1.2,
        animation: gsap.to("#envelope-zone", { opacity: 1, y: 0, ease: "power2.out" }),
      });

      ScrollTrigger.create({
        trigger: "#spacer6b",
        start: "35% top", end: "48% top", scrub: 1.2,
        animation: gsap.to("#hand-phone", { opacity: 1, x: 0, ease: "back.out(1.4)" }),
      });

      ScrollTrigger.create({
        trigger: "#spacer6b",
        start: "48% top", end: "58% top", scrub: 1,
        animation: gsap.to(["#num-1"], { opacity: 1, x: 0, ease: "power2.out", stagger: 0.15 }),
      });

      ScrollTrigger.create({
        trigger: "#spacer6b",
        start: "58% top", end: "66% top", scrub: 1,
        animation: gsap.to(["#num-2"], { opacity: 1, x: 0, ease: "power2.out", stagger: 0.15 }),
      });

      ScrollTrigger.create({
        trigger: "#spacer6b",
        start: "66% top", end: "80% top", scrub: 1,
        animation: gsap.to(["#social-1", "#social-2", "#social-3"], {
          opacity: 1, scale: 1, ease: "back.out(2)", stagger: 0.2,
        }),
      });

      // ── PAGE 4 flip cards ────────────────────────────────────

      const cards = ["p4-card-1", "p4-card-2", "p4-card-3"];

      // All cards start unflipped
      cards.forEach((id) => {
        gsap.set(`#${id}`, {
          rotateY: 0,
          transformOrigin: "left center",
        });
      });

      // Each card flips one by one, 15% of spacer4b each
      const flipSlices = [
        { id: "p4-card-1", start: "10% top", end: "25% top", offset: -20, flippedZ: 1},
        { id: "p4-card-2", start: "25% top", end: "40% top", offset: -22, flippedZ: 2},
      ];

      function p4Typewriter(id: string, start: string, end: string) {
      const el = p4Els[id];
      const spans = el?.querySelectorAll("span");
      if (!spans || spans.length === 0) return;
      ScrollTrigger.create({
        trigger: "#spacer4b",
        start, end, scrub: 1,
        animation: gsap.to(spans, {
          opacity: p4Targets[id],        // ← 0.5 or 0.7, not 1
          stagger: { each: 0.015, ease: "none" },
          ease: "none",
        }),
      });
    }

      p4Typewriter("p4-heading-1", "0% top", "4% top");
      p4Typewriter("p4-heading-2", "4% top", "9% top");

      ScrollTrigger.create({
        trigger: "#spacer4b",
        start: "9% top", end: "10% top", scrub: 1.2,
        animation: gsap.to("#p4-cards-wrap", { opacity: 1, y: 0, ease: "power2.out" }),
      });


      // Wrappers stay at their JSX-defined positions — no need to set/animate left
      flipSlices.forEach(({ id, start, end, offset, flippedZ }) => {
        ScrollTrigger.create({
          trigger: "#spacer4b",
          start,
          end,
          scrub: 1.2,
          animation: gsap.timeline()
            .to(`#${id}`, {
              rotateY: -180,
              x: -offset,   // cancels the wrapper's own offset so it lands flush
              ease: "power2.inOut",
            }, 0)

            .set(`#${id}-wrapper`, { zIndex: flippedZ }, 0.5),
        });
      });

      // ── Single tab — set up ONCE, outside the loop ───────────
      gsap.set("#p4-single-tab", { x: 0 });
      ScrollTrigger.create({
        trigger: "#spacer4b",
        start: "10% top",
        end: "65% top",
        scrub: 2.5,
        animation: gsap.to("#p4-single-tab", {
          x: 160,
          ease: "none",
        }),
      });

     


    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
  const vid = videoRef.current;
  if (vid) {
    vid.muted = true;
    vid.play().catch(() => {
      // autoplay was blocked — fine, user can tap to play
    });
  }
}, [activeReel]);

  return (
    <div style={{ backgroundColor: "#F5F0E6" }}>

      <audio ref={audioRef} src="/audio/background-track.mp3" loop />

<button
  onClick={toggleAudio}
  style={{
    position: "fixed",
    bottom: "24px",
    left: "24px",
    zIndex: 100,
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "rgba(0,0,0,0.6)",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
    backdropFilter: "blur(6px)",
  }}
  aria-label={isPlaying ? "Mute background music" : "Play background music"}
>
  {isPlaying ? "🔊" : "🔇"}
</button>

      {/* spacerRef — page 1 animations */}
      <div ref={spacerRef} style={{ height: "800vh", backgroundColor: "#F5F0E6" }} />

      {/* spacer2 — page 2 para2 typewriter */}
      <div id="spacer2" style={{ height: "200vh", backgroundColor: "#F5F0E6" }} />

      {/* spacer3 — page 2 flip */}
      <div id="spacer3" style={{ height: "300vh", backgroundColor: "#F5F0E6" }} />

      {/* spacer4 — page 3 typewriter */}
      <div id="spacer4" style={{ height: "600vh", backgroundColor: "#F2EBDB" }} />

      {/* spacer5 — page 3 flip */}
      <div id="spacer5" style={{ height: "300vh", backgroundColor: "#F2EBDB" }} />

      {/* spacer4b — page 4 content scroll */}
      <div id="spacer4b" style={{ height: "400vh", backgroundColor: "#F5F0E6" }} />

      {/* spacer6 — page 4 flip */}
      <div id="spacer6" style={{ height: "300vh", backgroundColor: "#F5F0E6" }} />

      {/* spacer5b — page 5 content scroll */}
      <div id="spacer5b" style={{ height: "400vh", backgroundColor: "#F5F0E6" }} />

      {/* spacer7 — page 5 flip */}
      <div id="spacer7" style={{ height: "300vh", backgroundColor: "#F5F0E6" }} />

      {/* spacer6b — page 6 content scroll */}
      <div id="spacer6b" style={{ height: "400vh", backgroundColor: "#F5F0E6" }} />

      {/*
        ── FIXED PAGES ───────────────────────────────────────────
        z-index stack:
          page 1 → z:50
          page 2 → z:40
          page 3 → z:30
          page 4 → z:20
          page 5 → z:10
          page 6 → z:0
      */}

      {/* PAGE 6 — final page, no flip */}
      <div
        ref={page6Ref}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundColor: "#CDC0A0",
          transformOrigin: "top center",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          perspective: "1200px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        {/* ── PAGE 6 DESIGN ── */}

        {/* Headline */}
        <div
          id="closing-headline"
          style={{ position: "absolute", top: "110px", left: "70px", maxWidth: "620px" }}
        >
          <p
            className="font-hedvig-letters-serif"
            style={{ color: "#82656E", opacity: 0.5, fontSize: "52px", lineHeight: "64px", margin: 0 }}
          >
            <span className="cl-word">thanks</span>{" "}
            <span className="cl-word">for</span>
          </p>
          <p
            className="font-hedvig-letters-serif"
            style={{ color: "#82656E", opacity: 0.7, fontSize: "67px", lineHeight: "64px" }}>
            <span className="cl-word">scrolling</span>{" "}
            <span className="cl-word">all</span>{" "}
            <span className="cl-word">the</span>{" "}
            <span className="cl-word">way</span>
          </p>
          <p
            className="font-hedvig-letters-serif"
            style={{ color: "#82656E", opacity: 0.5, fontSize: "52px", lineHeight: "64px", margin: 0 }}
          >
            <span className="cl-word">down</span>{" "}
            <span className="cl-word">here</span>.
          </p>
        </div>

        {/* Hand holding phone */}
        <div
          id="hand-phone"
          style={{ position: "absolute", bottom: "150px", left: "5%", transform: "translateX(-50%)", width: "190px", zIndex: 4 }}
        >
          <img src="/hand-phone.png" alt="" style={{ width: "100%", display: "block" }} />
        </div>

        {/* Phone numbers */}
<a
  id="num-1"
  href="tel:+919619329792"
  style={{
    position: "absolute",
    left: "120px",
    bottom: "340px",
    fontFamily: "Hedvig Letters, serif",
    fontStyle: "italic",
    fontSize: "16px",
    letterSpacing: "0.5px",
    color: "#ffffff",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    transition: "opacity 0.2s ease",
  }}
  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
>
  
  +91 96193 29792
</a>

<a
  id="num-2"
  href="tel:+61046650431"
  style={{
    position: "absolute",
    left: "140px",
    bottom: "242px",
    fontFamily: "Hedvig Letters, serif",
    fontStyle: "italic",
    fontSize: "16px",
    letterSpacing: "0.5px",
    color: "#ffffff",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    transition: "opacity 0.2s ease",
  }}
  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
>
  +61 04665 04231
</a>

        {/* Socials */}
        <div style={{ position: "absolute", left: "260px", bottom: "70px", display: "flex", gap: "120px", zIndex: 4 }}>
          <a id="social-1" href="https://instagram.com/janhavi_brews" target="_blank" rel="noopener" style={{ display: "block" }}>
            <img src="/instagram-icon.png" alt="Instagram" style={{ width: "24px", height: "24px" }} />
          </a>
          <a id="social-2" href="https://x.com/YOUR_HANDLE" target="_blank" rel="noopener" style={{ display: "block" }}>
            <img src="/x-icon.png" alt="X" style={{ width: "24px", height: "24px" }} />
          </a>
          <a id="social-3" href="mailto:janhavikhanvilkar421@gmail.com" style={{ display: "block" }}>
            <img src="/mail-icon.png" alt="Email" style={{ width: "32px", height: "24px" }} />
          </a>
        </div>

        {/* Envelope + resume — stays open, hover-to-peek, click-to-download */}
        <div
          id="envelope-zone"
          style={{ position: "absolute", right: "0", bottom: 0, width: "640px", height: "620px" }}
        >
          <img
            id="envelope-base-back"
            src="/envelope-base-back.png"
            alt=""
            style={{ position: "absolute", right: 0, bottom: "0", width: "560px", zIndex: 1 }}
          />

          <a
            href="/resume.pdf"
            target="https://drive.google.com/file/d/1Kreha3pVDPmS9Uxgx8jyExUmwjrDEdfY/view?usp=share_link"
            rel="noopener"
            onMouseEnter={handleEnvelopeHover}
            onMouseLeave={handleEnvelopeUnhover}
            style={{ position: "absolute", right: "40px", bottom: "40px", width: "420px", zIndex: 2}}
          >
            <img
              id="resume-letter"
              src="/resume.png"
              alt="Open Janhavi Khanvilkar's resume PDF"
              style={{ display: "absolute", rotate: "-20deg", width: "90%"}}
            />
          </a>

          <img
            id="envelope-base-front"
            src="/envelope-base-front.png"
            alt=""
            style={{ position: "absolute", right: "-62px", bottom: "-164px", width: "542px", zIndex: 3, pointerEvents: "none" }}
          />
        </div>

        <img
          src="/spiral-bind.png"
          alt="Spiral binding"
          style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", pointerEvents: "none", zIndex: 5 }}
        />
      </div>

      {/* PAGE 5 — flips to reveal page 6 */}
      <div
        ref={page5Ref}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 10,
          backgroundColor: "#F2EBDB", 
          transformOrigin: "top center",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          perspective: "1200px",
          perspectiveOrigin: "50% 0%",
          overflow: "hidden",
        }}
      >
        {/* ── YOUR PAGE 5 DESIGN HERE ── */}

        {/* Page 5 content */}
        {/* Paper doors — two halves that split open */}
        {/* Paper doors unit — broken bg + two flipping doors */}
        {/* Tri-layer fold unit */}
<div
  style={{
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "450px",
    height: "320px",
    zIndex: 2,
    perspective: "1000px",
  }}
>
  {/* Layer 0 — broken bg, always there, full width, sits at the very back */}
  <img
    src="/paper-broken-bg.png"
    alt=""
    style={{
      position: "absolute",
      inset: 0,
      top: "5%",
      left:"30%",
      zIndex: 0,
    }}
  />

  {/* Text — sits on the bg, revealed once doors swing away */}
  <div
    id="p5-text"
    style={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      textAlign: "center",
      zIndex: 3,
    }}
  >
    <p className="font-caramel text-[#ED80A1]" style={{ fontSize: "80px", lineHeight: 0.8 }}>
      few things
    </p>
    <p className="font-caramel text-[#ED80A1]" style={{ fontSize: "80px", lineHeight: 0.8 }}>
      she can do
    </p>
  </div>

  {/* LEFT DOOR — closed: back (white) faces out, folded toward center */}
  <div
    id="p5-door-left"
    style={{
      position: "absolute",
      left: "30%",
      top: "5%",
      width: "50%",
      height: "100%",
      zIndex: 1,
      transformStyle: "preserve-3d",
      transformOrigin: "left center", // hinges on the outer edge
    }}
  >
    {/* This is what's visible when rotateY = 0 (closed, folded toward center) */}
    <img
      src="/door-left-front.png"
      alt=""
      style={{
        position: "absolute",
        inset: 0,
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: "rotateY(180deg)", // pre-rotated so it shows when parent is at 0
      }}
    />
    {/* This is what's visible when rotateY = -180 (open, lying flat) */}
    <img
      src="/door-left-back.png"
      alt=""
      style={{
        position: "absolute",
        inset: 0,
        width: "85%",
        height: "85%",
        top: "8%",
        objectFit: "cover",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transformOrigin: "right center",
      }}
    />
  </div>

  {/* RIGHT DOOR — same logic, mirrored */}
  <div
  id="p5-door-right"
  style={{
    position: "absolute",
    left: "30%",     // ← match left door's container
    top: "5%",       // ← match left door's container
    width: "50%",
    height: "100%",
    zIndex: 1,
    transformStyle: "preserve-3d",
  }}
>
  <img
    src="/door-right-front.png"
    alt=""
    style={{
      position: "absolute",
      inset: 0,
      objectFit: "fill",
      left: "54.5%",  // ← cancel out inset:0's right:0
      transform: "rotateY(180deg)",
      backfaceVisibility: "hidden",
      WebkitBackfaceVisibility: "hidden",
      // no transformOrigin override — let it default, like the left front does
    }}
  />

<img
  src="/door-right-back.png"
  alt=""
  style={{
    position: "absolute",
    inset: 0,
    width: "55%",
    height: "90%",
    top: "5%",
    right: "11%",        // ← mirrors left door's implicit left:0 anchor
    left: "auto",        // ← cancel out inset:0's left:0
    objectFit: "cover",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    transformOrigin: "left center", 
  }}
/>
  </div>
</div>

        {/* Skills icon grid — top right of page 5 */}
        <div
          style={{
            position: "absolute",
            top: "100px",
            right: "80px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {/* Row 1 — design tools */}
          <div style={{ display: "flex", gap: "16px", alignItems: "center", marginLeft: "-38px" }}>
            <img id="p5-logo-1" src="/canva-logo.png"      alt="Canva"      style={{ width: "72px", height: "72px", objectFit: "contain" }} />
            <img id="p5-logo-2" src="/PS-logo.png"  alt="Photoshop"  style={{ width: "72px", height: "72px", objectFit: "contain" }} />
            <img id="p5-logo-3" src="/figma-logo.png"      alt="Figma"      style={{ width: "72px", height: "72px", objectFit: "contain" }} />
            <img id="p5-logo-4" src="/framer-logo.png"     alt="Framer"     style={{ width: "72px", height: "72px", objectFit: "contain" }} />
          </div>

          {/* Row 2 — dev tools */}
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <img id="p5-logo-5" src="/python-logo.png"     alt="Python"     style={{ width: "72px", height: "72px", objectFit: "contain" }} />
            <img id="p5-logo-6" src="/github-logo.png"     alt="GitHub"     style={{ width: "72px", height: "72px", objectFit: "contain" }} />
            <img id="p5-logo-7" src="/react-logo.png"      alt="React"      style={{ width: "72px", height: "72px", objectFit: "contain" }} />
            <img id="p5-logo-8" src="/claude-logo.png"     alt="Claude"     style={{ width: "72px", height: "72px", objectFit: "contain" }} />
          </div>
        </div>

        <img 
          src="/right-corner-paper.png"
          alt="Paper Pink corner"
          style={{ position: "fixed", bottom: 0, right: 0, width: "50%" }}
        />

        <img 
          src="/left-circle.png"
          alt="Left Circle"
          style={{ position: "fixed", bottom: -20, left: 0, width:"25%" }}
        />

        <div
          style={{
            position: "absolute",
            top: "40px",
            left: "40px",
            width: "500px",
            height: "500px",
          }}
        >
          {/* BACK POLAROID */}
          <div
            id="p5-polaroid-back"
            style={{
              position: "absolute",
              top: "0",
              left: "180px"
            }}
          >
            {/* Polaroid frame */}
            <img
            
              src="/polaroid-frame-1.png"
              alt=""
              style={{
                marginTop:"124px",
                display: "block",
                width: "180px",
              }}
            />

            {/* Photo */}
            <img
             
              src="/photo-dance.png"
              alt=""
              style={{
                position: "absolute",
                top: "138px",
                left: "14px",
                width: "148px",
                objectFit: "cover",
              }}
            />

            {/* Pin */}
            <img
              src="/pin-1.png"
              alt=""
              style={{
                position: "absolute",
                top: "82px",
                left: "78px",
                transform: "translateX(-50%)",
                width: "72px",
                zIndex: 5,
              }}
            />
          </div>

          {/* FRONT POLAROID */}
          <div
            id="p5-polaroid-front"
            style={{
              position: "absolute",
              top: "112px",
              left: "24px",
              zIndex: 2,
            }}
          >
            {/* Polaroid frame */}
            <img
              src="/polaroid-frame-2.png"
              alt=""
              style={{
                width: "220px",
                display: "block",
                marginTop: "128px",
                
              }}
            />

            {/* Photo */}
            <img
              src="/photo-shooting.png"
              alt=""
              style={{
                position: "absolute",
                top: "142px",
                left: "20px",
                width: "180px",
                height: "175px",
                objectFit: "cover",
              }}
            />

            {/* Pin */}
            <img
              src="/pin-2.png"
              alt=""
              style={{
                position: "absolute",
                top: "84px",
                transform: "translateX(-50%)",
                width: "82px",
                marginLeft: "132px",
                zIndex: 5,
              }}
            />
          </div>
        </div>

        <div
  id="p5-phone"
  style={{ position: "absolute", bottom: "60px", right: "120px", width: "280px", height: "580px", zIndex: 4 }}
>
  {/* Phone frame image — now BEHIND the video */}
  <img
    src="/phone-mockup.png"
    alt=""
    style={{ width: "100%", position: "absolute", bottom: "-60px", left: "0", zIndex: 2, pointerEvents: "none" }}
  />

  {/* Video sits ON TOP, positioned to match the screen area of the mockup */}
  <div
    style={{
      position: "absolute",
      top: "45%",
      left: "16%",
      width: "68%",
      height: "70%",
      borderRadius: "24px",
      overflow: "hidden",
      rotate: "10deg",
      zIndex: 1,
    }}
  >
    <a
      href={REELS[activeReel].url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <video
        ref={videoRef}
        key={activeReel}
        src={REELS[activeReel].video}
        autoPlay
        muted
        loop
        playsInline
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </a>
  </div>


<div style={{ position: "absolute", top: "50%", left: "34%", width: "54%", display: "flex", gap: "2px", rotate: "10deg", zIndex: 6 }}>
  {REELS.map((_, i) => (
    <div
      key={i}
      style={{
        flex: 1,
        height: "3px",
        borderRadius: "2px",
        backgroundColor: i === activeReel ? "#fff" : "rgba(255,255,255,0.4)",
      }}
    />
  ))}
</div>


  {/* Switch zones — topmost, so taps register */}
  <div
    onClick={() => setActiveReel((i) => (i - 1 + REELS.length) % REELS.length)}
    style={{ position: "absolute", top: "8%", left: "6%", width: "18%", height: "84%", zIndex: 5, cursor: "pointer" }}
  />
  <div
    onClick={() => setActiveReel((i) => (i + 1) % REELS.length)}
    style={{ position: "absolute", top: "8%", right: "6%", width: "18%", height: "84%", zIndex: 5, cursor: "pointer" }}
  />
</div>


      <div
  id="p5-puzzle-wrap"
  style={{ position: "absolute", bottom: "30px", left: "230px", width: "220px", height: "220px", zIndex: 3 }}
>
  <svg width="220" height="220" viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(10,10)">
      <g fill="none" stroke="#EFB7B7" strokeWidth="5" strokeLinecap="round">
  <path id="circle-sports" pathLength="1" transform="rotate(-1.5 120 102)"
    d="M 8 102 A 112 19 0 0 1 120 83 A 112 19 0 0 1 232 102 A 112 19 0 0 1 120 121 A 112 19 0 0 1 8 102 A 112 19 0 0 1 19.34 93.67" />
  <path id="circle-visual" pathLength="1" transform="rotate(1.5 30 120)"
    d="M 30 8 A 19 112 0 0 1 49 120 A 19 112 0 0 1 30 232 A 19 112 0 0 1 11 120 A 19 112 0 0 1 30 8 A 19 112 0 0 1 38.33 19.34" />
  <path id="circle-design" pathLength="1" transform="rotate(-1.5 210 120)"
    d="M 210 8 A 19 112 0 0 1 229 120 A 19 112 0 0 1 210 232 A 19 112 0 0 1 191 120 A 19 112 0 0 1 210 8 A 19 112 0 0 1 218.33 19.34" />
  <path id="circle-code" pathLength="1" transform="rotate(1.5 102 120)"
    d="M 102 50 A 18 70 0 0 1 120 120 A 18 70 0 0 1 102 190 A 18 70 0 0 1 84 120 A 18 70 0 0 1 102 50 A 18 70 0 0 1 109.89 57.08" />
  <path id="circle-art" pathLength="1" transform="rotate(45 138 66)"
    d="M 138 47 A 66 19 0 0 1 204 66 A 66 19 0 0 1 138 85 A 66 19 0 0 1 72 66 A 66 19 0 0 1 138 47 A 66 19 0 0 1 166.93 48.92" />
</g>
<circle
  id="pen"
  cx="0"
  cy="0"
  r="4"
  fill="#EFB7B7"
  opacity="0"
/>
      <g fontFamily="'Fraunces', serif" fontWeight="700" fontSize="27" fill="#B20237" textAnchor="middle">
        <text x="30" y="39">V</text><text x="66" y="39">X</text><text x="102" y="39">A</text>
        <text x="138" y="39">Z</text><text x="174" y="39">K</text><text x="210" y="39">D</text>
        <text x="30" y="75">I</text><text x="66" y="75">Y</text><text x="102" y="75">C</text>
        <text x="138" y="75">R</text><text x="174" y="75">Q</text><text x="210" y="75">E</text>
        <text x="30" y="111">S</text><text x="66" y="111">P</text><text x="102" y="111">O</text>
        <text x="138" y="111">R</text><text x="174" y="111">T</text><text x="210" y="111">S</text>
        <text x="30" y="147">U</text><text x="66" y="147">D</text><text x="102" y="147">D</text>
        <text x="138" y="147">C</text><text x="174" y="147">S</text><text x="210" y="147">I</text>
        <text x="30" y="183">A</text><text x="66" y="183">P</text><text x="102" y="183">E</text>
        <text x="138" y="183">M</text><text x="174" y="183">K</text><text x="210" y="183">G</text>
        <text x="30" y="219">L</text><text x="66" y="219">U</text><text x="102" y="219">J</text>
        <text x="138" y="219">L</text><text x="174" y="219">F</text><text x="210" y="219">N</text>
      </g>
    </g>
  </svg>
</div>


        <img
          src="/spiral-bind.png"
          alt="Spiral binding"
          style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", pointerEvents: "none", zIndex: 5 }}
        />

        <Script
  src="https://www.instagram.com/embed.js"
  strategy="lazyOnload"
  onLoad={() => {
    if (window.instgrm) window.instgrm.Embeds.process();
  }}
/>
      </div>

      {/* PAGE 4 — flips to reveal page 5 */}
      <div
        ref={page4Ref}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 20,
          backgroundColor: "#CDC0A0",
          transformOrigin: "top center",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          perspective: "1200px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        {/* Background decorative bars */}
        <img
          src="/horizontal-bar.png"
          alt="horizontal pink bar"
          style={{ position: "fixed", top: 160, width: "100%", height: "60px", objectFit: "cover", zIndex: 0 }}
        />
        <img
          src="/vertical-bar.png"
          alt="vertical pink bar"
          style={{ position: "fixed", left: 120, top: 0, width: "60px", height: "100%", objectFit: "cover", zIndex: 0 }}
        />

        {/* Bow pin top left */}
        <img
          src="/bow-pin.png"
          alt="bow pin"
          style={{ position: "absolute", top: 100, left: 60, width: "220px", height: "220px", objectFit: "cover", zIndex: 1 }}
        />

        {/* Spiral binding */}
        <img
          src="/spiral-bind.png"
          alt="Spiral binding"
          style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", pointerEvents: "none", zIndex: 5 }}
        />

        {/* Heading — top right */}
        <div
          style={{
            position: "absolute",
            top: "100px",
            right: "64px",
            textAlign: "right",
            zIndex: 2,
          }}
        >
          <p
            id="p4-heading-1"
            className="font-hedvig-letters-serif"
            style={{ color: "#82656E", opacity: 0.5, fontSize: "57px", lineHeight: "64px" }}
          >
            it's not just editing,
          </p>
          <p
            id="p4-heading-2"
            className="font-hedvig-letters-serif"
            style={{ color: "#82656E", opacity: 0.7, fontSize: "75px", lineHeight: "80px" }}
          >
            it's vibing with the visuals.
          </p>
        </div>

        {/* Cards area — centred vertically, offset right of vertical bar */}
        {/* Cards area — stacked overlapping deck */}
      {/* Cards area — stacked overlapping deck */}
      <div
        id="p4-cards-wrap"
        style={{
          position: "absolute",
          top: "50%",
          left: "554px",
          transform: "translateY(-20%)",
          width: "340px",
          height: "300px",
          zIndex: 3,
          perspective: "1200px",
        }}
      >
        {([
          { id: "p4-card-1", name: "A Resume That Moves", year: "2025", image: "/p4-card-1.png",link: "https://www.figma.com/proto/YYKM6L9sGHFxpDwBh9yGJk/Untitled?node-id=115-294&t=wQ1XfEibjzLBB0tF-1" ,desc: "Reimagined my resume as an interactive scrollytelling site, designed and animated entirely in Figma." },
          { id: "p4-card-2", name: "The Mural Story", year: "2024", image: "/p4-card-2.png",link: "https://www.themuralstory.com/?_su_rec=vRCFXObu2tZpzCqDgn2TN865mn2lh4g3Y_M9zdeCMiHQK7WOmcvZhlKr28b99nwf3LBGJJD11wpQrukDJ19d0WSq99A9lMdkHcLwUTgzz3U7bC9t-KgpZhc8eF61XTKEuGDoiUZd10-wmRjVWdWspvKA8nyfyS6YA_O7OzBQUpSkM49Ggof1JX09XCUu7tlc7Tn1DRP6CYBYLaKI67bUTOY1bt_wm4V3TreCQSy7q84LEbFGZ8YXI-ivxPfUxRMOTkC3r_MtuWYRO9_aIib37A&_su_rec_id=5511ed22-873e-4ff7-9fcf-222017cbbe58-1784527137", desc: "Built a visual storytelling brand through bespoke wallpaper design, branding, and engaging social media content." },
          { id: "p4-card-3", name: "Not Real, Still Felt", year: "2025", image: "/p4-card-3.png",link: "https://www.instagram.com/willow__sage/" ,desc: "Directed the social presence of an AI-generated persona — crafting content, voice, and visual identity for a creator." },
        ] as const).map((card, index) => {
          const offset = index * 22;
          return (
            <div
              key={card.id}
              id={`${card.id}-wrapper`}
              style={{
                position: "absolute",
                top: `0px`,
                left: `${offset}px`,
                width: "340px",
                height: "300px",
                zIndex: 3 - index,
              }}
            >
        
        {/* Flipping card */}
        <div
          id={card.id}
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transformOrigin: "left center",
          }}
        >
          {/* FRONT — nested border layers */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "10px",
              backgroundColor: "#F1C0C6",
              padding: "8px",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              boxShadow: "4px 8px 24px rgba(0,0,0,0.12)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "10px",
                backgroundColor: "#A38A8D",
                padding: "1px",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "10px",
                  backgroundColor: "#F6EEDC",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  overflow: "hidden",
                  boxSizing: "border-box",
                }}
              >
                {/* Mockup image — with fallback color so it never breaks layout */}
                <div
                  style={{
                    width: "100%",
                    height: "140px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    backgroundColor: "#E5DCC8", // visible fallback if image fails
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={card.image}
                    alt={card.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                    onError={(e) => {
                      // Hide broken image icon, keep fallback bg visible
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Title */}
                <p className="font-glory text-black" style={{ fontSize: "16px", fontWeight: 600, margin: 0 }}>
                  {card.name}
                </p>

                {/* Description */}
                <p
                  className="font-glory"
                  style={{
                    fontSize: "11px",
                    color: "#444",
                    lineHeight: "1.4",
                    margin: 0,
                    flex: 1,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {card.desc}
                </p>
                {/* Know more button */}

                < a href={card.link}
                  style={{ display: "flex", alignSelf: "flex-end", textDecoration: "none" }}
                >
                  <button
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "108px",
                      height: "28px",
                      padding: "3px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255,255,255,.35)",
                      background: "linear-gradient(180deg, rgba(248,186,205,.55), rgba(248,186,205,.45))",
                      backdropFilter: "blur(14px)",
                      WebkitBackdropFilter: "blur(14px)",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        width: "74px",
                        height: "22px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "999px",
                        border: "1px solid rgba(255,255,255,.55)",
                        background: "linear-gradient(180deg, rgba(255,255,255,.28), rgba(255,255,255,.10))",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        color: "#2B2B2B",
                        fontSize: "10px",
                        fontWeight: 400,
                        whiteSpace: "nowrap",
                      }}
                    >
                      know more
                    </div>
                    <span
                      style={{
                        width: "22px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "18px",
                        color: "#222",
                        lineHeight: 1,
                      }}
                    >
                      →
                    </span>
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#98807D",
              borderRadius: "20px",
              border: "1.5px solid rgba(255,255,255,0.06)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "24px",
              gap: "8px",
            }}
          >
          </div>
        </div>
      </div>
    );
  })}
{/*
    SINGLE triangle indicator — positioned at the bottom-right
    of the entire stack (behind the last card, offset = 4*6 = 24px)
  */}
  <div
  id="p4-single-tab"
  style={{
    position: "absolute",
    top: `${4 * 6 + 0}px`,
    left: `160px`,
    width: "160px",
    height: "300px",
    zIndex: 0,
  }}
>
  {/* Rounded rectangle body */}
  <div
    style={{
      position: "absolute",
      left: 0,
      top: "-24px",
      width: "260px",
      height: "100%",
  
      background: "#98807D",
      filter: "drop-shadow(4px 4px 10px rgba(0,0,0,.12))",
    }}
  />
  {/* Triangle point */}
  <div
    style={{
      position: "absolute",
      left: "260px",
      top: "126px",
      transform: "translateY(-50%)",
      width: 0,
      height: 0,
      borderTop: "150px solid transparent",
      borderBottom: "150px solid transparent",
      borderLeft: "220px solid #98807D",
    }}
  />
</div>
</div>
</div>

      {/* PAGE 3 — flips to reveal page 4 */}
      <div
        ref={page3Ref}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 30,
          backgroundColor: "#F2EBDB",
          transformOrigin: "top center",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          perspective: "1200px",
          perspectiveOrigin: "50% 0%",
        }} >

        <img
          src="/spiral-bind.png"
          alt="Spiral binding"
          style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", pointerEvents: "none", zIndex: 5 }}
        />

        <div className="relative w-full px-16 py-12">
          <p
            id="p3-intro"
            className="font-glory text-black text-center text-2xl mb-24 max-w-168 left-1/2 -translate-x-1/2 relative top-18">
            2024 is when she graduated as an engineer in the field of AI,
            but she had no clue of what her future held.
          </p>

          <img src="/stamp.png" alt="pink stamp"
            style={{ position: "absolute", top: 10, right: 10 }}
          />

          <div className="absolute left-1/2 -translate-x-1/2 z-10">
            <div className="flex flex-col gap-8">


              <div className="flex gap-12 items-start">
                <span id="p3-date-1" className="font-glory text-burgundy text-xl text-right" style={{ minWidth: "220px" }}>aug, 2026</span>
                <div>
                  <p id="p3-title-1" className="font-glory text-burgundy text-xl">MScs (major – HCI)</p>
                  <p id="p3-sub-1" className="font-glory text-burgundy text-xl opacity-80">University of Sydney, Australia</p>
                </div>
              </div>

              <div className="flex gap-12 items-start">
                <span id="p3-date-2" className="font-glory text-burgundy text-xl text-right" style={{ minWidth: "220px" }}>aug, 2025 – feb, 2026</span>
                <div>
                  <p id="p3-title-2" className="font-glory text-burgundy text-xl">Generalist (AI / content)</p>
                  <p id="p3-sub-2" className="font-glory text-burgundy text-xl opacity-80">Bhindi AI, Upsurge Labs, India</p>
                </div>
              </div>

              <div className="flex gap-12 items-start">
                <span id="p3-date-3" className="font-glory text-burgundy text-xl text-right" style={{ minWidth: "230px" }}>march, 2025 – july, 2025</span>
                <div>
                  <p id="p3-title-3" className="font-glory text-burgundy text-xl">Tech intern</p>
                  <p id="p3-sub-3" className="font-glory text-burgundy text-xl opacity-80">imfs, KP Singh educational services pvt ltd, India</p>
                </div>
              </div>

              <div className="flex gap-12 items-start">
                <span id="p3-date-4" className="font-glory text-burgundy text-xl text-right" style={{ minWidth: "220px" }}>june, 2024 – feb, 2025</span>
                <div>
                  <p id="p3-title-4" className="font-glory text-burgundy text-xl">Design intern</p>
                  <p id="p3-sub-4" className="font-glory text-burgundy text-xl opacity-80">The Mural Story, India</p>
                </div>
              </div>

              <div className="flex gap-12 items-start">
                <span id="p3-date-5" className="font-glory text-burgundy text-xl text-right" style={{ minWidth: "220px" }}>may, 2024</span>
                <div>
                  <p id="p3-title-5" className="font-glory text-burgundy text-xl">BE artificial intelligence and data science</p>
                  <p id="p3-sub-5" className="font-glory text-burgundy text-xl opacity-80">VES Institute of Technology, Mumbai. India</p>
                </div>
              </div>

            </div>
          </div>

          <img src="/flower.png" alt="page corner flower"
            style={{ position: "absolute", bottom: -556, left: -70, opacity: 0.7, scale: 0.8, zIndex: 0 }}
          />
        </div>
      </div>

      {/* PAGE 2 — flips to reveal page 3 */}
      <div
        ref={page2Ref}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          backgroundImage: "url('/bg-1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          overflow: "hidden",
          transformOrigin: "top center",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          perspective: "1200px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        <img
          src="/spiral-bind.png"
          alt="Spiral binding"
          style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", pointerEvents: "none", zIndex: 5 }}
        />

        <div className="relative w-full h-full px-16 py-12">

          <p id="para1" className="absolute font-glory text-black text-2xl leading-relaxed max-w-xl top-28">
            Most people pick one thing. She never could. Before she knew what
            "AI" was, she already loved patterns. While everyone had hobbies,
            hers slowly became identities.
          </p>

          <div style={{ position: "absolute", top: "38%", left: 0, width: "100%", height: "200px" }}>

            <div id="mumbai-pin" style={{ position: "absolute", left: "124px", top: "164px", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", zIndex: 3 }}>
              <img id="mumbai-pin-image" src="/pin.png" alt="Mumbai Pin" style={{ width: "24px", height: "24px", opacity: 0, transform: "scale(0)" }} />
              <span id="mumbai-pin-text" className="font-hindi text-xl text-black" style={{ opacity: 0, transform: "translateY(5px)" }}>मुंबई</span>
            </div>

            <div id="photo1" style={{ position: "absolute", left: "464px", top: "20px", width: "120px", height: "140px", opacity: 0, transform: "rotate(-6deg)", zIndex: 2 }}>
              <img src="/janhavi-photo2.jpg" alt="Memory 1" style={{ width: "100%", height: "100%", objectFit: "cover", boxShadow: "2px 4px 12px rgba(0,0,0,0.15)", display: "block" }} />
            </div>

            <div id="photo2" style={{ position: "absolute", right: "350px", top: "-50px", width: "120px", height: "140px", opacity: 0, transform: "rotate(5deg)", zIndex: 2 }}>
              <img src="/janhavi-photo2.jpg" alt="Memory 2" style={{ width: "100%", height: "100%", objectFit: "cover", boxShadow: "2px 4px 12px rgba(0,0,0,0.15)", display: "block" }} />
            </div>

            <div id="sydney-pin" style={{ position: "absolute", right: "40px", top: "82px", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", zIndex: 3 }}>
              <img id="sydney-pin-image" src="/pin.png" alt="Sydney Pin" style={{ width: "24px", height: "24px", opacity: 0, transform: "scale(0)" }} />
              <span id="sydney-pin-text" className="font-glory text-xl text-black" style={{ opacity: 0, transform: "translateY(5px)" }}>sydney</span>
            </div>

            <svg id="travel-svg" width="100%" height="200" style={{ overflow: "visible", position: "absolute", top: "0px", zIndex: 1, opacity: 0 }}>
              <path id="line-dashed" d="M 0 190 L 110 190 Q 136 190 160 190 Q 300 190 400 140 Q 450 110 524 90" fill="none" stroke="#1a1a1a" strokeWidth="0.5" strokeLinecap="round" />
              <g transform="translate(575,-22) scale(0.7)">
                <path id="line-scribble" d="M 5 123.098 C 5.45541 120.56 11.755 107.343 17.0406 99.5545 C 20.8354 93.9626 26.0834 87.3489 31.1995 79.2107 C 37.8704 68.5992 48.5547 59.3257 60.6706 50.6089 C 68.7888 44.7683 77.4264 40.6662 83.5074 38.2239 C 97.8895 32.4476 122.103 37.3596 128.837 40.2345 C 135.251 42.9724 139.542 50.3302 143.17 57.7119 C 149.283 70.1518 148.31 87.3317 146.626 95.1117 C 146.017 97.9277 143.062 99.3583 139.147 100.463 C 131.578 102.599 125.004 100.351 122.67 98.981 C 120.448 97.6772 119.942 93.0796 120.106 87.8345 C 120.3 81.6496 127.23 76.1639 133.729 71.42 C 142.488 65.0271 162.174 66.2744 170.69 68.5016 C 176.243 69.9539 180.996 84.9193 185.592 93.1281 C 188.531 98.3778 198.87 100.375 213.525 103.19 C 224.691 105.335 232.745 102.673 234.968 100.205 C 241.997 92.3995 237.598 78.2309 236.292 72.5847 C 235.149 67.6425 228.194 62.2761 221.335 58.229 C 211.586 52.4763 197.747 57.1345 195.902 59.3307 C 193.26 62.4752 192.632 66.8382 191.627 70.9007 C 190.146 76.8838 189.263 96.1554 188.248 120.308 C 187.887 128.879 187.085 129.921 186.325 130.932 C 183.023 135.321 170.971 138.52 149.732 140.402 C 144.389 140.875 141.609 139.562 138.462 137.767 C 128.383 132.018 123.745 118.534 121.273 110.77 C 119.885 106.414 120.057 100.479 120.566 94.6341 C 120.949 90.2376 124.865 87.8815 128.016 86.2009 C 142.009 78.7373 173.703 85.7188 181.647 86.6706 C 191.023 87.7938 200.12 77.9839 227.808 78.0907 C 233.728 78.1135 236.039 79.2406 246.088 83.9893 C 273.985 97.1715 293.223 107.149 295.456 107.539 C 306.376 109.445 303.238 72.6343 301.746 64.1652 C 300.746 58.4864 289.581 58.1149 276.09 56.3077 C 266.815 55.0652 259.799 56.6182 256.506 57.9286 C 253.455 59.1428 251.023 61.5064 246.447 66.5142 C 237.142 76.6985 229.171 92.6173 224.14 107.588 C 220.439 118.603 220.485 124.975 219.869 127.302 C 217.688 135.537 199.445 136.314 170.763 138.25 C 150.228 139.637 143.585 132.151 138.172 127.557 C 133.045 123.203 132.32 115.181 132.528 110.215 C 132.612 108.202 133.57 107.318 135.074 106.448 C 146.521 99.824 164.051 104.354 177.883 110.733 C 187.73 115.274 193.89 118.286 200.257 118.38 C 202.96 118.42 205.006 115.444 206.913 112.63 C 208.789 109.861 209.32 106.299 209.831 103.135 C 210.258 100.482 209.072 97.7278 207.208 95.056 C 203.222 89.3447 194.115 86.7936 186.097 85.7942 C 176.972 84.6567 169.153 86.3836 164.812 88.8989 C 158.978 92.2792 156.262 98.1994 154.285 100.746 C 153.422 101.858 151.518 100.987 150.193 100.149 C 143.224 95.7453 137.693 78.6654 132.648 57.0185 C 129.784 44.7328 132.008 36.2792 133.825 33.5972 C 137.846 27.6623 162.846 29.2012 179.634 31.7294 C 190.932 33.4308 198.777 41.2399 204.2 44.6716 C 211.438 49.2528 221.481 52.7915 236.912 55.1758 C 246.781 56.7007 261.106 55.949 272.382 55.8252 C 291.534 55.6148 302.087 55.9822 306.38 57.4831 C 315.124 60.5406 321.641 71.7854 327.812 83.9967 C 331.537 91.368 332.542 97.6983 332.286 101.443 C 331.75 109.298 310.289 110.971 293.608 111.894 C 286.189 112.305 263.942 97.7299 249.537 87.156 C 246.547 84.9613 246.323 78.0572 246.552 70.2191 C 246.837 60.4666 259.531 50.3414 270.05 42.9426 C 280.896 35.3139 304.808 40.724 321.316 51.7694 C 347.11 69.0275 363.573 84.333 368.42 82.1965 C 371.233 80.9563 370.397 75.5041 370.123 70.6943 C 369.925 67.2136 367.564 65.0446 364.891 63.2032 C 358.915 59.0853 331.957 59.1422 316.221 59.4796 C 311.305 59.585 303.136 69.2209 292.172 83.4307 C 283.189 95.0736 270.343 112.213 256.583 126.378 C 249.156 134.023 241.91 138.984 230.874 143.141 C 224.12 145.686 218.572 143.536 216.09 142.385 C 214.657 141.721 213.157 140.306 211.926 139.078 C 210.694 137.849 209.849 136.699 213.878 137.387 C 227.031 139.633 245.442 144.489 262.515 146.329 C 275.761 147.756 283.21 146.598 286.171 145.705 C 291.209 144.186 294.31 137.576 296.378 129.672 C 297.822 124.151 295.865 118.514 294.336 114.735 C 293.174 111.864 286.913 106.529 273.596 95.9867 C 255.04 81.2976 241.105 72.4939 237.581 69.0408 C 232.163 63.7324 233.335 44.6156 235.84 30.8518 C 238.95 13.7588 250.967 6.8815 255.697 3.29677 C 262.136 -1.58374 276.691 2.12065 283.471 6.90705 C 292.223 13.0848 298.691 26.0624 304.837 36.1736 C 309.162 43.2891 317.148 49.8532 327.235 57.4974 C 344.047 70.238 361.932 73.7899 369.597 74.0691 C 378.728 74.4015 380.386 54.0091 382.3 44.3188 C 382.909 41.2342 391.181 42.2639 398.718 42.7051 C 405.354 43.0935 414.754 62.28 422.657 70.5268 C 427.312 75.3846 434.707 80.2226 439.461 82.917 C 445.071 83.6446 451.937 83.9697 459.575 84.4437 C 463.685 84.5065 470.735 84.5065 478 84.506" fill="none" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <path id="line-solid" d="M 820 -42 Q 850 21 1000 56 Q 1150 96 1280 68" transform="translate(80,30)" fill="none" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" />
              <g id="arrowhead" style={{ opacity: 0 }}>
                <path d="M 1326 168 L 1346 178 L 1326 188" transform="translate(6,-78)" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          </div>

          <p id="para2" className="font-glory text-black text-2xl leading-relaxed max-w-192 absolute" style={{ bottom: "80px", right: "60px", textAlign: "right", opacity: 0 }}>
            she danced. she played. she studied. until one day, her name carried
            a dance degree, a national medal, and an engineering admission letter.
            she thought the sport she loved most would become her forever. little
            did she know... it was only preparing her for everything that came after.
          </p>

        </div>
      </div>

      {/* PAGE 1 — fixed, flips to reveal page 2 */}
      <div
        ref={page1Ref}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 50,
          overflow: "visible",
          backgroundColor: "#F2EBDB",
          transformOrigin: "top center",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          perspective: "1200px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        <main className="relative h-screen bg-[#F2EBDB]">

          <img src="/pink-corner.png" alt="Pink corner texture" className="absolute top-0 right-0 w-48" />

          <img src="/spiral-bind.png" alt="Spiral binding" style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", zIndex: 15, pointerEvents: "none" }} />

          <h1 ref={janhaviRef} className="font-caramel absolute text-[#F8BACD] left-[575px] -translate-x-1/2 -rotate-4 z-10" style={{ fontSize: "505px", top: "35px", lineHeight: "1.1" }}>
            janhavi
          </h1>

          <img ref={photoRef} src="/janhavi-photo.png" alt="Janhavi" className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[375px] z-20" />

          <h1 ref={khanvilkarRef} className="font-caramel absolute text-[#F8BACD] left-[715px] -translate-x-1/2 -rotate-4 z-30" style={{ fontSize: "404px", top: "315px", lineHeight: "1.1" }}>
            khanvilkar
          </h1>

          <div className="relative z-20 h-full pt-16 px-20">
            <div className="absolute top-28 left-1/2 -translate-x-1/2 tracking-widest">
              <p ref={intro1Ref} className="font-glory text-black text-3xl left-1/2 -translate-x-1/2">hi since you are new here</p>
              <p ref={intro2Ref} className="font-glory text-black text-3xl right-1/4 translate-x-1/2 mt-3">let me be your tour guide</p>
            </div>
            <p ref={thisIsRef} className="font-glory text-black text-4xl mt-54 ml-102">this is</p>
          </div>

        </main>
      </div>

    </div>
  );
}
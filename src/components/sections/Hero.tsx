"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Button from "../ui/Button";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  duration?: number;
}

// Micro-animated Counter Component
function AnimatedCounter({ value, suffix, label, duration = 2 }: StatItemProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = value;
          const totalFrames = 60 * duration;
          let frame = 0;

          const timer = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            // Ease-out expo curve for luxury decelerating feel
            const easeOutExpo = 1 - Math.pow(2, -10 * progress);
            const currentCount = Math.round(start + (end - start) * easeOutExpo);

            setCount(currentCount);

            if (frame >= totalFrames) {
              setCount(end);
              clearInterval(timer);
            }
          }, 1000 / 60);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [value, duration, hasAnimated]);

  return (
    <div ref={countRef} className="flex flex-col items-center p-4">
      <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold tracking-wide mb-1">
        {count.toLocaleString()}
        {suffix}
      </span>
      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-white/50 font-sans font-light">
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  const containerRef = useRef(null);
  
  // Custom parallax scroll effect on background
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-black py-20 px-6 md:px-12"
    >
      {/* Background Parallax Luxury Image */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 w-full h-[120%] select-none pointer-events-none"
      >
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80"
          alt="Luxury Mansion Villa at Night"
          className="w-full h-full object-cover opacity-60"
        />
        {/* Soft Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/40 via-[#0A0A0A]/70 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0A0A0A]/90" />
      </motion.div>

      {/* Hero Content */}
      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center max-w-4xl space-y-8 mt-12 sm:mt-20"
      >
        {/* Exclusive Brand Intro Label */}
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-block px-4 py-1.5 border border-gold/30 bg-gold/5 backdrop-blur-md text-gold text-xs tracking-[0.25em] uppercase font-sans font-semibold mb-2"
        >
          Exclusive Residential Collection
        </motion.span>

        {/* Major Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-wide text-white leading-[1.1] mb-6">
          Find Your <span className="gold-gradient font-normal italic">Dream Home</span>
        </h1>

        {/* Subheading */}
        <p className="max-w-2xl mx-auto font-sans text-sm sm:text-base md:text-lg text-white/70 font-light leading-relaxed tracking-wide">
          Experience the ultimate luxury lifestyle. We connect discerning clients with the world's most extraordinary architectural masterpieces, private estates, and elite waterfront properties.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <a href="#featured">
            <Button variant="gold" size="lg" className="w-full sm:w-auto flex items-center group font-bold">
              <span>View Properties</span>
              <ArrowRight className="w-4 h-4 ml-2.5 transform transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </a>
          <a href="#contact">
            <Button variant="glass" size="lg" className="w-full sm:w-auto flex items-center group border-white/20">
              <Calendar className="w-4 h-4 mr-2.5 text-gold" />
              <span>Schedule Consultation</span>
            </Button>
          </a>
        </div>
      </motion.div>

      {/* Floating Statistics Panel */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl mt-16 sm:mt-24 bg-[#121212]/60 backdrop-blur-md border border-white/10 p-6 md:p-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-y-0 divide-x-0 md:divide-x divide-white/10">
          <AnimatedCounter value={500} suffix="+" label="Properties Listed" />
          <div className="border-l border-white/10 md:border-l-0">
            <AnimatedCounter value={1200} suffix="+" label="Happy Families" />
          </div>
          <div className="border-t border-white/10 md:border-t-0">
            <AnimatedCounter value={20} suffix="+" label="Cities Worldwide" />
          </div>
          <div className="border-t border-white/10 md:border-t-0 border-l border-white/10 md:border-l-0">
            <AnimatedCounter value={15} suffix="+" label="Years of Legacy" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

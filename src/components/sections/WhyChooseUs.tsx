"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Scale, Landmark, Headset, TrendingUp } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: ShieldCheck,
      title: "Verified Properties",
      desc: "Every listing undergoes a rigorous 48-point check covering structural health, legal land title clarity, and architectural integrity before onboarding.",
    },
    {
      icon: Users,
      title: "Trusted Agents",
      desc: "Our brokers average 10+ years in ultra-luxury markets, specializing in discrete private client negotiation and bespoke property matchmaking.",
    },
    {
      icon: Scale,
      title: "Legal Assistance",
      desc: "Our in-house legal council manages tax structuring, cross-border financial compliance, and bespoke contract generation for smooth transactions.",
    },
    {
      icon: Landmark,
      title: "Home Loan Support",
      desc: "Benefit from our relationships with private banks and sovereign lenders to secure optimal financing options and custom mortgage facilities.",
    },
    {
      icon: Headset,
      title: "24/7 VIP Concierge",
      desc: "Receive unlimited access to our private client services desk for immediate booking, airport pickup, property walkthroughs, or support.",
    },
    {
      icon: TrendingUp,
      title: "Investment Consulting",
      desc: "We provide detailed historical capital gains analyses, rental yield forecasts, and tax optimization consulting to protect your family wealth.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-[#080808] relative overflow-hidden font-sans">
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-gold text-xs tracking-[0.25em] uppercase font-semibold">
            THE ELITE STANDARD
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-wide text-white">
            Why Partner With <span className="italic font-normal gold-gradient">Us</span>
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
          <p className="text-white/60 text-sm font-light leading-relaxed">
            We offer our select clientele a bespoke end-to-end consulting service that goes far beyond standard real estate brokering.
          </p>
        </div>

        {/* Why Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                className="group relative bg-[#121212]/80 border border-white/5 p-8 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Gold Highlight Line */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full" />
                
                <div className="space-y-4">
                  {/* Icon Wrapper */}
                  <div className="inline-flex p-3 bg-white/5 border border-white/10 group-hover:border-gold/30 text-gold group-hover:bg-gold/10 transition-colors duration-500">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl tracking-wide text-white group-hover:text-gold transition-colors duration-300">
                    {pt.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-white/60 text-xs sm:text-sm leading-relaxed font-light font-sans">
                    {pt.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

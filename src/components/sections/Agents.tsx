"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { InstagramIcon, LinkedinIcon, TwitterIcon } from "../ui/SocialIcons";
import { agentsData } from "@/data/properties";

export default function Agents() {
  return (
    <section id="agents" className="py-24 bg-[#0A0A0A] relative overflow-hidden font-sans">
      {/* Background radial gold glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="space-y-3">
            <span className="text-gold text-xs tracking-[0.25em] uppercase font-semibold">
              ELITE ADVISORS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-wide text-white">
              Meet Our Private <span className="italic font-normal gold-gradient">Brokers</span>
            </h2>
          </div>

          <p className="max-w-md text-white/50 text-xs sm:text-sm font-light leading-relaxed">
            Our multi-lingual advisors specialize in discrete representation, wealth optimization, and custom portfolio curation in key global luxury capitals.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agentsData.map((agent, idx) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              className="group relative bg-[#121212] border border-white/5 overflow-hidden flex flex-col justify-between"
            >
              {/* Agent Image Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-white/5">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

                {/* Hover overlay for quick social handles */}
                <div className="absolute inset-0 flex items-end justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                  <div className="flex space-x-3">
                    {agent.socials.instagram && (
                      <a
                        href={agent.socials.instagram}
                        target="_blank"
                        className="p-2 border border-white/20 bg-[#0A0A0A]/85 backdrop-blur-md rounded-full text-white hover:border-gold hover:text-gold transition-colors duration-300"
                      >
                        <InstagramIcon className="w-4 h-4" />
                      </a>
                    )}
                    {agent.socials.linkedin && (
                      <a
                        href={agent.socials.linkedin}
                        target="_blank"
                        className="p-2 border border-white/20 bg-[#0A0A0A]/85 backdrop-blur-md rounded-full text-white hover:border-gold hover:text-gold transition-colors duration-300"
                      >
                        <LinkedinIcon className="w-4 h-4" />
                      </a>
                    )}
                    {agent.socials.twitter && (
                      <a
                        href={agent.socials.twitter}
                        target="_blank"
                        className="p-2 border border-white/20 bg-[#0A0A0A]/85 backdrop-blur-md rounded-full text-white hover:border-gold hover:text-gold transition-colors duration-300"
                      >
                        <TwitterIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Agent Information */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-lg tracking-wide text-white group-hover:text-gold transition-colors duration-300">
                    {agent.name}
                  </h3>
                  <p className="text-[10px] text-white/50 tracking-wider uppercase font-sans mt-0.5">
                    {agent.role}
                  </p>
                  <p className="text-[10px] text-gold tracking-wider uppercase mt-1">
                    {agent.experience}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 space-y-2 text-xs text-white/70">
                  <p className="font-sans font-light">
                    <span className="text-white/40 uppercase tracking-widest text-[9px] block">Speciality</span>
                    {agent.specialization}
                  </p>
                  
                  {/* Direct Contact Action Row */}
                  <div className="flex justify-between items-center pt-2 gap-2">
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex-1 flex items-center justify-center py-2 bg-white/5 border border-white/10 hover:border-gold/50 hover:text-gold text-[10px] uppercase tracking-wider transition-all duration-300 cursor-pointer"
                    >
                      <Phone className="w-3 h-3 mr-1.5" /> Call
                    </a>
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex-1 flex items-center justify-center py-2 bg-white/5 border border-white/10 hover:border-gold/50 hover:text-gold text-[10px] uppercase tracking-wider transition-all duration-300 cursor-pointer"
                    >
                      <Mail className="w-3 h-3 mr-1.5" /> Email
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

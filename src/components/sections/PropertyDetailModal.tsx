"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Bed, Bath, Maximize, Calendar, Phone, Mail, CheckCircle2 } from "lucide-react";
import { Property, agentsData } from "@/data/properties";
import Button from "../ui/Button";

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PropertyDetailModal({
  property,
  isOpen,
  onClose,
}: PropertyDetailModalProps) {
  const [activeImage, setActiveImage] = useState<string>("");

  // Update active image when property changes
  useEffect(() => {
    if (property) {
      setActiveImage(property.image);
    }
  }, [property]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!property) return null;

  // Find agent
  const agent = agentsData.find((a) => a.id === property.agentId) || agentsData[0];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0A]/90 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-6xl max-h-[85vh] bg-[#121212] border border-gold/20 overflow-y-auto z-10 rounded-none shadow-2xl flex flex-col md:flex-row scrollbar-thin"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 bg-luxury-bg/80 backdrop-blur-md border border-white/10 hover:border-gold hover:text-gold text-white/80 transition-colors duration-300 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Image Gallery */}
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5">
              <div className="space-y-4">
                {/* Main Large Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/5">
                  <img
                    src={activeImage}
                    alt={property.name}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <span className="absolute bottom-4 left-4 px-3 py-1 bg-luxury-bg/85 backdrop-blur-md border border-gold/30 text-gold text-[10px] tracking-widest uppercase font-sans font-semibold">
                    {property.type}
                  </span>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-4 gap-2">
                  {property.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative aspect-[4/3] w-full overflow-hidden border cursor-pointer ${
                        activeImage === img ? "border-gold" : "border-white/10 opacity-60 hover:opacity-100"
                      } transition-all duration-300`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 p-4 bg-white/5 border border-white/5">
                {property.beds !== undefined && (
                  <div className="flex flex-col items-center justify-center p-2 text-center">
                    <Bed className="w-5 h-5 text-gold mb-1" />
                    <span className="text-[10px] uppercase tracking-wider text-white/50">Bedrooms</span>
                    <span className="font-serif text-sm font-semibold">{property.beds} Beds</span>
                  </div>
                )}
                {property.baths !== undefined && (
                  <div className="flex flex-col items-center justify-center p-2 text-center">
                    <Bath className="w-5 h-5 text-gold mb-1" />
                    <span className="text-[10px] uppercase tracking-wider text-white/50">Bathrooms</span>
                    <span className="font-serif text-sm font-semibold">{property.baths} Baths</span>
                  </div>
                )}
                <div className="flex flex-col items-center justify-center p-2 text-center">
                  <Maximize className="w-5 h-5 text-gold mb-1" />
                  <span className="text-[10px] uppercase tracking-wider text-white/50">Total Area</span>
                  <span className="font-serif text-sm font-semibold">{property.area.toLocaleString()} Sq Ft</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2 text-center">
                  <Calendar className="w-5 h-5 text-gold mb-1" />
                  <span className="text-[10px] uppercase tracking-wider text-white/50">Year Built</span>
                  <span className="font-serif text-sm font-semibold">{property.yearBuilt}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Information & Contact Form */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Header Information */}
                <div className="border-b border-white/5 pb-4 mb-4">
                  <div className="flex items-center text-xs text-white/50 mb-2 font-sans tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-gold mr-1.5" />
                    <span>{property.location}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl tracking-wide text-white mb-2 leading-tight">
                    {property.name}
                  </h2>
                  <p className="font-serif text-2xl text-gold font-semibold tracking-wider">
                    {formatPrice(property.price)}
                  </p>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h4 className="text-xs uppercase tracking-widest text-gold font-sans font-semibold mb-2">
                    Description
                  </h4>
                  <p className="text-sm text-white/70 leading-relaxed font-light">
                    {property.description}
                  </p>
                </div>

                {/* Premium Features */}
                <div className="mb-6">
                  <h4 className="text-xs uppercase tracking-widest text-gold font-sans font-semibold mb-3">
                    Premium Amenities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80">
                    {property.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Agent Representative & Inquiry Action */}
              <div className="border-t border-white/5 pt-6 mt-4">
                <h4 className="text-xs uppercase tracking-widest text-gold font-sans font-semibold mb-4">
                  Listing Representative
                </h4>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 border border-white/5">
                  <div className="flex items-center space-x-4">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="w-12 h-12 rounded-full object-cover border border-gold/30"
                    />
                    <div>
                      <h5 className="font-serif text-sm font-semibold text-white">{agent.name}</h5>
                      <p className="text-[10px] text-white/50 tracking-wider uppercase">{agent.role}</p>
                      <p className="text-[10px] text-gold">{agent.experience}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <a href={`tel:${agent.phone}`} className="flex-1 sm:flex-none">
                      <Button variant="outline" size="sm" className="w-full flex items-center justify-center">
                        <Phone className="w-3.5 h-3.5 mr-2" /> Call
                      </Button>
                    </a>
                    <a href={`mailto:${agent.email}`} className="flex-1 sm:flex-none">
                      <Button variant="gold" size="sm" className="w-full flex items-center justify-center">
                        <Mail className="w-3.5 h-3.5 mr-2" /> Email
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

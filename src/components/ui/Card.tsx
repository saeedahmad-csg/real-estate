"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize, Heart, MapPin } from "lucide-react";
import { Property } from "@/data/properties";
import Button from "./Button";

interface CardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
}

export default function Card({ property, onViewDetails }: CardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Formatting price to USD string
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="group relative flex flex-col bg-[#121212]/80 backdrop-blur-md border border-white/5 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 overflow-hidden"
    >
      {/* Property Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {/* Hover zoom image */}
        <motion.img
          src={property.image}
          alt={property.name}
          className="object-cover w-full h-full transform transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Absolute Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60" />
        
        {/* Type Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-luxury-bg/85 backdrop-blur-md border border-gold/30 text-gold text-[10px] tracking-widest uppercase font-sans font-semibold">
            {property.type}
          </span>
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-luxury-bg/80 backdrop-blur-md border border-white/10 hover:border-gold hover:text-gold transition-colors duration-300 cursor-pointer"
        >
          <motion.div whileTap={{ scale: 0.8 }} transition={{ duration: 0.2 }}>
            <Heart
              className={`w-4 h-4 transition-colors duration-300 ${
                isFavorite ? "fill-gold text-gold" : "text-white/80"
              }`}
            />
          </motion.div>
        </button>
      </div>

      {/* Property Information */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          {/* Location info */}
          <div className="flex items-center text-xs text-white/50 mb-2 font-sans tracking-wide">
            <MapPin className="w-3.5 h-3.5 text-gold mr-1.5 flex-shrink-0" />
            <span>{property.location}</span>
          </div>

          {/* Property Name */}
          <h3 className="font-serif text-lg md:text-xl tracking-wide text-white group-hover:text-gold transition-colors duration-300 line-clamp-1 mb-2">
            {property.name}
          </h3>

          {/* Price */}
          <p className="font-serif text-xl text-gold font-semibold tracking-wide mb-4">
            {formatPrice(property.price)}
          </p>
        </div>

        <div>
          {/* Key Specs */}
          <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-white/5 mb-5 text-xs text-white/70">
            {property.beds !== undefined && (
              <div className="flex items-center space-x-1.5">
                <Bed className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{property.beds} Beds</span>
              </div>
            )}
            {property.baths !== undefined && (
              <div className="flex items-center space-x-1.5">
                <Bath className="w-4 h-4 text-gold flex-shrink-0" />
                <span>{property.baths} Baths</span>
              </div>
            )}
            <div className="flex items-center space-x-1.5 col-span-1">
              <Maximize className="w-4 h-4 text-gold flex-shrink-0" />
              <span>{property.area.toLocaleString()} Sq Ft</span>
            </div>
          </div>

          {/* Action Trigger */}
          <Button
            variant="outline"
            className="w-full text-xs"
            onClick={() => onViewDetails(property)}
          >
            View Details
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

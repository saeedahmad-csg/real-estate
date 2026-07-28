"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon, LinkedinIcon, FacebookIcon, YoutubeIcon } from "../ui/SocialIcons";
import Button from "../ui/Button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-[#080808] border-t border-white/5 pt-20 pb-10 overflow-hidden font-sans">
      {/* Background radial gold glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
        {/* Column 1: Branding and Ethos */}
        <div className="space-y-6">
          <span className="font-serif text-2xl tracking-[0.2em] font-bold text-white">
            ELITE <span className="text-gold">HOMES</span>
          </span>
          <p className="text-white/60 text-sm leading-relaxed font-light">
            Crafting legates of luxury, we offer the most exclusive real estate listings in the world’s most prestigious locations. Experience bespoke concierge real estate support.
          </p>
          <div className="flex space-x-4">
            <a href="https://instagram.com" target="_blank" className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-colors duration-300">
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-colors duration-300">
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-colors duration-300">
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" className="p-2 border border-white/10 rounded-full hover:border-gold hover:text-gold transition-colors duration-300">
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-white">Quick Links</h4>
          <ul className="space-y-3 text-sm text-white/60 font-light">
            <li>
              <a href="#about" className="hover:text-gold transition-colors duration-300">Our Story</a>
            </li>
            <li>
              <a href="#featured" className="hover:text-gold transition-colors duration-300">Featured Properties</a>
            </li>
            <li>
              <a href="#why-choose-us" className="hover:text-gold transition-colors duration-300">Why Choose Us</a>
            </li>
            <li>
              <a href="#agents" className="hover:text-gold transition-colors duration-300">Meet Our Agents</a>
            </li>
            <li>
              <a href="#faq" className="hover:text-gold transition-colors duration-300">Frequently Asked Questions</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact & Info */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-white">Get in Touch</h4>
          <ul className="space-y-4 text-sm text-white/60 font-light">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
              <span>Avenue de la Costa, Monte Carlo 98000, Monaco</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gold flex-shrink-0" />
              <a href="tel:+37793251100" className="hover:text-gold transition-colors duration-300">+377 93 25 11 00</a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-gold flex-shrink-0" />
              <a href="mailto:info@elitehomes.com" className="hover:text-gold transition-colors duration-300">info@elitehomes.com</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="space-y-6">
          <h4 className="font-serif text-lg tracking-wider text-white">Newsletter</h4>
          <p className="text-white/60 text-sm leading-relaxed font-light">
            Subscribe to receive exclusive listings and private market intelligence briefs.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-gold transition-colors duration-300"
            />
            <Button type="submit" variant="gold" className="w-full text-xs">
              Subscribe
            </Button>
          </form>
          {subscribed && (
            <p className="text-xs text-gold animate-pulse font-light">
              Welcome to the inner circle. Subscription confirmed.
            </p>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 text-center text-xs text-white/40 font-light flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
        <p>&copy; {new Date().getFullYear()} Elite Homes Group. All Rights Reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-gold transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors duration-300">Terms of Service</a>
          <a href="#" className="hover:text-gold transition-colors duration-300">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

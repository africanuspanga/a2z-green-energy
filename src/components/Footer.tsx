"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight, Leaf } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-green-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-green-800 rounded-full opacity-50" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-brand-green-800 rounded-full opacity-30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div>
                <p className="font-bold text-lg">A2Z Green Energy</p>
                <p className="text-xs text-white/60">Company Limited</p>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Sustainable Biomass & Clean Energy Solutions for institutions and
              industries across Tanzania.
            </p>
            <div className="flex items-center gap-2 text-brand-yellow-400 text-sm font-medium">
              <Leaf className="w-4 h-4" />
              Cleaner fuel. Lower costs. Protected forests.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-brand-yellow-400 transition-colors text-sm flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-base mb-4">Our Services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/services"
                  className="text-white/70 hover:text-brand-yellow-400 transition-colors text-sm"
                >
                  Biomass Briquettes
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-white/70 hover:text-brand-yellow-400 transition-colors text-sm"
                >
                  Industrial Biomass Fuel
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-white/70 hover:text-brand-yellow-400 transition-colors text-sm"
                >
                  Supply Partnerships
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-base mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-yellow-400" />
                <span>P.O. Box 7486, Moshi – Kilimanjaro, Tanzania</span>
              </li>
              <li>
                <Link
                  href="tel:+255716574730"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-brand-yellow-400 transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-brand-yellow-400" />
                  +255 716 574 730
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:a2zgreenenergycoltd@gmail.com"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-brand-yellow-400 transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-brand-yellow-400" />
                  a2zgreenenergycoltd@gmail.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>&copy; {currentYear} A2Z Green Energy Company Limited. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Leaf className="w-3 h-3 text-brand-green-400" /> for a greener Tanzania
          </p>
        </div>
      </div>
    </footer>
  );
}

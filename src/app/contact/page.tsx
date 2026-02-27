"use client";

import { useState, useRef, FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  MessageSquare,
  Clock,
  CheckCircle2,
} from "lucide-react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";

const PHONE_NUMBER = "255716574730";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const data = new FormData(form);
    const name = data.get("fullName") as string;
    const org = data.get("organization") as string;
    const phone = data.get("phone") as string;
    const email = data.get("email") as string;
    const service = data.get("service") as string;
    const volume = data.get("volume") as string;
    const message = data.get("message") as string;

    const lines = [
      `*New Inquiry from A2Z Website*`,
      ``,
      `*Name:* ${name}`,
      org ? `*Organization:* ${org}` : "",
      `*Phone:* ${phone}`,
      `*Email:* ${email}`,
      `*Service Needed:* ${service}`,
      volume ? `*Monthly Volume:* ${volume}` : "",
      message ? `*Message:* ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-800 via-brand-green-900 to-brand-blue-900" />
        <div className="absolute inset-0">
          <motion.div
            animate={{ x: [-20, 20, -20], y: [-10, 10, -10] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute top-20 left-1/4 w-64 h-64 bg-brand-blue-500/10 rounded-full blur-3xl"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6"
          >
            <MessageSquare className="w-4 h-4 text-brand-yellow-400" />
            <span className="text-white/90 text-sm font-medium">
              Get In Touch
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Contact{" "}
            <span className="text-brand-yellow-400">A2Z Green Energy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            Request pricing, partnerships, or supply plans.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Details - Left */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                  Let&apos;s Start a Conversation
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Whether you need biomass briquettes, industrial fuel supply, or
                  want to explore a partnership — we&apos;re here to help.
                </p>
              </AnimatedSection>

              <StaggerContainer className="space-y-4 mb-10" staggerDelay={0.1}>
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    value: "P.O. Box 7486, Moshi – Kilimanjaro, Tanzania",
                    href: undefined,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: "+255 716 574 730",
                    href: "tel:+255716574730",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "a2zgreenenergycoltd@gmail.com",
                    href: "mailto:a2zgreenenergycoltd@gmail.com",
                  },
                  {
                    icon: Clock,
                    label: "Working Hours",
                    value: "Mon – Sat: 8:00 AM – 6:00 PM",
                    href: undefined,
                  },
                ].map((item, i) => (
                  <StaggerItem key={i}>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-brand-green-200 transition-colors">
                      <div className="w-12 h-12 bg-brand-green-100 rounded-xl flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-brand-green-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">
                          {item.label}
                        </p>
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="text-sm text-gray-800 font-medium hover:text-brand-green-600 transition-colors"
                          >
                            {item.value}
                          </Link>
                        ) : (
                          <p className="text-sm text-gray-800 font-medium">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Form - Right */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="right">
                <div className="bg-white rounded-3xl border border-gray-200 shadow-xl shadow-gray-100/50 p-6 md:p-10">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-16"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                        className="w-20 h-20 bg-brand-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <CheckCircle2 className="w-10 h-10 text-brand-green-600" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">
                        Message Sent!
                      </h3>
                      <p className="text-gray-600 mb-6 max-w-md mx-auto">
                        Thank you for reaching out. Our team will get back to you
                        within 24 hours.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="btn-outline"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">
                        Send Us a Message
                      </h3>
                      <p className="text-sm text-gray-500 mb-8">
                        Fill in the form below and we&apos;ll respond promptly.
                      </p>
                      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="fullName"
                              required
                              placeholder="Your full name"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder:text-gray-400
                              focus:outline-none focus:ring-2 focus:ring-brand-green-500/20 focus:border-brand-green-400 transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Organization / Company
                            </label>
                            <input
                              type="text"
                              name="organization"
                              placeholder="Company name"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder:text-gray-400
                              focus:outline-none focus:ring-2 focus:ring-brand-green-500/20 focus:border-brand-green-400 transition-all"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              required
                              placeholder="+255 7XX XXX XXX"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder:text-gray-400
                              focus:outline-none focus:ring-2 focus:ring-brand-green-500/20 focus:border-brand-green-400 transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Email *
                            </label>
                            <input
                              type="email"
                              name="email"
                              required
                              placeholder="you@company.com"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder:text-gray-400
                              focus:outline-none focus:ring-2 focus:ring-brand-green-500/20 focus:border-brand-green-400 transition-all"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Service Needed *
                            </label>
                            <select
                              name="service"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800
                              focus:outline-none focus:ring-2 focus:ring-brand-green-500/20 focus:border-brand-green-400 transition-all appearance-none"
                            >
                              <option value="">Select a service</option>
                              <option value="Biomass Briquettes">
                                Biomass Briquettes
                              </option>
                              <option value="Industrial Biomass Fuel">
                                Industrial Biomass Fuel
                              </option>
                              <option value="Partnership">Partnership</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Estimated Monthly Volume
                            </label>
                            <input
                              type="text"
                              name="volume"
                              placeholder="e.g., 5 tonnes/month"
                              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder:text-gray-400
                              focus:outline-none focus:ring-2 focus:ring-brand-green-500/20 focus:border-brand-green-400 transition-all"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Message
                          </label>
                          <textarea
                            name="message"
                            rows={4}
                            placeholder="Tell us about your fuel needs..."
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder:text-gray-400
                            focus:outline-none focus:ring-2 focus:ring-brand-green-500/20 focus:border-brand-green-400 transition-all resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="btn-primary w-full sm:w-auto"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Send via WhatsApp
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

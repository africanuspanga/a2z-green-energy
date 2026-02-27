"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Factory,
  Truck,
  Check,
  ArrowRight,
  Zap,
  School,
  Hotel,
  Hospital,
  Building2,
  Clock,
  ShieldCheck,
  Package,
  BarChart3,
  CalendarCheck,
  Handshake,
} from "lucide-react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-800 via-brand-green-900 to-brand-blue-900" />
        <div className="absolute inset-0">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-green-600/20 rounded-full blur-3xl"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6"
          >
            <Zap className="w-4 h-4 text-brand-yellow-400" />
            <span className="text-white/90 text-sm font-medium">
              Our Solutions
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Biomass Fuel{" "}
            <span className="text-brand-yellow-400">Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            Clean, reliable supply for institutions and industries.
          </motion.p>
        </div>
      </section>

      {/* Service 1: Biomass Briquettes */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection direction="left">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-green-900/10">
                <Image
                  src="/istockphoto-2254279080-612x612.jpg"
                  alt="Biomass Briquettes"
                  width={600}
                  height={450}
                  className="w-full h-[350px] md:h-[400px] object-cover"
                />
                <div className="absolute top-4 left-4 bg-brand-yellow-500 text-brand-green-900 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  Most Popular
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="inline-flex items-center gap-2 bg-brand-yellow-100 rounded-full px-4 py-2 mb-4">
                <Flame className="w-4 h-4 text-brand-yellow-600" />
                <span className="text-brand-yellow-700 text-sm font-semibold">
                  Service 01
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Biomass Briquettes
              </h2>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                Our biomass briquettes are the ideal fuel replacement for
                charcoal and firewood — delivering high heat with minimal smoke
                and environmental impact.
              </p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-brand-green-600" />
                  Best for:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { icon: School, label: "Schools" },
                    { icon: Hospital, label: "Hospitals" },
                    { icon: Hotel, label: "Hotels" },
                    { icon: Building2, label: "NGOs & Institutions" },
                  ].map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-full text-xs font-medium text-gray-700 border border-gray-100"
                    >
                      <item.icon className="w-3.5 h-3.5 text-brand-green-600" />
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  "High heat output",
                  "Low smoke emissions",
                  "Long burning time",
                  "Cost-effective for institutions",
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-brand-green-100 rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-brand-green-600" />
                    </div>
                    <span className="text-sm text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm text-gray-500 mb-6">
                <span className="font-semibold text-gray-700">
                  Supply options:
                </span>{" "}
                One-time orders or monthly supply plans
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service 2: Industrial Biomass Fuel */}
      <section className="section-padding bg-brand-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection direction="left" className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-brand-green-100 rounded-full px-4 py-2 mb-4">
                <Factory className="w-4 h-4 text-brand-green-600" />
                <span className="text-brand-green-700 text-sm font-semibold">
                  Service 02
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Industrial Biomass Fuel
              </h2>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                Our moisture-controlled sawdust fuel is designed for industrial
                boilers and large-scale thermal processes, ensuring consistent
                combustion and energy output.
              </p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Factory className="w-4 h-4 text-brand-green-600" />
                  Best for:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Factories", "Processors", "Boiler-Dependent Industries"].map(
                    (item, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full text-xs font-medium text-gray-700 border border-gray-200"
                      >
                        <Factory className="w-3.5 h-3.5 text-brand-green-600" />
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  "Moisture-controlled fuel processing",
                  "Stable combustion performance",
                  "Consistent energy output",
                  "Reliable boiler compatibility",
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-brand-green-100 rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-brand-green-600" />
                    </div>
                    <span className="text-sm text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm text-gray-500">
                <span className="font-semibold text-gray-700">
                  Supply options:
                </span>{" "}
                Bulk delivery and long-term contracts
              </p>
            </AnimatedSection>

            <AnimatedSection direction="right" className="order-1 lg:order-2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-green-900/10">
                <Image
                  src="/istockphoto-2161032415-612x612.jpg"
                  alt="Industrial Biomass Fuel"
                  width={600}
                  height={450}
                  className="w-full h-[350px] md:h-[400px] object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service 3: Supply & Logistics */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-brand-blue-100 rounded-full px-4 py-2 mb-4">
              <Truck className="w-4 h-4 text-brand-blue-600" />
              <span className="text-brand-blue-700 text-sm font-semibold">
                Service 03
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Supply & Logistics Support
            </h2>
            <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
              We ensure your operations never run out of fuel with our reliable
              supply chain and logistics support.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: CalendarCheck,
                title: "Scheduled Deliveries",
                text: "Regular, on-time delivery schedules tailored to your consumption patterns.",
              },
              {
                icon: Handshake,
                title: "Reliable Procurement",
                text: "Consistent procurement pipeline ensuring uninterrupted fuel supply.",
              },
              {
                icon: BarChart3,
                title: "Quality & Reporting",
                text: "Consistency checks and transparent reporting on supply quality and volumes.",
              },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="card text-center h-full group">
                  <div className="w-14 h-14 bg-brand-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-7 h-7 text-brand-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding bg-gradient-to-r from-brand-green-700 to-brand-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6"
            >
              <Flame className="w-8 h-8 text-brand-yellow-400" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Request a Quotation Today
            </h2>
            <p className="text-white/70 text-base md:text-lg mb-8 max-w-xl mx-auto">
              Tell us about your fuel needs and we&apos;ll prepare a customized
              supply plan for your organization.
            </p>
            <Link href="/contact" className="btn-primary group">
              Get Your Quote
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

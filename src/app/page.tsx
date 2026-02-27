"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Leaf,
  Building2,
  Truck,
  Flame,
  Wind,
  TreePine,
  Handshake,
  ChevronRight,
  Star,
  Quote,
  ArrowRight,
  Phone,
  Shield,
  Zap,
  Clock,
  BadgeCheck,
  Factory,
  Heart,
  School,
  Hotel,
  Hospital,
  Globe,
} from "lucide-react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";

/* ─────────────────── HERO ─────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/HERO IMAGE.jpg"
          alt="Biomass energy production"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green-900/90 via-brand-green-900/75 to-brand-green-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green-900/60 via-transparent to-transparent" />
      </div>

      {/* Floating shapes */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-10 md:right-20 w-20 h-20 md:w-32 md:h-32 bg-brand-yellow-500/10 rounded-full blur-2xl"
      />
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-10 w-24 h-24 md:w-40 md:h-40 bg-brand-blue-500/10 rounded-full blur-2xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
          >
            <Leaf className="w-4 h-4 text-brand-yellow-400" />
            <span className="text-white/90 text-sm font-medium">
              100% Tanzanian-Owned Renewable Energy
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
          >
            Waste Into{" "}
            <span className="text-brand-yellow-400">Clean Energy</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-white/80 mb-10 max-w-xl leading-relaxed"
          >
            Affordable biomass fuel for institutions and industries across
            Tanzania.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Link href="/contact" className="btn-primary group">
              Request Quotation
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Partner With Us
            </Link>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-white/50 text-sm flex items-center gap-2"
          >
            <BadgeCheck className="w-4 h-4 text-brand-yellow-400" />
            Serving schools, hospitals, hotels, NGOs, and industries.
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─────────────────── ABOUT SECTION ─────────────────── */
function AboutSection() {
  const highlights = [
    { icon: Shield, text: "100% Tanzanian-owned" },
    { icon: Building2, text: "Reliable institutional supply" },
    { icon: Leaf, text: "Waste-to-energy production model" },
    { icon: TreePine, text: "Reduced deforestation impact" },
  ];

  return (
    <section className="section-padding bg-white" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-green-900/10">
                <Image
                  src="/front-view-plant-growing-from-pellets.jpg"
                  alt="Biomass briquettes production"
                  width={600}
                  height={450}
                  className="w-full h-[350px] md:h-[450px] object-cover"
                />
              </div>
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -right-4 md:-right-8 bg-white rounded-2xl p-4 shadow-xl shadow-brand-green-900/10 border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-green-100 rounded-xl flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-brand-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Founded</p>
                    <p className="text-xs text-gray-500">September 2024</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content side */}
          <AnimatedSection direction="right">
            <p className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider mb-3">
              About Us
            </p>
            <h2 className="section-title !mb-6">
              About A2Z{" "}
              <span className="text-brand-green-600">Green Energy</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-base md:text-lg">
              A2Z Green Energy Company Limited is a Kilimanjaro-based renewable
              energy company founded in September 2024. We produce biomass
              briquettes and supply industrial biomass fuel by transforming
              sawdust and agricultural residues into reliable, eco-friendly energy
              solutions.
            </p>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, i) => (
                <StaggerItem key={i}>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-green-50/50 border border-brand-green-100/50">
                    <div className="w-10 h-10 bg-brand-green-100 rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-brand-green-700" />
                    </div>
                    <p className="text-sm font-medium text-gray-700">
                      {item.text}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <Link href="/about" className="btn-outline group">
              Learn More
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── VISION & MISSION ─────────────────── */
function VisionMission() {
  return (
    <section className="section-padding bg-gradient-to-b from-brand-green-50 to-white">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Our Purpose
          </p>
          <h2 className="section-title">Vision & Mission</h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          <AnimatedSection delay={0.1}>
            <div className="card text-center h-full relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-green-400 to-brand-green-600" />
              <div className="w-16 h-16 bg-brand-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-8 h-8 text-brand-green-600" />
              </div>
              <h3 className="text-xl font-bold text-brand-green-800 mb-3">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To become Tanzania&apos;s leading biomass energy provider.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.25}>
            <div className="card text-center h-full relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue-400 to-brand-blue-600" />
              <div className="w-16 h-16 bg-brand-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-8 h-8 text-brand-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-brand-blue-800 mb-3">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver affordable, environmentally responsible energy
                solutions for institutions and industries.
              </p>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={0.4} className="text-center mt-10">
          <p className="text-brand-green-700 font-semibold text-base md:text-lg flex items-center justify-center gap-3">
            <Leaf className="w-5 h-5 text-brand-green-500" />
            Cleaner fuel. Lower costs. Protected forests.
            <TreePine className="w-5 h-5 text-brand-green-500" />
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─────────────────── SERVICES PREVIEW ─────────────────── */
function ServicesPreview() {
  const services = [
    {
      icon: Flame,
      title: "Biomass Briquettes",
      color: "yellow",
      features: [
        "High heat output",
        "Low smoke",
        "Long burning time",
        "Cost-effective for institutions",
      ],
      image: "/istockphoto-2254279080-612x612.jpg",
    },
    {
      icon: Factory,
      title: "Industrial Biomass Fuel",
      color: "green",
      features: [
        "Moisture-controlled processing",
        "Reliable boiler performance",
        "Bulk supply & contracts",
      ],
      image: "/istockphoto-2161032415-612x612.jpg",
    },
    {
      icon: Handshake,
      title: "Sustainable Supply Partnerships",
      color: "blue",
      features: [
        "Scheduled delivery support",
        "Long-term client relationships",
        "Consistent quality & reporting",
      ],
      image: "/istockphoto-2197015616-612x612.jpg",
    },
  ];

  const colorMap: Record<string, { bg: string; icon: string; accent: string }> = {
    yellow: {
      bg: "bg-brand-yellow-100",
      icon: "text-brand-yellow-600",
      accent: "bg-brand-yellow-500",
    },
    green: {
      bg: "bg-brand-green-100",
      icon: "text-brand-green-600",
      accent: "bg-brand-green-500",
    },
    blue: {
      bg: "bg-brand-blue-100",
      icon: "text-brand-blue-600",
      accent: "bg-brand-blue-500",
    },
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider mb-3">
            What We Offer
          </p>
          <h2 className="section-title">Products & Services</h2>
          <p className="section-subtitle mt-4">
            Reliable, eco-friendly biomass fuel solutions for every scale.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => {
            const colors = colorMap[service.color];
            return (
              <StaggerItem key={i}>
                <div className="card h-full group overflow-hidden !p-0">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className={`absolute top-4 left-4 w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center backdrop-blur-sm`}>
                      <service.icon className={`w-6 h-6 ${colors.icon}`} />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      {service.title}
                    </h3>
                    <ul className="space-y-2.5">
                      {service.features.map((feature, j) => (
                        <li
                          key={j}
                          className="flex items-center gap-3 text-sm text-gray-600"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${colors.accent} shrink-0`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <AnimatedSection className="text-center mt-12">
          <Link href="/services" className="btn-outline group">
            View Services
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─────────────────── TESTIMONIALS ─────────────────── */
function Testimonials() {
  const testimonials = [
    {
      quote:
        "We reduced our fuel costs and improved kitchen efficiency.",
      author: "School Administrator",
      location: "Kilimanjaro",
      icon: School,
    },
    {
      quote:
        "Reliable delivery and consistent quality for our operations.",
      author: "Operations Manager",
      location: "Manufacturing Client",
      icon: Factory,
    },
    {
      quote:
        "Cleaner combustion and less smoke compared to charcoal.",
      author: "Hospitality Client",
      location: "Moshi",
      icon: Hotel,
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-brand-green-800 via-brand-green-900 to-brand-blue-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-60 h-60 border border-white/5 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-40 -right-40 w-96 h-96 border border-white/5 rounded-full"
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-brand-yellow-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Clients Say
          </h2>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item, i) => (
            <StaggerItem key={i}>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 h-full hover:bg-white/15 transition-colors duration-300">
                <Quote className="w-8 h-8 text-brand-yellow-400/60 mb-4" />
                <p className="text-white/90 leading-relaxed mb-6 text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-brand-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">
                      {item.author}
                    </p>
                    <p className="text-white/50 text-xs">{item.location}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ─────────────────── PARTNERS ─────────────────── */
function Partners() {
  const partners = [
    { name: "Olndoilo Le Maa CBO", icon: Globe },
    { name: "Schools & Colleges", icon: School },
    { name: "Hospitals & Health Facilities", icon: Hospital },
    { name: "Hotels & Lodges", icon: Hotel },
    { name: "Government Institutions", icon: Building2 },
    { name: "NGOs & Development Partners", icon: Handshake },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-4">
          <p className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider mb-3">
            Our Network
          </p>
          <h2 className="section-title">Partners & Stakeholders</h2>
          <p className="section-subtitle mt-4">
            We collaborate with institutions, NGOs, and community partners to
            scale clean energy adoption.
          </p>
        </AnimatedSection>

        <StaggerContainer
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12"
          staggerDelay={0.08}
        >
          {partners.map((partner, i) => (
            <StaggerItem key={i}>
              <div className="bg-white rounded-2xl p-5 text-center shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-green-200 hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 mx-auto mb-3 bg-brand-green-50 rounded-xl flex items-center justify-center group-hover:bg-brand-green-100 transition-colors">
                  <partner.icon className="w-7 h-7 text-brand-green-600" />
                </div>
                <p className="text-xs md:text-sm font-medium text-gray-700 leading-tight">
                  {partner.name}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

/* ─────────────────── CTA SECTION ─────────────────── */
function CTASection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="relative bg-gradient-to-r from-brand-green-700 via-brand-green-600 to-brand-blue-700 rounded-3xl p-8 md:p-14 text-center overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />

            <div className="relative">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6"
              >
                <Flame className="w-8 h-8 text-brand-yellow-400" />
              </motion.div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Ready to Switch to Clean Fuel?
              </h2>
              <p className="text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto">
                Get a quotation or partner with us for reliable biomass supply.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-primary group">
                  Request Quotation
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="tel:+255716574730"
                  className="btn-secondary group"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─────────────────── PAGE ─────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <VisionMission />
      <ServicesPreview />
      <Testimonials />
      <Partners />
      <CTASection />
    </>
  );
}

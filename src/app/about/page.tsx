"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  TreePine,
  Leaf,
  DollarSign,
  Flame,
  Heart,
  ArrowRight,
  Users,
  Globe,
  Shield,
  Target,
} from "lucide-react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/AnimatedSection";

export default function AboutPage() {
  const reasons = [
    {
      icon: TreePine,
      title: "Forest Conservation",
      text: "Reduce dependence on charcoal and firewood",
    },
    {
      icon: DollarSign,
      title: "Cost Reduction",
      text: "Lower operational fuel costs for institutions",
    },
    {
      icon: Flame,
      title: "Cleaner Energy",
      text: "Promote cleaner cooking and industrial heating",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      text: "Support forest conservation and community initiatives",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-800 via-brand-green-900 to-brand-blue-900" />
        <div className="absolute inset-0">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-10 right-10 w-72 h-72 bg-brand-yellow-500 rounded-full blur-3xl"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6"
          >
            <Users className="w-4 h-4 text-brand-yellow-400" />
            <span className="text-white/90 text-sm font-medium">Who We Are</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Powering Tanzania{" "}
            <span className="text-brand-yellow-400">Sustainably</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
          >
            We turn waste biomass into affordable, reliable energy.
          </motion.p>
        </div>
      </section>

      {/* About Content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl shadow-brand-green-900/10">
                  <Image
                    src="/african-american-technician-checks-maintenance-solar-panels-group-three-black-engineers-meeting-solar-station.jpg"
                    alt="A2Z Green Energy team"
                    width={600}
                    height={450}
                    className="w-full h-[350px] md:h-[450px] object-cover"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute -bottom-5 -left-4 md:-left-8 bg-brand-green-600 text-white rounded-2xl p-5 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <Shield className="w-8 h-8 text-brand-yellow-400" />
                    <div>
                      <p className="font-bold text-lg">100%</p>
                      <p className="text-white/80 text-xs">Tanzanian-Owned</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <p className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider mb-3">
                Our Story
              </p>
              <h2 className="section-title !mb-6">
                Transforming Waste Into Energy
              </h2>
              <p className="text-gray-600 leading-relaxed text-base md:text-lg mb-6">
                A2Z Green Energy Company Limited is a renewable energy company
                based in Moshi, Kilimanjaro. We specialize in biomass briquettes
                production, sawdust drying, and industrial boiler fuel
                supply—supporting institutions and industries with cleaner
                alternatives to charcoal and firewood.
              </p>
              <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                Founded in September 2024, we are committed to making clean
                energy accessible and affordable for organizations across
                Tanzania.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="section-padding bg-brand-green-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="text-brand-green-600 font-semibold text-sm uppercase tracking-wider mb-3">
              Our Purpose
            </p>
            <h2 className="section-title">Why We Exist</h2>
          </AnimatedSection>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((reason, i) => (
              <StaggerItem key={i}>
                <div className="card text-center h-full group">
                  <div className="w-14 h-14 bg-brand-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-brand-green-200 transition-all duration-300">
                    <reason.icon className="w-7 h-7 text-brand-green-600" />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {reason.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Environmental & Social Impact */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <p className="text-brand-blue-600 font-semibold text-sm uppercase tracking-wider mb-3">
                Making A Difference
              </p>
              <h2 className="section-title !mb-6">
                Environmental & Social Impact
              </h2>
              <p className="text-gray-600 leading-relaxed text-base md:text-lg mb-6">
                In collaboration with{" "}
                <strong className="text-brand-green-700">
                  Olndoilo Le Maa Community Based Organization
                </strong>
                , we support tree planting, environmental education, and clean
                cooking transition initiatives that reduce deforestation and
                encourage sustainable land use.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: TreePine, label: "Tree Planting" },
                  { icon: Globe, label: "Environmental Education" },
                  { icon: Flame, label: "Clean Cooking" },
                  { icon: Target, label: "Sustainable Land Use" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-center gap-3 p-3 bg-brand-blue-50 rounded-xl"
                  >
                    <item.icon className="w-5 h-5 text-brand-blue-600 shrink-0" />
                    <span className="text-sm font-medium text-gray-700">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-brand-green-900/10">
                <Image
                  src="/small-tree-with-saving-coins-beside.jpg"
                  alt="Environmental impact"
                  width={600}
                  height={450}
                  className="w-full h-[350px] md:h-[450px] object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-green-50">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="section-title !mb-4">
              Join Us in Building a Greener Tanzania
            </h2>
            <p className="text-gray-600 text-base md:text-lg mb-8">
              Partner with A2Z Green Energy for reliable, sustainable biomass
              fuel supply.
            </p>
            <Link href="/contact" className="btn-primary group">
              Get In Touch
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}

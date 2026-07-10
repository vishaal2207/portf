"use client";

import { motion } from "framer-motion";
import { aboutHighlights } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-shell space-y-14">
        <SectionHeading
          eyebrow="About"
          title="A builder’s mindset with a calm, premium execution style."
          description="I bring together backend logic, polished interfaces, and a disciplined engineering mindset to build products that feel modern, reliable, and easy to use."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {aboutHighlights.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card className="h-full p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-blue-300/80">0{index + 1}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{item}</h3>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  Every project I build is guided by clean architecture, strong problem-solving, and a focus on details that matter to users and teams.
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="glass-card rounded-[2rem] p-7 sm:p-8"
        >
          <p className="text-base leading-8 text-white/74 sm:text-lg">
            I am especially drawn to software engineering because it blends structure, creativity, and impact. I value continuous learning and invest time in building practical applications that solve real problems. My interests span cloud computing, backend systems, and AI, and I approach each project with a strong problem-solving mindset and a commitment to shipping thoughtful, maintainable software.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

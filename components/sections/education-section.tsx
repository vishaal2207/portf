"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

export function EducationSection() {
  return (
    <section id="education" className="section-padding relative">
      <div className="section-shell space-y-14">
        <SectionHeading
          eyebrow="Education"
          title="A timeline that reflects both discipline and momentum."
          description="My academic path is grounded in mechanical engineering while I continue deepening my software engineering profile through projects and systems thinking."
        />

        <div className="relative pl-6 sm:pl-10">
          <div className="absolute left-2 top-0 h-full w-px bg-gradient-to-b from-blue-400 via-white/20 to-transparent sm:left-4" />
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute left-0 top-8 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.7)] sm:left-2">
              <GraduationCap className="h-3.5 w-3.5 text-white" />
            </div>
            <Card className="ml-4 p-7 sm:ml-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-blue-300/80">Bachelor of Engineering</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{education.field}</h3>
                  <p className="mt-2 text-white/68">{education.institution}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
                  Graduation Year: <span className="text-white">{education.graduationYear}</span>
                  <br />
                  CGPA: <span className="text-white">{education.cgpa}</span>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-white/68">
                Building a strong engineering foundation while translating technical curiosity into practical software projects has shaped my approach to learning, problem-solving, and execution.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

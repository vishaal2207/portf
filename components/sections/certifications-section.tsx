"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Plus } from "lucide-react";
import { certifications } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="section-shell space-y-14">
        <SectionHeading
          eyebrow="Certifications"
          title="A polished space for the credentials you want to showcase next."
          description="These cards are intentionally ready for future certifications so you can extend the portfolio without changing the layout."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certification, index) => (
            <motion.div
              key={certification.title + index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <Card className="h-full p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/50">
                    {certification.status}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{certification.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/66">{certification.description}</p>
                <div className="mt-6 flex items-center gap-2 text-sm text-blue-300">
                  <Plus className="h-4 w-4" />
                  Ready for your next credential.
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievements } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="section-shell space-y-14">
        <SectionHeading
          eyebrow="Achievements"
          title="Evidence of consistent delivery and long-term learning."
          description="A concise snapshot of the outcomes and habits that define how I work."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <Card className="h-full p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  <Trophy className="h-5 w-5" />
                </div>
                <p className="mt-5 text-lg font-semibold text-white">{achievement}</p>
                <p className="mt-3 text-sm leading-7 text-white/66">
                  Built through project work, problem solving, and a steady focus on improving craft and execution quality.
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

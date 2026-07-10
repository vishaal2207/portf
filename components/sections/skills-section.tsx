"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="section-shell space-y-14">
        <SectionHeading
          eyebrow="Skills"
          title="A focused toolkit across software, data, and hardware thinking."
          description="The stack below reflects the systems, interfaces, and tools I use to build practical projects with a professional finish."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <Card className="h-full p-6">
                <p className="text-sm uppercase tracking-[0.22em] text-blue-300/75">{category.title}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/6 px-3 py-2 text-sm text-white/78 transition-transform duration-300 hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-blue-500/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

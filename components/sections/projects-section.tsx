"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useMemo, useState } from "react";
import { projectFilters, projects } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectFilter } from "@/components/shared/project-filter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function projectMatchesFilter(filter: string, category: string, title: string, tech: string[], tags: string[]) {
  if (filter === "All") {
    return true;
  }

  const normalizedFilter = filter.toLowerCase();
  const terms = [category, title, ...tech, ...tags].map((value) => value.toLowerCase());
  return terms.some((term) => term.includes(normalizedFilter));
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProjects = useMemo(
    () => projects.filter((project) => projectMatchesFilter(activeFilter, project.category, project.title, project.tech, project.tags)),
    [activeFilter],
  );

  return (
    <section id="projects" className="section-padding relative">
      <div className="section-shell space-y-14">
        <SectionHeading
          eyebrow="Projects"
          title="Shipping real applications with practical features and strong polish."
          description="These projects highlight full-stack engineering, AI workflows, and secure backend systems built to solve concrete problems."
        />

        <ProjectFilter filters={projectFilters} active={activeFilter} onChange={setActiveFilter} />

        <div className="grid gap-7 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group"
            >
              <Card className="flex h-full flex-col overflow-hidden">
                <div className="relative h-56 overflow-hidden border-b border-white/10">
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/25 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/75 backdrop-blur-xl">
                    {project.category}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/68">{project.description}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs text-white/72">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/42">Features</p>
                    <ul className="grid gap-2 text-sm text-white/70 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild variant="default" size="sm" className="rounded-full">
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                    {project.live ? (
                      <Button asChild variant="glass" size="sm" className="rounded-full">
                        <a href={project.live} target="_blank" rel="noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

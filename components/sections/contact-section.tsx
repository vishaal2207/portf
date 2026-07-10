"use client";

import { Github, Mail, MapPin, Phone, Linkedin, Code2 } from "lucide-react";
import { motion } from "framer-motion";
import { contactLinks } from "@/lib/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactForm } from "@/components/shared/contact-form";
import { Card } from "@/components/ui/card";

export function ContactSection() {
  return (
    <section id="contact" className="section-padding relative pb-28">
      <div className="section-shell space-y-14">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s connect."
          description="I&apos;m always open to internships, software engineering opportunities, collaborations, and exciting projects."
        />

        <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactLinks.map((link) => {
                const Icon =
                  link.label === "Phone"
                    ? Phone
                    : link.label === "Email"
                      ? Mail
                      : link.label === "LinkedIn"
                        ? Linkedin
                        : link.label === "GitHub"
                          ? Github
                          : Code2;

                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.label === "Phone" || link.label === "Email" ? undefined : "_blank"}
                    rel={link.label === "Phone" || link.label === "Email" ? undefined : "noreferrer"}
                    whileHover={{ y: -4 }}
                    className="glass-card flex items-start gap-4 rounded-3xl p-5 transition-all duration-300 hover:border-white/20"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/42">{link.label}</p>
                      <p className="mt-2 break-all text-sm font-medium text-white/78">{link.value}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            <Card className="p-6">
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="h-5 w-5 text-blue-300" />
                <span>Open to remote, hybrid, and on-site opportunities.</span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  ["Response", "Quick and professional"],
                  ["Focus", "Internships and product teams"],
                  ["Collaboration", "Engineering and AI"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/42">{label}</p>
                    <p className="mt-2 text-sm text-white/70">{value}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.24em] text-blue-300/80">Contact me directly</p>
              <h3 className="text-3xl font-semibold tracking-tight text-white">Let&apos;s build something that feels sharp, useful, and memorable.</h3>
              <p className="text-white/68">
                Reach out if you want to discuss internships, backend engineering, full stack builds, AI systems, or a project collaboration that needs thoughtful execution.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

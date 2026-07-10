"use client";

import Link from "next/link";
import { Download, MessageCircle, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { heroRoles } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { TypingText } from "@/components/shared/typing-text";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { HeroVisual } from "@/components/sections/hero-visual";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      <div className="section-shell section-padding relative z-10 grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-blue-300/80">
            Hello, I&apos;m
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Vishaal S
          </h1>
          <div className="mt-5 text-xl font-medium text-white/85 sm:text-2xl">
            <TypingText items={heroRoles} className="text-blue-300" />
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            I am a passionate Software Engineer with a strong interest in Java Backend Development, Full Stack Web Development, Artificial Intelligence, and scalable software solutions. I enjoy building real-world applications, solving Data Structures & Algorithms problems, and continuously learning modern technologies.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <MagneticButton>
              <Button asChild size="lg" className="rounded-full px-7">
                <a href="/resume/Vishaal_S_Resume.pdf" download>
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="glass" size="lg" className="rounded-full px-7">
                <Link href="#projects">
                  <Rocket className="h-4 w-4" />
                  View Projects
                </Link>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="outline" size="lg" className="rounded-full px-7">
                <Link href="#contact">
                  <MessageCircle className="h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
            </MagneticButton>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-white/65">
            {[
              "Java Backend",
              "Full Stack",
              "AI Systems",
              "Mechanical Engineering",
            ].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl">
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <HeroVisual />
      </div>

      <div className="absolute inset-x-0 top-0 -z-0 h-[42rem] bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import Button from "./Button";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="home" className="mx-auto flex min-h-svh w-full max-w-6xl items-center px-5 pb-16 pt-28">
      <div className="flex w-full flex-col-reverse items-center gap-14 md:flex-row md:justify-between">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="max-w-2xl text-center md:text-left"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.status}
          </motion.p>

          <motion.h1 variants={item} className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
            Hello, I’m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-4 text-xl font-semibold text-accent-light sm:text-2xl">
            {profile.role}
          </motion.p>

          <motion.p variants={item} className="mt-5 text-lg leading-relaxed text-body">
            {profile.intro}
          </motion.p>

          <motion.p variants={item} className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4" aria-hidden="true" /> {profile.location}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Button href="#projects">
              View Projects <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            {profile.resume && (
              <Button href={profile.resume} variant="ghost" download>
                <Download className="size-4" aria-hidden="true" /> Download Resume
              </Button>
            )}
            <Button href="#contact" variant="ghost">
              <Mail className="size-4" aria-hidden="true" /> Contact Me
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex justify-center gap-3 md:justify-start">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-full border border-line bg-surface p-2.5 text-muted transition hover:border-accent/60 hover:text-foreground"
            >
              <GitHubIcon />
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full border border-line bg-surface p-2.5 text-muted transition hover:border-accent/60 hover:text-foreground"
              >
                <LinkedInIcon />
              </a>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative shrink-0"
        >
          <div aria-hidden="true" className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-accent/40 to-cyan/30 blur-3xl" />
          <div className="relative rotate-2 rounded-[2.5rem] bg-gradient-to-tr from-accent to-cyan p-1 shadow-2xl shadow-accent/20 transition duration-500 hover:rotate-0">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={400}
              height={400}
              preload
              className="size-64 rounded-[2.25rem] border-4 border-background object-cover sm:size-80 lg:size-96"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

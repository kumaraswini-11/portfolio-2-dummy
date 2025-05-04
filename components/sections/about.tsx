"use client";

import {motion} from "framer-motion";

import Image from "next/image";
import {Button} from "@/components/ui/button";
import {Download, Github, Linkedin, Twitter} from "lucide-react";

export function AboutSection() {
  const containerVariants = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {opacity: 0, y: 20},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.6},
    },
  };

  return (
    <section
      id="about"
      className="bg-muted/50 py-20">
      <div className="container px-4 md:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            variants={itemVariants}
            className="space-y-6">
            <div>
              <h2 className="mb-4 text-3xl font-bold tracking-tight">About Me</h2>
              <div className="bg-primary mb-6 h-1 w-20 rounded-full"></div>
            </div>

            <p className="text-muted-foreground text-lg">
              Some journeys aren't linear — and that's where the depth comes from. I'm a full-stack
              developer who's reentered the tech space with more clarity, creativity, and obsession
              for clean, scalable software than ever before.
            </p>

            <p className="text-muted-foreground text-lg">
              I've rebuilt my skillset from the ground up — hands-on, self-taught, and driven by
              pure curiosity. My unique path has equipped me with a perspective that blends
              technical expertise with real-world problem-solving.
            </p>

            <p className="text-muted-foreground text-lg">
              Today, I bring code, creativity, and resilience to every project I touch, whether it's
              crafting pixel-perfect frontends or architecting robust backend systems.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="gap-2">
                <Download className="h-4 w-4" />
                Resume
              </Button>

              <Button
                variant="outline"
                size="icon">
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </Button>

              <Button
                variant="outline"
                size="icon">
                <Linkedin className="h-4 w-4" />
                <span className="sr-only">LinkedIn</span>
              </Button>

              <Button
                variant="outline"
                size="icon">
                <Twitter className="h-4 w-4" />
                <span className="sr-only">Twitter</span>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

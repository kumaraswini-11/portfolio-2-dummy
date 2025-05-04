"use client";

import {Github, Linkedin, Twitter, Mail, ArrowRight} from "lucide-react";
import {motion} from "motion/react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";

export const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {opacity: 0, y: 15},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.4, ease: "easeOut"},
    },
  };

  const imageVariants = {
    hidden: {scale: 0.9, opacity: 0},
    visible: {
      scale: 1,
      opacity: 1,
      transition: {duration: 0.5, ease: "easeOut"},
    },
  };

  return (
    <motion.section
      className="flex min-h-[90vh] items-center justify-center px-4 py-8 pb-0 sm:py-12 lg:py-16"
      variants={containerVariants}
      initial="hidden"
      animate="visible">
      <div className="container max-w-7xl">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:gap-16 lg:text-left xl:gap-24">
          {/* Profile Image with Enhanced Gradient Effect */}
          <motion.div
            className="relative shrink-0"
            variants={imageVariants}>
            <div className="from-primary/30 absolute -inset-1 rounded-full bg-gradient-to-r via-purple-500/30 to-indigo-500/30 opacity-75 blur-2xl lg:blur-3xl"></div>
            <div className="border-background relative h-32 w-32 overflow-hidden rounded-full border-4 shadow-xl transition-all duration-300 sm:h-40 sm:w-40 lg:h-48 lg:w-48 xl:h-56 xl:w-56">
              <div className="bg-muted h-full w-full">
                {/* Replace with your actual image */}
                <div className="text-primary/50 flex h-full items-center justify-center text-3xl font-bold lg:text-4xl">
                  RS
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Section with Enhanced Spacing */}
          <div className="flex-1 space-y-6 lg:space-y-8">
            <motion.div variants={itemVariants}>
              <Badge
                variant="secondary"
                className="bg-green-400/10 px-4 py-1.5 text-sm font-medium text-green-500 lg:text-base">
                Open to Opportunities
              </Badge>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              <span className="block">👋 Hi, I'm Ramesh Saxena</span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="from-primary mb-3 bg-gradient-to-r via-purple-500 to-indigo-600 bg-clip-text text-xl leading-normal font-semibold text-transparent sm:text-2xl lg:text-3xl xl:text-4xl">
              Building the Future, Pixel by Pixel
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-muted-foreground mx-auto max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0 lg:max-w-2xl lg:text-xl">
              Full-stack developer with 5+ years of experience creating intuitive web solutions. I
              specialize in React, Node.js, and cloud architecture to build scalable applications
              that deliver exceptional user experiences.
            </motion.p>

            {/* Social Icons and CTA Buttons */}
            <div className="flex flex-col items-center gap-6 pt-4 lg:flex-row lg:items-center lg:gap-8">
              <motion.div
                variants={itemVariants}
                className="flex justify-center gap-3">
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover:bg-primary/10 hover:text-primary rounded-full transition-colors lg:h-12 lg:w-12">
                  <Github className="h-5 w-5 lg:h-6 lg:w-6" />
                  <span className="sr-only">GitHub</span>
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover:bg-primary/10 hover:text-primary rounded-full transition-colors lg:h-12 lg:w-12">
                  <Linkedin className="h-5 w-5 lg:h-6 lg:w-6" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover:bg-primary/10 hover:text-primary rounded-full transition-colors lg:h-12 lg:w-12">
                  <Twitter className="h-5 w-5 lg:h-6 lg:w-6" />
                  <span className="sr-only">Twitter</span>
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="hover:bg-primary/10 hover:text-primary rounded-full transition-colors lg:h-12 lg:w-12">
                  <Mail className="h-5 w-5 lg:h-6 lg:w-6" />
                  <span className="sr-only">Email</span>
                </Button>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button
                  size="lg"
                  className="group gap-2 font-medium shadow-md transition-all hover:shadow-lg lg:text-lg">
                  See My Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 lg:h-5 lg:w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover:bg-secondary/80 font-medium transition-all lg:text-lg">
                  Let's Talk
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        className="absolute bottom-11 left-1/2 -translate-x-1/2 sm:bottom-36"
        animate={{y: [0, 8, 0]}}
        transition={{duration: 1.5, repeat: Infinity, ease: "easeInOut"}}>
        <Button
          variant="ghost"
          className="text-muted-foreground flex flex-col items-center gap-2"
          onClick={() => window.scrollTo({top: window.innerHeight, behavior: "smooth"})}>
          <span className="text-xs font-medium tracking-wider sm:text-sm">Explore More</span>
          <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5" />
        </Button>
      </motion.div> */}
    </motion.section>
  );
};

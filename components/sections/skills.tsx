"use client";

import {useState} from "react";
import {motion, AnimatePresence} from "framer-motion";
import {
  SiJavascript,
  SiReact,
  SiHtml5,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiDocker,
} from "react-icons/si";
import {Badge} from "@/components/ui/badge";
import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from "@/components/ui/tooltip";
import {cn} from "@/lib/utils";

interface Skill {
  name: string;
  icon: React.ComponentType<{className?: string}>;
  category: "Frontend" | "Backend" | "Tools";
  description: string;
  bgColor: string;
  textColor: string;
}

const skills: Skill[] = [
  {
    name: "JavaScript",
    icon: SiJavascript,
    category: "Frontend",
    description: "Dynamic scripting for interactive web applications.",
    bgColor: "bg-yellow-300/90",
    textColor: "text-zinc-900",
  },
  {
    name: "React",
    icon: SiReact,
    category: "Frontend",
    description: "Building reusable UI components with React.",
    bgColor: "bg-cyan-500/90",
    textColor: "text-black",
  },
  {
    name: "HTML5",
    icon: SiHtml5,
    category: "Frontend",
    description: "Semantic markup for accessible web structures.",
    bgColor: "bg-orange-500/90",
    textColor: "text-white",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    category: "Frontend",
    description: "Utility-first CSS for rapid, responsive designs.",
    bgColor: "bg-cyan-400/90",
    textColor: "text-white",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    category: "Frontend",
    description: "Typed JavaScript for scalable, maintainable code.",
    bgColor: "bg-blue-600/90",
    textColor: "text-white",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    category: "Backend",
    description: "Server-side JavaScript for efficient APIs.",
    bgColor: "bg-green-500/90",
    textColor: "text-white",
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    category: "Frontend",
    description: "Full-stack React framework with SSR and SSG.",
    bgColor: "bg-black",
    textColor: "text-white",
  },
  {
    name: "Express",
    icon: SiExpress,
    category: "Backend",
    description: "Minimal Node.js framework for robust APIs.",
    bgColor: "bg-gray-800",
    textColor: "text-white",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    category: "Backend",
    description: "NoSQL database for flexible, scalable data storage.",
    bgColor: "bg-green-700/90",
    textColor: "text-white",
  },
  {
    name: "Git",
    icon: SiGit,
    category: "Tools",
    description: "Version control for collaborative development.",
    bgColor: "bg-red-600/90",
    textColor: "text-white",
  },
  {
    name: "Docker",
    icon: SiDocker,
    category: "Tools",
    description: "Containerization for consistent deployments.",
    bgColor: "bg-blue-600/90",
    textColor: "text-white",
  },
];

const SkillBadge = ({skill, index}: {skill: Skill; index: number}) => {
  const badgeVariants = {
    hidden: {opacity: 0, scale: 0.8, rotate: -10},
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {duration: 0.4, ease: "easeOut", delay: index * 0.05},
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: {duration: 0.2, ease: "easeOut"},
    },
  };

  const Icon = skill.icon;

  return (
    <motion.div
      variants={badgeVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover">
      <Badge
        className={cn(
          "flex w-24 items-center justify-center gap-1 p-2 shadow-md",
          skill.bgColor,
          skill.textColor,
          "border-border/30 border backdrop-blur-sm"
        )}
        aria-label={`Skill: ${skill.name}`}>
        <Icon
          className="size-16"
          aria-hidden="true"
        />
        <span className="text-xs font-medium">{skill.name}</span>
      </Badge>
    </motion.div>
  );
};

export const SkillsSection = () => {
  const containerVariants = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {staggerChildren: 0.1, delayChildren: 0.2},
    },
  };

  const titleVariants = {
    hidden: {opacity: 0, y: -20},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.5, ease: "easeOut"},
    },
  };

  return (
    <motion.section
      id="skills"
      className="relative py-16 md:py-20"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{once: true, margin: "-100px"}}>
      <div className="from-background/90 via-background to-background/90 absolute inset-0 bg-gradient-to-b" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-10 text-center"
          variants={titleVariants}>
          <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="relative">
              Technical Expertise
              <span className="from-primary to-primary/60 absolute -bottom-2 left-0 h-1 w-full rounded-full bg-gradient-to-r" />
            </span>
          </h2>
          <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-lg">
            A vibrant showcase of my core technologies and tools.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <SkillBadge
              key={skill.name}
              skill={skill}
              index={index}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

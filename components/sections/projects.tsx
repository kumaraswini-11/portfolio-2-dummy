import Link from "next/link";
import {useRef} from "react";
import {motion} from "framer-motion";
import {Github, ExternalLink, ChevronRight} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardFooter, CardHeader} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {projects} from "@/lib/constants";
import {Project} from "@/lib/types";

const ProjectCard = ({project}: {project: Project; index: number}) => {
  const itemVariants = {
    hidden: {opacity: 0, y: 36, scale: 0.95},
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {duration: 0.6, ease: "easeOut"},
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{once: true}}
      className="h-full"
      aria-label={`Project card for ${project.title}`}>
      <Card className="border-border/50 bg-background/90 group flex h-full flex-col overflow-hidden pt-0 shadow-md transition duration-300 hover:shadow-xl">
        <CardHeader className="group relative w-full overflow-hidden p-0">
          <div className="relative aspect-video w-full overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 px-4 pt-3">
          <h3 className="text-foreground mb-1 text-base leading-tight font-bold sm:text-xl md:text-2xl">
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-3 min-h-[54px] text-sm leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <Badge
                key={tag}
                variant="secondary"
                className="bg-primary/10 text-primary hover:bg-primary/20 text-xs font-medium transition">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="mt-auto flex gap-4 px-4 pt-0">
          <Button
            variant="outline"
            size="sm"
            className="border-primary/70 hover:bg-primary/10 hover:border-primary flex-1 gap-2"
            asChild>
            <Link
              href={project.github!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}>
              <Github className="size-4" /> Source
            </Link>
          </Button>
          <Button
            variant="default"
            size="sm"
            className="from-primary hover:to-primary/90 flex-1 gap-2 rounded-lg bg-gradient-to-r to-purple-600 shadow-sm"
            asChild>
            <Link
              href={project.live!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live demo`}>
              <ExternalLink className="size-4" /> Live
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const containerVariants = {
    hidden: {opacity: 0, y: 40},
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.13,
        delayChildren: 0.25,
        ease: "easeOut",
      },
    },
  };

  const titleVariants = {
    hidden: {opacity: 0, y: -30},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.6, ease: "easeOut"},
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      id="projects"
      className="relative py-8 md:py-12"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{once: true, margin: "-100px"}}
      aria-label="Featured projects section">
      <div className="from-background/90 via-background/80 to-background/95 absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b shadow-inner" />
      <motion.div
        className="mx-auto mb-10 max-w-3xl space-y-1.5 text-center"
        variants={titleVariants}>
        <h2 className="inline-block bg-clip-text text-3xl leading-tight font-bold tracking-wide sm:text-4xl md:text-5xl">
          Featured Projects
          <span className="mx-auto mt-2 block h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-700 md:w-24" />
        </h2>
        <p className="text-muted-foreground mx-auto max-w-2xl text-base font-medium sm:text-lg">
          Explore a curated selection of my work, showcasing innovative solutions and technical
          expertise.
        </p>
      </motion.div>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </div>
      <motion.div
        className="mt-12 text-center"
        initial={{opacity: 0, y: 25}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 0.6, delay: 0.3}}>
        <Button
          variant="outline"
          size="lg"
          className="group border-primary/70 hover:bg-primary/10 hover:border-primary px-8 py-3 font-semibold tracking-wide shadow transition-all"
          asChild>
          <Link
            href="/projects"
            aria-label="View all projects">
            View All Projects
            <ChevronRight className="ml-2 inline-block size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </motion.div>
    </motion.section>
  );
};

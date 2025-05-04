// components/SkillsSection.tsx

import {motion} from "framer-motion";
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

const skills = [
  {name: "JavaScript", icon: SiJavascript, bgColor: "bg-yellow-500", textColor: "text-black"},
  {name: "React", icon: SiReact, bgColor: "bg-cyan-500", textColor: "text-black"},
  {name: "HTML5", icon: SiHtml5, bgColor: "bg-orange-500", textColor: "text-white"},
  {name: "Tailwind CSS", icon: SiTailwindcss, bgColor: "bg-cyan-400", textColor: "text-white"},
  {name: "TypeScript", icon: SiTypescript, bgColor: "bg-blue-600", textColor: "text-white"},
  {name: "Node.js", icon: SiNodedotjs, bgColor: "bg-green-500", textColor: "text-white"},
  {name: "Next.js", icon: SiNextdotjs, bgColor: "bg-black", textColor: "text-white"},
  {name: "Express", icon: SiExpress, bgColor: "bg-gray-800", textColor: "text-white"},
  {name: "MongoDB", icon: SiMongodb, bgColor: "bg-green-700", textColor: "text-white"},
  {name: "Git", icon: SiGit, bgColor: "bg-red-600", textColor: "text-white"},
  {name: "Docker", icon: SiDocker, bgColor: "bg-blue-600", textColor: "text-white"},
];

export const SkillsSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-8 text-center text-3xl font-bold">Skills</h2>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {skills.map(({name, icon: Icon, bgColor, textColor}) => (
          <motion.div
            key={name}
            whileHover={{scale: 1.05}}
            whileTap={{scale: 0.95}}
            transition={{duration: 0.2}}
            className={`flex items-center justify-center rounded-full p-4 shadow-md ${bgColor} ${textColor}`}>
            <Icon
              className="h-8 w-8"
              aria-label={name}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

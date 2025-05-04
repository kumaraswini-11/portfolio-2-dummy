import {cn} from "@/lib/utils";
import {motion} from "motion/react";
import {ThemeToggle} from "../theme-toggle";

export const HeaderSection: React.FC = () => {
  return (
    <motion.header
      initial={{y: -100}}
      animate={{y: 0}}
      transition={{type: "spring", stiffness: 100, damping: 20}}
      className={cn(
        "maxw-7xl fixed top-0 right-0 left-0 z-50 px-4 py-3 transition-all duration-300",
        "bg-transparent"
      )}>
      <div className="mx-auto flex items-center justify-end">
        <ThemeToggle />
      </div>
    </motion.header>
  );
};

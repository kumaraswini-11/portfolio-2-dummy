import {Project} from "./types";

export const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description:
      "A full-stack e-commerce application with product management, shopping cart, and payment processing.",
    image:
      "https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "Full Stack",
    tags: ["React", "Node.js", "MongoDB", "Stripe API"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A productivity app with drag-and-drop task management, team collaboration, and real-time updates.",
    image:
      "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "Web App",
    tags: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "An interactive weather app with location detection, forecasts, and historical data visualization.",
    image:
      "https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "Web App",
    tags: ["React", "Weather API", "Chart.js", "Styled Components"],
    github: "https://github.com",
    live: "https://example.com",
  },
  // {
  //   id: 4,
  //   title: "Recipe Finder App",
  //   description:
  //     "A web application to search and filter recipes by ingredients, dietary restrictions, and cooking time.",
  //   image:
  //     "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   category: "Mobile App",
  //   tags: ["JavaScript", "API Integration", "Responsive Design"],
  //   github: "https://github.com",
  //   live: "https://example.com",
  // },
  // {
  //   id: 5,
  //   title: "Personal Finance Tracker",
  //   description:
  //     "A comprehensive finance tracking app with budget planning, expense categorization, and visual reports.",
  //   image:
  //     "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   category: "Web App",
  //   tags: ["React", "D3.js", "Firebase", "Material UI"],
  //   github: "https://github.com",
  //   live: "https://example.com",
  // },
  // {
  //   id: 6,
  //   title: "AI Content Generator",
  //   description:
  //     "An AI-powered application that generates marketing content, blog posts, and social media captions.",
  //   image:
  //     "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   category: "AI/ML",
  //   tags: ["Python", "TensorFlow", "GPT-3", "Flask"],
  //   github: "https://github.com",
  //   live: "https://example.com",
  // },
];

export const categories = Array.from(new Set(projects.map(project => project.category)));

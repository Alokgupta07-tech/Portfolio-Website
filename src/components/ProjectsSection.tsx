import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Sparkles, Grid3X3, Heart, Users, Video, Leaf, Cloud, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import canvasEditSuite from "@/assets/canvas-edit-suite.png";
import agriwise from "@/assets/agriwise.png";
import nebulaXWhiteboard from "@/assets/nebula-x-whiteboard.png";
import speakable from "@/assets/speakable.png";
import nodecraft from "@/assets/nodecraft.png";
import naturecart from "@/assets/naturecart.png";

const projects = [
  {
    title: "SpeakAble",
    description: "An accessibility platform that converts sign language gestures to speech using AI, helping bridge communication gaps for the hearing impaired.",
    tech: ["Python", "TensorFlow", "React", "Node.js"],
    category: "Social Impact",
    featured: true,
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    github: "https://github.com/Alokgupta07-tech/SpeakAble-Website.git",
    live: "https://speak-able-website.vercel.app/",
    image: speakable,
  },
  {
    title: "NEBULA-X WhiteBoard",
    description: "Real-time collaborative whiteboard with infinite canvas, smart connectors, and stunning visual effects. Built for teams that think big.",
    tech: ["React", "TypeScript", "Canvas API", "Real-time Sync"],
    category: "Collaboration",
    gradient: "from-purple-600 via-violet-500 to-pink-500",
    github: "https://github.com/Alokgupta07-tech/NEBULA-X--WhiteBoard.git",
    live: "https://nebula-x-white-board.vercel.app/",
    image: nebulaXWhiteboard,
  },
  {
    title: "Canvas Edit Suite",
    description: "A professional browser-based video editing application with timeline, media bin, effects, and real-time preview capabilities.",
    tech: ["React", "TypeScript", "Canvas API", "Tailwind CSS"],
    category: "Media Tools",
    gradient: "from-cyan-500 via-blue-500 to-purple-500",
    github: "https://github.com/Alokgupta07-tech/canvas-edit-suite.git",
    live: "https://canvas-edit-suite.vercel.app/",
    image: canvasEditSuite,
  },
  {
    title: "AgriWise",
    description: "AI-powered farming platform providing personalized crop advice with soil, weather & market data, featuring voice support for farmers.",
    tech: ["React", "TypeScript", "AI/ML", "Tailwind CSS"],
    category: "AgriTech",
    gradient: "from-emerald-500 via-green-500 to-lime-500",
    github: "https://github.com/Alokgupta07-tech/agriwisewebsite-hackthon-project.git",
    live: "https://agriwisewebsite.vercel.app/#who-we-are",
    image: agriwise,
  },
  {
    title: "NodeCraft",
    description: "Production-ready visual workflow automation platform with drag-and-drop node editor, 8+ pre-built node types, and step-by-step execution simulation.",
    tech: ["React", "TypeScript", "Workflow Engine", "DAG Validation"],
    category: "Utility",
    gradient: "from-sky-500 via-blue-500 to-indigo-500",
    github: "https://github.com/Alokgupta07-tech/NodeCraft.git",
    live: "https://node-craft-eta.vercel.app/",
    image: nodecraft,
  },
  {
    title: "NatureCart Website",
    description: "An eco-friendly e-commerce platform promoting sustainable products with a nature-inspired design.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    category: "E-Commerce",
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    image: naturecart,
  },
];

const categories = [
  { id: "All", label: "All Projects", icon: Grid3X3 },
  { id: "Social Impact", label: "Social Impact", icon: Heart },
  { id: "Collaboration", label: "Collaboration", icon: Users },
  { id: "Media Tools", label: "Media Tools", icon: Video },
  { id: "AgriTech", label: "AgriTech", icon: Leaf },
  { id: "Utility", label: "Utility", icon: Cloud },
  { id: "E-Commerce", label: "E-Commerce", icon: ShoppingCart },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6 },
  },
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-background relative overflow-hidden">
      {/* Static background blurs */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="gradient-text font-semibold text-sm uppercase tracking-wider inline-flex items-center gap-2">
            <Sparkles size={16} className="text-primary" />
            My Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-foreground/60 mt-4 max-w-2xl mx-auto">
            A collection of projects that showcase my skills in building real-world applications
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category.id
                      ? "bg-primary text-primary-foreground shadow-lg scale-105"
                      : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  <IconComponent size={16} />
                  {category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          key={activeCategory}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className={`group ${project.featured ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="bg-card rounded-3xl overflow-hidden shadow-md h-full lift-3d border border-transparent hover:border-primary/10">
                {/* Project Header with gradient or image */}
                <div className={`h-48 ${project.image ? '' : `bg-gradient-to-br ${project.gradient}`} relative overflow-hidden`}>
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : null}
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                  
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </div>
                  
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium px-3 py-1.5 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-card/90 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                        <Sparkles size={12} />
                        Award Winner
                      </span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-display font-semibold text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-md hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 hover:scale-105 transition-transform duration-200"
                      onClick={() => project.github && window.open(project.github, '_blank')}
                    >
                      <Github size={16} />
                      GitHub
                    </Button>
                    <Button 
                      variant="default" 
                      size="sm" 
                      className="flex-1 hover:scale-105 transition-transform duration-200"
                      onClick={() => project.live && window.open(project.live, '_blank')}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;

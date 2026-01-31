import { motion } from "framer-motion";
import { Trophy, BadgeCheck, Star, Cloud, Brain, Code, Users, Briefcase } from "lucide-react";
import { useState } from "react";

type Category = "All" | "Cloud" | "AI" | "Development" | "Leadership" | "Cybersecurity";

const categories: { name: Category; icon: React.ElementType }[] = [
  { name: "All", icon: BadgeCheck },
  { name: "Cloud", icon: Cloud },
  { name: "AI", icon: Brain },
  { name: "Development", icon: Code },
  { name: "Leadership", icon: Users },
  { name: "Cybersecurity", icon: Briefcase },
];

const achievements = [
  {
    icon: Trophy,
    title: "Best Social Impact Award",
    event: "My1stHack Hackathon",
    organization: "SRM University-AP",
    description: "Awarded for developing an AI-based Sign Language to Speech platform",
    year: "Oct 2025",
    featured: true,
  },
];

const certifications: { name: string; provider: string; icon: React.ElementType; category: Category }[] = [
  { name: "Campus Ambassador – eDC, IIT Delhi", provider: "IIT Delhi", icon: BadgeCheck, category: "Leadership" },
  { name: "Campus Ambassador – E-Cell, IIT Kanpur (2025-26)", provider: "IIT Kanpur", icon: BadgeCheck, category: "Leadership" },
  { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", provider: "Oracle", icon: BadgeCheck, category: "Cloud" },
  { name: "AI Agents Intensive Course", provider: "Google", icon: BadgeCheck, category: "AI" },
  { name: "Software Engineer Intern Certificate", provider: "HackerRank", icon: BadgeCheck, category: "Development" },
  { name: "AWS Solutions Architecture Job Simulation", provider: "Forage", icon: BadgeCheck, category: "Cloud" },
  { name: "Deloitte Australia Cyber Job Simulation", provider: "Forage", icon: BadgeCheck, category: "Cybersecurity" },
  { name: "Python Coder Badge", provider: "Kaggle", icon: BadgeCheck, category: "Development" },
  { name: "GitGrade Hackathon – Participation", provider: "Unstop", icon: BadgeCheck, category: "Development" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3 },
  },
};

const AchievementsSection = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredCertifications = certifications.filter(
    (cert) => activeCategory === "All" || cert.category === activeCategory
  );

  return (
    <section id="achievements" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="gradient-text font-semibold text-sm uppercase tracking-wider">
            Recognition
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground">
            Achievements & Certifications
          </h2>
          <p className="text-foreground/60 mt-4 max-w-2xl mx-auto">
            Milestones and certifications that mark my journey in tech
          </p>
        </motion.div>

        {/* Featured Achievement */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl p-8 md:p-10 shadow-lg relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 gradient-hero opacity-20 blur-3xl" />
              <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
                <motion.div
                  className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shrink-0"
                  initial={{ rotate: -10, scale: 0.8 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <Trophy className="text-primary-foreground" size={36} />
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display font-bold text-2xl text-foreground">
                      {achievement.title}
                    </h3>
                    <Star className="text-yellow-500 fill-yellow-500" size={20} />
                  </div>
                  <p className="text-primary font-semibold">{achievement.event}</p>
                  <p className="text-foreground/60 text-sm">{achievement.organization}</p>
                  <p className="text-foreground/70 mt-3">{achievement.description}</p>
                </div>
                <div className="text-4xl font-display font-bold text-primary/20">
                  {achievement.year}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Certifications Grid */}
        <div>
          <motion.h3
            className="font-display font-semibold text-2xl mb-6 text-center text-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Certifications
          </motion.h3>

          {/* Filter Tabs */}
          <motion.div
            className="flex flex-wrap justify-center gap-2 mb-8"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.name
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card hover:bg-muted text-foreground/70 hover:text-foreground"
                }`}
              >
                <cat.icon size={16} />
                {cat.name}
              </button>
            ))}
          </motion.div>

          <motion.div
            key={activeCategory}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredCertifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                variants={itemVariants}
                className="bg-card rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <cert.icon className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">{cert.name}</h4>
                  <p className="text-muted-foreground text-xs">{cert.provider}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredCertifications.length === 0 && (
            <motion.p
              className="text-center text-muted-foreground py-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No certifications in this category yet.
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;

import { motion } from "framer-motion";
import { Code, Globe, Database, Wrench, Brain, MessageSquare, Users, Sparkles, Zap } from "lucide-react";

const technicalSkills = [
  {
    category: "Programming",
    icon: Code,
    skills: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
    color: "from-violet-500 to-purple-600",
  },
  {
    category: "Web Development",
    icon: Globe,
    skills: ["HTML", "CSS", "React", "Node.js", "Tailwind CSS"],
    color: "from-blue-500 to-cyan-600",
  },
  {
    category: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Figma", "Postman"],
    color: "from-amber-500 to-orange-600",
  },
  {
    category: "Concepts",
    icon: Database,
    skills: ["OOPs", "Data Structures", "APIs", "Responsive Design"],
    color: "from-emerald-500 to-green-600",
  },
];

const softSkills = [
  { name: "Problem Solving", icon: Brain, level: 95 },
  { name: "Communication", icon: MessageSquare, level: 90 },
  { name: "Teamwork", icon: Users, level: 92 },
  { name: "Innovation", icon: Sparkles, level: 88 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6 },
  },
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating elements */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-primary/20 rounded-full"
          style={{
            left: `${10 + i * 20}%`,
            top: `${20 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, 20, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="gradient-text font-semibold text-sm uppercase tracking-wider inline-flex items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Zap size={16} className="text-primary" />
            My Expertise
          </motion.span>
          <motion.h2
            className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            Skills & <span className="gradient-text">Technologies</span>
          </motion.h2>
          <motion.p
            className="text-foreground/60 mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            A comprehensive toolkit that enables me to build modern, scalable, and user-friendly applications
          </motion.p>
        </motion.div>

        {/* Technical Skills */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {technicalSkills.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="bg-card rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-500 h-full relative overflow-hidden card-shine">
                {/* Gradient background on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                
                <motion.div
                  className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center mb-4 relative z-10"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <category.icon className="text-primary-foreground" size={22} />
                </motion.div>
                <h3 className="font-display font-semibold text-lg mb-4 text-foreground relative z-10">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      className="text-xs bg-muted text-muted-foreground px-3 py-1.5 rounded-lg font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * skillIndex }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          className="bg-card rounded-3xl p-8 shadow-md relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 gradient-hero opacity-10 blur-3xl" />
          
          <h3 className="font-display font-semibold text-2xl mb-8 text-center text-foreground relative z-10">
            Soft Skills
          </h3>
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {softSkills.map((skill, index) => (
              <motion.div
                key={index}
                className="text-center group"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <skill.icon className="text-primary" size={28} />
                </motion.div>
                <h4 className="font-semibold text-foreground mb-3">{skill.name}</h4>
                <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                  <motion.div
                    className="h-full gradient-primary rounded-full relative"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                    viewport={{ once: true }}
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 shimmer"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 1.5 }}
                      viewport={{ once: true }}
                    />
                  </motion.div>
                </div>
                <motion.span
                  className="text-sm text-primary font-semibold mt-2 inline-block"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  viewport={{ once: true }}
                >
                  {skill.level}%
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;

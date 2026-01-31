import { motion } from "framer-motion";
import { Code2, Lightbulb, Rocket, Users, Zap } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Clean Code", color: "from-violet-500 to-purple-600" },
  { icon: Lightbulb, label: "Creative Solutions", color: "from-amber-500 to-orange-600" },
  { icon: Rocket, label: "Fast Delivery", color: "from-blue-500 to-cyan-600" },
  { icon: Users, label: "Team Player", color: "from-emerald-500 to-green-600" },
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
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6 },
  },
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Animated background decorations */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 30, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          y: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary/30 rounded-full"
          style={{
            left: `${20 + i * 20}%`,
            top: `${30 + (i % 2) * 40}%`,
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Stats/Highlights */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="bg-card rounded-3xl p-8 shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden card-shine">
                  {/* Gradient overlay on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  />
                  
                  <motion.div
                    className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-4 relative z-10"
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <item.icon className="text-primary-foreground" size={24} />
                  </motion.div>
                  <h3 className="font-display font-semibold text-lg text-foreground relative z-10">
                    {item.label}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right - About Text */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div>
              <motion.span
                className="gradient-text font-semibold text-sm uppercase tracking-wider inline-flex items-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Zap size={16} className="text-primary" />
                About Me
              </motion.span>
              <motion.h2
                className="font-display text-4xl md:text-5xl font-bold mt-3 text-foreground"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true }}
              >
                Passionate Developer Building the{" "}
                <span className="gradient-text">Future</span>
              </motion.h2>
            </div>

            <motion.div
              className="space-y-4 text-foreground/70 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <p>
                I'm currently working as an <span className="text-primary font-semibold">Advance Frontend Engineer</span> at <span className="text-primary font-semibold">Console.Success</span>, where I'm building modern, scalable web applications. As a Computer Science Engineering student, I combine academic knowledge with real-world industry experience.
              </p>
              <p>
                From winning hackathons to building AI-powered accessibility tools, I thrive on challenges that push the boundaries of what's possible. I believe in writing clean, maintainable code and creating experiences that users love.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or mentoring fellow developers. Let's build something amazing together!
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(124, 58, 237, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Connect
              </motion.a>
              <motion.a
                href="/Alok_Kumar_Resume.pdf"
                download="Alok_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-border text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-muted transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

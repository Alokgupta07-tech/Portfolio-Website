import { motion } from "framer-motion";
import { Github, AppWindow, Atom, Phone, Code2 } from "lucide-react";
import { Button } from "./ui/button";
import SocialLinks from "./SocialLinks";
import profilePhoto from "@/assets/profile-photo.png";


const floatingIcons = [
  { icon: Github, delay: 0, x: -5, y: 15 },
  { icon: AppWindow, delay: 0.2, x: -12, y: 35 },
  { icon: Atom, delay: 0.4, x: -8, y: 55 },
  { icon: Code2, delay: 0.6, x: -15, y: 5 },
];

const HeroSection = () => {
  return (
    <section
      id="home"
      className="min-h-screen gradient-hero relative overflow-hidden flex items-center"
    >
      {/* Background elements */}
      <div className="absolute inset-0 gradient-mesh opacity-60" />
      
      {/* Static orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/30 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm">
                👋 Welcome to my portfolio
              </span>
              
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground">
                <span className="block">Hi, I'm</span>
                <span className="gradient-text block">Alok Kumar</span>
              </h1>
            </motion.div>

            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <p className="text-lg md:text-xl text-foreground/70 max-w-md">
                Advance Frontend Engineer @ <span className="text-primary font-semibold">Console.Success</span>
              </p>
              <p className="text-base text-foreground/60 max-w-md">
                CSE Student | Hackathon Winner | Building the Future
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <Button variant="hero" size="xl" asChild className="pulse-glow">
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <a href="#projects">View Projects</a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <SocialLinks className="pt-8" />
            </motion.div>
          </div>

          {/* Right Content - Hero Image with 3D effect */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {/* Floating Icons with 3D */}
            {floatingIcons.map((item, index) => (
              <motion.div
                key={index}
                className="absolute hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl shadow-lg bg-card/90 backdrop-blur-sm z-10 lift-3d"
                style={{ right: `${item.x}%`, top: `${item.y}%` }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + item.delay, duration: 0.4 }}
              >
                <item.icon size={24} className="text-primary" />
              </motion.div>
            ))}

            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-secondary/30 rounded-3xl blur-2xl scale-95" />

            {/* Main Image with 3D tilt */}
            <div className="relative img-3d">
              <img
                src={profilePhoto}
                alt="Alok Kumar - Developer"
                width={512}
                height={512}
                fetchPriority="high"
                className="w-full max-w-lg mx-auto rounded-3xl object-cover shadow-2xl"
              />

              {/* Info Card with 3D lift */}
              <motion.div
                className="absolute bottom-8 right-0 lg:-right-8 glass rounded-2xl p-6 max-w-xs shadow-lg lift-3d border-glow"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-0.5 bg-primary rounded-full" />
                  <span className="text-gradient-animate font-semibold">Web Developer</span>
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Passionate about creating stunning websites and solving real-world problems through code.
                </p>
                <div className="flex items-center gap-2 mt-4 text-sm text-foreground/80">
                  <Phone size={16} className="text-primary" />
                  <span>+91 8809443332</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Abstract Background Element */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] mix-blend-screen" />
        <img 
          src={`${import.meta.env.BASE_URL}images/abstract-mesh.png`} 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="font-mono text-primary font-medium tracking-wide">
              &gt; Hello World, my name is
            </span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-4"
          >
            Shubham Prajapati.
          </motion.h1>
          
          <motion.h2 
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-muted-foreground mb-8"
          >
            DevOps Engineer &<br />Backend Developer.
          </motion.h2>
          
          <motion.div variants={itemVariants} className="mb-10 max-w-xl">
            <p className="text-lg text-muted-foreground leading-relaxed font-mono">
              <span className="text-primary">AWS Certified</span> | Building scalable, secure, and highly available cloud infrastructure. bridging the gap between development and operations.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
            <a 
              href="#projects"
              className="px-8 py-4 bg-primary text-primary-foreground font-mono font-bold rounded-lg hover:bg-primary/90 hover:scale-105 hover:shadow-[0_0_20px_rgba(20,200,160,0.4)] transition-all duration-300 flex items-center gap-2 group"
            >
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="flex items-center gap-4 ml-4">
              <a href="https://github.com/ShubhamP100/" target="_blank" rel="noreferrer" className="p-3 bg-card border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300">
                <Github className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/shubham-prajapati" target="_blank" rel="noreferrer" className="p-3 bg-card border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300">
                <Linkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="mailto:sp8577813@gmail.com" className="p-3 bg-card border border-border rounded-lg text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300">
                <Mail className="w-5 h-5" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

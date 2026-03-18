import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 relative text-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-primary mb-4">06. What's Next?</p>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Get In Touch</h2>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities in DevOps and Backend development. Whether you have a question, an open role, or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <a
              href="mailto:sp8577813@gmail.com"
              className="px-8 py-4 bg-primary text-primary-foreground font-mono font-bold rounded-lg hover:bg-primary/90 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center hover:shadow-[0_0_20px_rgba(20,200,160,0.4)]"
            >
              <Mail className="w-5 h-5" />
              Say Hello
            </a>
            
            <a
              href="tel:+917043968076"
              className="px-8 py-4 bg-transparent border border-border text-foreground font-mono font-bold rounded-lg hover:border-primary hover:text-primary transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5" />
              +91 7043968076
            </a>
          </div>

          {/* Social Links Big */}
          <div className="flex justify-center gap-8">
            <a 
              href="https://github.com/ShubhamP100/" 
              target="_blank" 
              rel="noreferrer"
              className="group flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="p-4 rounded-full bg-card border border-border group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(20,200,160,0.2)] transition-all">
                <Github className="w-6 h-6" />
              </div>
              <span className="font-mono text-sm">GitHub</span>
            </a>
            
            <a 
              href="https://www.linkedin.com/in/shubham-prajapati" 
              target="_blank" 
              rel="noreferrer"
              className="group flex flex-col items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="p-4 rounded-full bg-card border border-border group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(20,200,160,0.2)] transition-all">
                <Linkedin className="w-6 h-6" />
              </div>
              <span className="font-mono text-sm">LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

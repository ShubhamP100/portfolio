import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <span className="font-mono text-primary text-2xl font-normal">03.</span> Where I've Worked
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="relative border-l border-border/60 ml-3 md:ml-0 md:pl-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mb-12 pl-8 md:pl-0"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] md:-left-[41px] top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-slow" />
            </div>

            <div className="bg-card border border-border hover:border-primary/50 transition-colors duration-300 rounded-2xl p-6 md:p-8 shadow-lg group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    Backend Developer Intern
                  </h3>
                  <div className="text-primary font-mono mt-1 text-lg">
                    @ Grownited Limited
                  </div>
                </div>
                <div className="flex flex-col gap-2 text-sm text-muted-foreground font-mono">
                  <span className="flex items-center gap-2 bg-background px-3 py-1.5 rounded-md border border-border w-fit">
                    <Calendar className="w-4 h-4" /> Feb 2025 - June 2025
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-muted-foreground">
                <p className="font-medium text-foreground/80 border-b border-border/50 pb-4 mb-4">
                  Built NutriNest: A full-stack meal planner application utilizing Spring Boot MVC, JSP, Tailwind CSS, and MySQL.
                </p>
                
                <ul className="space-y-3">
                  {[
                    "Developed a comprehensive Admin dashboard with full CRUD operations, integrating interactive charts and graphs for deep user analytics.",
                    "Implemented DataTables to provide efficient pagination, sorting, and advanced searching capabilities for large datasets.",
                    "Automated meal-plan completion workflows with automated email triggers and notifications.",
                    "Built a dedicated Nutritionist dashboard enabling professionals to filter users, review health goals, and prepare customized meal plans."
                  ].map((point, i) => (
                    <li key={i} className="flex items-start gap-3 group/item">
                      <span className="text-primary mt-1 flex-shrink-0">▹</span>
                      <span className="group-hover/item:text-foreground/90 transition-colors leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

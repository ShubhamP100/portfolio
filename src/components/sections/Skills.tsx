import { motion } from "framer-motion";
import { Cloud, Code, Wrench, Layers, ShieldCheck } from "lucide-react";

const skillCategories = [
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="w-5 h-5" />,
    skills: ["AWS (EC2, S3, IAM, Lambda, Route53, VPC, ALB, Auto Scaling)", "Docker", "Jenkins", "Linux", "Git"],
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "group-hover:border-cyan-500/50"
  },
  {
    title: "Languages",
    icon: <Code className="w-5 h-5" />,
    skills: ["C++", "JavaScript", "SQL"],
    color: "from-yellow-500/20 to-orange-500/20",
    borderColor: "group-hover:border-yellow-500/50"
  },
  {
    title: "Frameworks",
    icon: <Layers className="w-5 h-5" />,
    skills: ["React.js", "Express.js"],
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "group-hover:border-emerald-500/50"
  },
  {
    title: "Tools & DB",
    icon: <Wrench className="w-5 h-5" />,
    skills: ["Postman", "MySQL", "MongoDB", "GitHub Actions"],
    color: "from-purple-500/20 to-indigo-500/20",
    borderColor: "group-hover:border-indigo-500/50"
  },
  {
    title: "Security & Auth",
    icon: <ShieldCheck className="w-5 h-5" />,
    skills: ["JWT (JSON Web Tokens)", "IAM Policies", "Security Groups", "Network ACLs"],
    color: "from-red-500/20 to-pink-500/20",
    borderColor: "group-hover:border-pink-500/50"
  }
];

export function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <section id="skills" className="py-24 relative bg-card/30 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <span className="font-mono text-primary text-2xl font-normal">02.</span> Technical Arsenal
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx} 
              variants={item}
              className={`group relative overflow-hidden bg-card rounded-2xl border border-border p-6 transition-all duration-300 hover:shadow-xl ${category.borderColor} hover:-translate-y-1`}
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${category.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-background border border-border text-foreground">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <ul className="space-y-3">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-2 text-muted-foreground font-mono text-sm">
                    <span className="text-primary mt-0.5 opacity-70">▹</span>
                    <span className="group-hover:text-foreground/90 transition-colors">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

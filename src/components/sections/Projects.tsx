import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, Server, GitMerge } from "lucide-react";

const projects = [
  {
    title: "VPC SecureStack",
    icon: <Server className="w-6 h-6 text-primary" />,
    description: "Designed and implemented a secure, highly available AWS Virtual Private Cloud architecture. Ensures robust network isolation and zero-downtime scalability.",
    tech: ["EC2", "VPC", "Subnets", "ALB", "Auto Scaling", "NAT Gateway"],
    points: [
      "Configured public and private subnets across multiple Availability Zones for fault tolerance.",
      "Set up a Bastion Host for secure SSH access to private instances.",
      "Integrated Application Load Balancer (ALB) with Auto Scaling Groups.",
      "Deployed NAT Gateways and stringent security groups for network isolation."
    ],
    links: {
      github: "#"
    }
  },
  {
    title: "Automated WebApp Deployment",
    icon: <GitMerge className="w-6 h-6 text-primary" />,
    description: "End-to-end CI/CD pipeline built with Jenkins for automating the deployment of a Node.js web application onto AWS infrastructure.",
    tech: ["Jenkins", "AWS EC2", "Node.js", "PM2", "Git SSH"],
    points: [
      "Integrated Jenkins pipeline with Git SCM for automated source code fetching via SSH.",
      "Automated build, test, and restart cycles using PM2 for process management.",
      "Drastically improved deployment speed and reduced manual errors via consistent CI/CD practices.",
      "Configured webhook triggers for continuous deployment upon merge to main branch."
    ],
    links: {
      github: "#"
    }
  }
];

export function Projects() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="py-24 relative bg-card/30 border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <span className="font-mono text-primary text-2xl font-normal">04.</span> Some Things I've Built
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              variants={item}
              className="group bg-card border border-border hover:border-primary/30 rounded-2xl p-8 flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-15px_rgba(20,200,160,0.2)]"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-background border border-border rounded-xl group-hover:border-primary/50 transition-colors">
                  {project.icon}
                </div>
                <div className="flex gap-4">
                  <a href={project.links.github} className="text-muted-foreground hover:text-primary transition-colors">
                    <FolderGit2 className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 line-clamp-2">
                {project.description}
              </p>

              <ul className="space-y-2 mb-8 flex-grow">
                {project.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-0.5 text-xs opacity-70">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-border/50">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs font-mono text-primary bg-primary/5 border border-primary/20 px-2.5 py-1 rounded-md">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

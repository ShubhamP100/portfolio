import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <span className="font-mono text-primary text-2xl font-normal">01.</span> About Me
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground space-y-6 text-lg leading-relaxed"
          >
            <p>
              Hello! I'm Shubham, a passionate <span className="text-primary font-medium">DevOps Engineer</span> and Backend Developer based in India. I enjoy building things that live on the internet, specifically focusing on creating robust, automated, and highly scalable cloud infrastructure.
            </p>
            <p>
              I recently graduated with a B.E. in Computer Science from GTU (2021-2025) with a CGPA of 7.4/10. My journey started with a strong foundation in backend development, which naturally led me to discover the fascinating world of DevOps and cloud architecture.
            </p>
            <p>
              I'm constantly challenging myself to learn new tools and optimize workflows. To keep my problem-solving skills sharp, I've solved over <span className="text-foreground font-medium">200+ challenges</span> on LeetCode and GeeksForGeeks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative group perspective"
          >
            {/* Terminal Window aesthetic for About info */}
            <div className="bg-[#0D1117] rounded-xl border border-border overflow-hidden shadow-2xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(20,200,160,0.15)]">
              {/* Terminal Header */}
              <div className="bg-[#161B22] border-b border-border px-4 py-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="mx-auto flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <Terminal className="w-3 h-3" /> shubham.json
                </div>
              </div>
              
              {/* Terminal Body */}
              <div className="p-6 font-mono text-sm sm:text-base text-muted-foreground overflow-x-auto">
                <pre className="leading-loose">
<span className="text-primary">const</span> <span className="text-blue-400">profile</span> = {"{"}
  <span className="text-red-400">"name"</span>: <span className="text-green-400">"Shubham Prajapati"</span>,
  <span className="text-red-400">"education"</span>: <span className="text-green-400">"B.E. Computer Science"</span>,
  <span className="text-red-400">"university"</span>: <span className="text-green-400">"GTU (2021-2025)"</span>,
  <span className="text-red-400">"cgpa"</span>: <span className="text-orange-400">7.4</span>,
  <span className="text-red-400">"interests"</span>: [
    <span className="text-green-400">"Cloud Architecture"</span>,
    <span className="text-green-400">"CI/CD Pipelines"</span>,
    <span className="text-green-400">"Backend Systems"</span>,
    <span className="text-green-400">"Problem Solving"</span>
  ],
  <span className="text-red-400">"status"</span>: <span className="text-green-400">"Open to Opportunities"</span>
{"}"};
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

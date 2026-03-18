import { motion } from "framer-motion";
import { Award, Star, Cloud, Code2 } from "lucide-react";

const certs = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    icon: <Cloud className="w-6 h-6" />,
    color: "text-orange-400",
    bgColor: "bg-orange-400/10 border-orange-400/20"
  },
  {
    title: "Oracle Cloud Infrastructure Generative AI",
    issuer: "Oracle",
    icon: <Award className="w-6 h-6" />,
    color: "text-red-400",
    bgColor: "bg-red-400/10 border-red-400/20"
  },
  {
    title: "200+ Problems Solved",
    issuer: "LeetCode & GeeksForGeeks",
    icon: <Code2 className="w-6 h-6" />,
    color: "text-green-400",
    bgColor: "bg-green-400/10 border-green-400/20"
  },
  {
    title: "5-Star Rating in Problem Solving",
    issuer: "GeeksForGeeks Campus",
    icon: <Star className="w-6 h-6" />,
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10 border-yellow-400/20"
  }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <span className="font-mono text-primary text-2xl font-normal">05.</span> Achievements & Certs
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-card border border-border p-6 rounded-2xl hover:border-primary/50 transition-all duration-300 group flex flex-col items-center text-center"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center border mb-6 ${cert.bgColor} ${cert.color} group-hover:scale-110 transition-transform duration-300`}>
                {cert.icon}
              </div>
              <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>
              <p className="text-sm font-mono text-muted-foreground mt-auto">
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Terminal } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-4">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
        <Terminal className="w-24 h-24 text-primary relative z-10 animate-float" />
      </div>
      
      <h1 className="text-6xl md:text-8xl font-bold font-mono text-foreground mb-4">
        404
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground font-mono mb-8">
        <span className="text-primary">Error:</span> Page not found. The route might have been removed or never existed.
      </p>
      
      <Link 
        href="/"
        className="px-8 py-4 bg-transparent border border-primary text-primary font-mono font-bold rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-[0_0_15px_rgba(20,200,160,0.1)] hover:shadow-[0_0_20px_rgba(20,200,160,0.4)]"
      >
        cd /home
      </Link>
    </div>
  );
}

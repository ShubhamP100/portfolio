import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm text-muted-foreground">
            Designed & Built by <span className="text-primary/90">Shubham Prajapati</span>
          </span>
        </div>
        
      </div>
    </footer>
  );
}

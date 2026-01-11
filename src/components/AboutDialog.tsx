import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Code2, Wind, Zap, Cloud, Server, Layers, Sparkles } from "lucide-react";
interface AboutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export function AboutDialog({ open, onOpenChange }: AboutDialogProps) {
  const techStack = [
    { name: "React 18", icon: Code2, description: "UI Library", color: "text-blue-400" },
    { name: "Vite", icon: Zap, description: "Build Tool", color: "text-yellow-400" },
    { name: "Tailwind CSS", icon: Wind, description: "Styling", color: "text-cyan-400" },
    { name: "Shadcn UI", icon: Layers, description: "Component System", color: "text-slate-200" },
    { name: "Hono", icon: Server, description: "Edge Framework", color: "text-orange-400" },
    { name: "Cloudflare Workers", icon: Cloud, description: "Edge Runtime", color: "text-orange-500" },
  ];
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md md:max-w-lg bg-background/80 backdrop-blur-xl border-white/10 shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-indigo-500/10">
              <Sparkles className="w-5 h-5 text-indigo-500" />
            </div>
            <DialogTitle className="text-2xl font-display font-bold tracking-tight">About Zenith</DialogTitle>
          </div>
          <DialogDescription className="text-base text-muted-foreground">
            The Art of the First Impression.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-8 py-4">
            {/* Vision Section */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Project Vision</h3>
              <p className="text-sm text-foreground/80 leading-relaxed">
                Zenith is a boilerplate designed to showcase modern UI/UX principles.
                It combines fluid animations, ambient lighting, and interactive typography
                to create a memorable welcome experience that feels alive.
              </p>
            </div>
            {/* Tech Stack Grid */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Tech Stack</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border/40 bg-secondary/10 hover:bg-secondary/30 transition-colors group"
                  >
                    <div className={`p-2 rounded-md bg-background/50 shadow-sm group-hover:scale-110 transition-transform duration-300 ${tech.color}`}>
                      <tech.icon className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">{tech.name}</span>
                      <span className="text-xs text-muted-foreground">{tech.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Features Badges */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Key Features</h3>
              <div className="flex flex-wrap gap-2">
                {["Ambient Background", "Fluid Typography", "Micro-interactions", "Edge-Ready", "Dark Mode", "Accessible"].map((feature) => (
                  <Badge 
                    key={feature} 
                    variant="secondary" 
                    className="bg-secondary/30 hover:bg-secondary/50 text-secondary-foreground/80 px-3 py-1"
                  >
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
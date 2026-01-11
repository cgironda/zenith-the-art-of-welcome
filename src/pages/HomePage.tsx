import { useEffect, useState } from 'react';
import { AmbientBackground } from '@/components/AmbientBackground';
import { WelcomeHero } from '@/components/WelcomeHero';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AboutDialog } from '@/components/AboutDialog';
import { Toaster } from '@/components/ui/sonner';
export function HomePage() {
  const [greeting, setGreeting] = useState<string>("The Art of");
  const [showAbout, setShowAbout] = useState(false);
  // Fetch greeting from the worker to demonstrate full-stack connectivity
  useEffect(() => {
    const fetchGreeting = async () => {
      try {
        const res = await fetch('/api/welcome');
        if (res.ok) {
          const data = await res.json();
          console.log("Server connected:", data);
          // We keep the static "The Art of" for the visual design consistency,
          // but the console log proves the backend is alive.
        }
      } catch (e) {
        console.error("Failed to fetch greeting", e);
      }
    };
    fetchGreeting();
  }, []);
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col bg-background text-foreground selection:bg-indigo-500/30">
      {/* Ambient Background Layer */}
      <AmbientBackground />
      {/* Content Layer */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Navigation / Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <header className="py-6 flex justify-between items-center">
            <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.location.reload()}>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300 group-hover:scale-105">
                Z
              </div>
              <span className="font-display font-bold text-xl tracking-tight group-hover:text-indigo-500 transition-colors">Zenith</span>
            </div>
            <div className="flex items-center gap-4">
               <ThemeToggle className="relative top-0 right-0" />
            </div>
          </header>
        </div>
        {/* Main Content Area */}
        <main className="flex-1 flex flex-col justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="py-12 md:py-20">
               <WelcomeHero 
                 greeting={greeting} 
                 onLearnMore={() => setShowAbout(true)} 
               />
            </div>
          </div>
        </main>
        {/* Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <footer className="py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground/60 backdrop-blur-sm rounded-xl p-4 border border-white/5 bg-white/5 hover:bg-white/10 transition-colors duration-300">
              <p>© 2025 Zenith Inc. All rights reserved.</p>
              <div className="flex gap-6">
                <button onClick={() => setShowAbout(true)} className="hover:text-foreground transition-colors">About</button>
                <button onClick={() => setShowAbout(true)} className="hover:text-foreground transition-colors">Privacy</button>
                <button onClick={() => setShowAbout(true)} className="hover:text-foreground transition-colors">Terms</button>
                <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
              </div>
            </div>
            <div className="mt-4 text-center text-xs text-muted-foreground/40">
              Built with ❤��� by Aurelia | Your AI Co-founder
            </div>
          </footer>
        </div>
      </div>
      {/* Dialogs & Overlays */}
      <AboutDialog open={showAbout} onOpenChange={setShowAbout} />
      <Toaster richColors position="bottom-center" />
    </div>
  );
}
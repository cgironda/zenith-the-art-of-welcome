import { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Sparkles, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
interface WelcomeHeroProps {
  greeting?: string;
  onLearnMore?: () => void;
}
export function WelcomeHero({ greeting = "Welcome", onLearnMore }: WelcomeHeroProps) {
  const [isHovered, setIsHovered] = useState(false);
  const handleStart = () => {
    // Confetti explosion configuration
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;
    // Trigger confetti burst
    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
    toast.success("Welcome to Zenith", {
      description: "Your journey has begun.",
      icon: <Sparkles className="w-4 h-4 text-indigo-500" />,
    });
  };
  // Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };
  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8 max-w-4xl mx-auto"
      >
        {/* Status Badge */}
        <motion.div variants={itemVariants} className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 backdrop-blur-sm border border-border/50 text-xs font-medium text-muted-foreground shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Zenith 1.0 is live
          </div>
        </motion.div>
        {/* Main Heading with Staggered Character Animation */}
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground">
          {greeting.split(" ").map((word, i) => (
            <span key={i} className="inline-block mr-3 md:mr-4 last:mr-0">
              {word.split("").map((char, j) => (
                <motion.span
                  key={j}
                  className="inline-block cursor-default hover:text-indigo-500 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-gradient-x">
            Experience
          </span>
        </motion.h1>
        {/* Subtitle */}
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          A boilerplate designed for the art of the first impression.
          Crafted with obsessive attention to detail, motion, and visual harmony.
        </motion.p>
        {/* Interactive CTA Buttons */}
        <motion.div variants={itemVariants} className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Primary Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative inline-block group w-full sm:w-auto"
          >
            {/* Bloom Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
            <Button
              size="lg"
              onClick={handleStart}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-full sm:w-auto h-14 px-8 text-lg bg-background text-foreground border border-input hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              <span className="mr-2">Get Started</span>
              <ArrowRight className={cn("w-5 h-5 transition-transform duration-300", isHovered ? "translate-x-1" : "")} />
            </Button>
          </motion.div>
          {/* Secondary Button */}
          {onLearnMore && (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                variant="outline"
                size="lg"
                onClick={onLearnMore}
                className="w-full sm:w-auto h-14 px-8 text-lg border-2 border-muted hover:border-indigo-500/50 hover:bg-secondary/50 transition-all duration-300"
              >
                <Info className="w-5 h-5 mr-2 text-muted-foreground" />
                Learn More
              </Button>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
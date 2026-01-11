import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
export function AmbientBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  // Smooth out the mouse movement with spring physics
  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize coordinates -1 to 1 for easier calculation
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1;
      const y = (e.clientY / innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-background">
      {/* Base Gradient Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20" />
      {/* Animated Orbs Container - Reacts to mouse movement */}
      <motion.div 
        style={{ x: springX, y: springY }} 
        className="absolute inset-0 flex items-center justify-center"
      >
        {/* Orb 1 - Primary Indigo Glow */}
        <motion.div
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-500/20 blur-[100px] mix-blend-multiply dark:mix-blend-screen"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            translateX: useSpring(mouseX, { stiffness: 50, damping: 20 }),
            translateY: useSpring(mouseY, { stiffness: 50, damping: 20 }),
          }}
        />
        {/* Orb 2 - Secondary Blue Glow */}
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-500/20 blur-[120px] mix-blend-multiply dark:mix-blend-screen"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          style={{
            translateX: useSpring(mouseX, { stiffness: 30, damping: 30 }), // Moves slightly opposite for depth
            translateY: useSpring(mouseY, { stiffness: 30, damping: 30 }),
          }}
        />
        {/* Orb 3 - Accent Purple/Pink Glow */}
        <motion.div
          className="absolute top-[20%] right-[20%] w-[30vw] h-[30vw] rounded-full bg-purple-500/20 blur-[80px] mix-blend-multiply dark:mix-blend-screen"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
      {/* Noise Overlay for texture and film grain effect */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
    </div>
  );
}
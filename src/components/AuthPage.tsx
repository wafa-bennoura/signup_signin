import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SignInForm } from "./SignInForm";
import { SignUpForm } from "./SignUpForm";
import { ThemeToggle } from "./ThemeToggle";

const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 4 + Math.random() * 16,
  duration: 3 + Math.random() * 5,
  delay: Math.random() * 4,
}));

const floatingShapes = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  x: 10 + Math.random() * 80,
  y: 10 + Math.random() * 80,
  size: 40 + Math.random() * 80,
  duration: 8 + Math.random() * 8,
  delay: Math.random() * 5,
}));

const AuthPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-background">
      <ThemeToggle />

      {/* Mobile layout */}
      <div className="flex w-full flex-col lg:hidden">
        <AnimatePresence mode="wait">
          {!isSignUp ? (
            <motion.div
              key="mobile-signin"
              initial={{ opacity: 0, rotateY: -15, x: -60 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: 15, x: 60 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="flex min-h-screen flex-col items-center justify-center px-6 py-12"
              style={{ perspective: 1200 }}
            >
              <SignInForm />
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => setIsSignUp(true)}
                className="mt-8 text-sm text-muted-foreground"
              >
                Don't have an account?{" "}
                <span className="font-semibold text-primary hover:underline">Sign Up</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="mobile-signup"
              initial={{ opacity: 0, rotateY: 15, x: 60 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: -15, x: -60 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="panel-gradient flex min-h-screen flex-col items-center justify-center px-6 py-12"
              style={{ perspective: 1200 }}
            >
              <SignUpForm />
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                onClick={() => setIsSignUp(false)}
                className="mt-8 text-sm text-panel-foreground/70"
              >
                Already have an account?{" "}
                <span className="font-semibold text-panel-foreground hover:underline">Sign In</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop layout */}
      <div className="hidden w-full lg:flex" style={{ perspective: 1400 }}>
        {/* Left side */}
        <motion.div
          className="relative flex w-1/2 items-center justify-center p-12"
          animate={{
            x: isSignUp ? "100%" : "0%",
            rotateY: isSignUp ? 3 : 0,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 16, mass: 1.4 }}
        >
          {/* Background line accents */}
          <motion.div
            className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.04]"
            animate={{ rotate: isSignUp ? 3 : 0 }}
            transition={{ duration: 1 }}
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute h-px w-full bg-foreground"
                style={{ top: `${15 + i * 15}%`, transform: `rotate(${-2 + i * 0.5}deg)` }}
              />
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            {!isSignUp ? (
              <motion.div
                key="signin-form"
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -40, filter: "blur(8px)", scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                className="w-full max-w-md"
              >
                <SignInForm />
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 text-center text-sm text-muted-foreground"
                >
                  Don't have an account?{" "}
                  <button
                    onClick={() => setIsSignUp(true)}
                    className="font-semibold text-primary transition-colors hover:underline"
                  >
                    Sign Up
                  </button>
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="signup-cta"
                initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                className="flex flex-col items-center text-center"
              >
                <motion.div
                  animate={{
                    rotate: [0, 8, -8, 0],
                    scale: [1, 1.05, 0.95, 1],
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10 shadow-lg shadow-primary/5"
                >
                  <svg className="h-12 w-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                  </svg>
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="font-display text-4xl font-bold text-foreground"
                >
                  Welcome Back!
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mx-auto mt-4 max-w-xs text-muted-foreground"
                >
                  Sign in to access your dashboard and continue where you left off.
                </motion.p>
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  whileHover={{ scale: 1.08, boxShadow: "0 8px 30px hsl(var(--primary) / 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsSignUp(false)}
                  className="mt-8 rounded-full border-2 border-primary/30 bg-primary/10 px-12 py-3.5 text-sm font-semibold text-primary transition-all hover:border-primary/50 hover:bg-primary/20"
                >
                  Sign In
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right side - Gradient panel */}
        <motion.div
          className="panel-gradient relative flex w-1/2 items-center justify-center p-12"
          animate={{
            x: isSignUp ? "-100%" : "0%",
            rotateY: isSignUp ? -3 : 0,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 16, mass: 1.4 }}
        >
          {/* Animated particles and shapes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Floating geometric shapes */}
            {floatingShapes.map((shape) => (
              <motion.div
                key={`shape-${shape.id}`}
                className="absolute rounded-2xl bg-panel-accent/5 backdrop-blur-sm"
                style={{
                  left: `${shape.x}%`,
                  top: `${shape.y}%`,
                  width: shape.size,
                  height: shape.size,
                }}
                animate={{
                  y: [0, -40, 0],
                  x: [0, 30, 0],
                  rotate: [0, 180, 360],
                  scale: [1, 1.2, 1],
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: shape.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: shape.delay,
                }}
              />
            ))}
            
            {/* Sparkle particles */}
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full bg-panel-accent/30"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: p.size,
                  height: p.size,
                }}
                animate={{
                  y: [0, -50, 0],
                  x: [0, 20, 0],
                  scale: [1, 1.8, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: p.delay,
                }}
              />
            ))}
            
            {/* Large glowing orbs */}
            <motion.div
              className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-panel-accent/20 blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
                x: [0, 30, 0],
                y: [0, 20, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-panel-accent/15 blur-3xl"
              animate={{
                scale: [1, 1.4, 1],
                x: [0, -30, 0],
                y: [0, -20, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-panel-accent/10 to-transparent blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <AnimatePresence mode="wait">
            {isSignUp ? (
              <motion.div
                key="signup-form"
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -40, filter: "blur(8px)", scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                className="relative z-10 w-full max-w-md"
              >
                <SignUpForm />
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 text-center text-sm text-panel-foreground/70"
                >
                  Already have an account?{" "}
                  <button
                    onClick={() => setIsSignUp(false)}
                    className="font-semibold text-panel-foreground transition-colors hover:underline"
                  >
                    Sign In
                  </button>
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="signup-cta"
                initial={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(8px)" }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <motion.div
                  animate={{
                    rotate: [0, 8, -8, 0],
                    scale: [1, 1.08, 0.95, 1],
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-panel-foreground/10 shadow-lg backdrop-blur-sm"
                >
                  <svg className="h-12 w-12 text-panel-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" />
                  </svg>
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="font-display text-3xl font-bold text-panel-foreground lg:text-4xl"
                >
                  New Here?
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-panel-foreground/80"
                >
                  Join us and discover a world of possibilities. Create your account in seconds.
                </motion.p>
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  whileHover={{ scale: 1.08, boxShadow: "0 8px 30px rgba(255,255,255,0.15)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsSignUp(true)}
                  className="mt-8 rounded-full border-2 border-panel-foreground/30 bg-panel-foreground/10 px-12 py-3.5 text-sm font-semibold text-panel-foreground backdrop-blur-sm transition-all hover:border-panel-foreground/50 hover:bg-panel-foreground/20"
                >
                  Sign Up
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;

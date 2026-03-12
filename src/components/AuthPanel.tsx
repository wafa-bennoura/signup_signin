import { motion } from "framer-motion";

interface AuthPanelProps {
  isSignUp: boolean;
  onToggle: () => void;
}

export const AuthPanel = ({ isSignUp, onToggle }: AuthPanelProps) => {
  return (
    <div className="relative flex flex-col items-center text-center text-panel-foreground">
      {/* Floating decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-panel-accent/20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-panel-accent/15"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 h-20 w-20 rounded-full bg-panel-accent/10 animate-glow-pulse"
        />
      </div>

      <motion.div
        key={isSignUp ? "panel-signup" : "panel-signin"}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-10"
      >
        {/* Icon */}
        <motion.div
          className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-panel-accent/20 backdrop-blur-sm"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg className="h-10 w-10 text-panel-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            {isSignUp ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            )}
          </svg>
        </motion.div>

        <h3 className="font-display text-3xl font-bold lg:text-4xl">
          {isSignUp ? "Already have an account?" : "New here?"}
        </h3>
        <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed opacity-80">
          {isSignUp
            ? "Sign in to access your dashboard and continue where you left off."
            : "Join us and discover a world of possibilities. Create your account in seconds."}
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggle}
          className="mt-8 rounded-full border-2 border-panel-foreground/30 bg-panel-foreground/10 px-10 py-3 text-sm font-semibold text-panel-foreground backdrop-blur-sm transition-all hover:border-panel-foreground/50 hover:bg-panel-foreground/20"
        >
          {isSignUp ? "Sign In" : "Sign Up"}
        </motion.button>
      </motion.div>
    </div>
  );
};

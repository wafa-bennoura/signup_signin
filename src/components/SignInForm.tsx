import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, Sparkles, Zap, Heart } from "lucide-react";

const inputVariants = {
  hidden: { opacity: 0, x: -30, filter: "blur(4px)" },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.12, duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

const motivationalMessages = [
  { icon: Sparkles, text: "Your journey continues here", color: "text-[#F7DC6F]" },
  { icon: Zap, text: "Ready to make magic happen?", color: "text-[#48C9B0]" },
  { icon: Heart, text: "We missed you!", color: "text-[#F1A7B9]" },
];

export const SignInForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [messageIndex] = useState(Math.floor(Math.random() * motivationalMessages.length));
  const currentMessage = motivationalMessages[messageIndex];
  const MessageIcon = currentMessage.icon;

  return (
    <div className="w-full max-w-md">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="mb-4 flex items-center gap-2"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
        >
          <MessageIcon className={`h-6 w-6 ${currentMessage.color}`} />
          <span className="text-sm font-medium text-muted-foreground">{currentMessage.text}</span>
        </motion.div>
        
        <h2 className="font-display text-4xl font-bold text-foreground">
          Welcome Back
        </h2>
        <p className="mt-2 text-muted-foreground">
          Sign in to continue your amazing journey
        </p>
      </motion.div>

      <div className="mt-8 flex gap-3">
        {["Google", "GitHub"].map((provider, i) => (
          <motion.button
            key={provider}
            custom={i}
            variants={inputVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.05, y: -3, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl border border-border bg-card py-3.5 text-sm font-medium text-foreground shadow-sm transition-all hover:border-primary/30"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6 }}
            />
            {provider === "Google" ? (
              <svg className="relative z-10 h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
            ) : (
              <svg className="relative z-10 h-5 w-5 fill-foreground" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            )}
            <span className="relative z-10">{provider}</span>
          </motion.button>
        ))}
      </div>

      <div className="my-6 flex items-center gap-4">
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="h-px flex-1 origin-left bg-border" />
        <motion.span 
          className="text-xs font-medium text-muted-foreground"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          or continue with email
        </motion.span>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="h-px flex-1 origin-right bg-border" />
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <motion.div
          custom={0}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <motion.div
            animate={focusedField === "email" ? { scale: 1.02 } : { scale: 1 }}
            className="input-glow group relative overflow-hidden rounded-xl border border-border bg-card transition-all"
          >
            <AnimatePresence>
              {focusedField === "email" && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  exit={{ x: "200%" }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </AnimatePresence>
            <Mail className="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-all group-focus-within:scale-110 group-focus-within:text-primary" />
            <input
              type="email"
              placeholder="Email Address"
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              className="relative z-10 w-full bg-transparent py-4 pl-12 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </motion.div>
        </motion.div>

        <motion.div
          custom={1}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <motion.div
            animate={focusedField === "password" ? { scale: 1.02 } : { scale: 1 }}
            className="input-glow group relative overflow-hidden rounded-xl border border-border bg-card transition-all"
          >
            <AnimatePresence>
              {focusedField === "password" && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  exit={{ x: "200%" }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </AnimatePresence>
            <Lock className="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-all group-focus-within:scale-110 group-focus-within:text-primary" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              className="relative z-10 w-full bg-transparent py-4 pl-12 pr-12 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <motion.button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          custom={2}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between"
        >
          <label className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <motion.input 
              type="checkbox" 
              className="h-4 w-4 rounded accent-primary"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            />
            Remember me
          </label>
          <motion.button 
            type="button" 
            className="text-sm font-medium text-primary hover:underline"
            whileHover={{ x: 3 }}
          >
            Forgot password?
          </motion.button>
        </motion.div>

        <motion.button
          custom={3}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ 
            scale: 1.03, 
            y: -2,
            boxShadow: "0 20px 40px rgba(79, 124, 255, 0.4)"
          }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary-glow py-4 text-sm font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
          <span className="relative z-10 flex items-center justify-center gap-2">
            Sign In
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </span>
        </motion.button>
      </form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-center"
      >
        <motion.p 
          className="text-xs text-muted-foreground"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✨ Your success story starts here
        </motion.p>
      </motion.div>
    </div>
  );
};

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, Rocket, Star, Trophy } from "lucide-react";

const inputVariants = {
  hidden: { opacity: 0, x: 30, filter: "blur(4px)" },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.12, duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

const motivationalMessages = [
  { icon: Rocket, text: "Let's launch your journey!", color: "text-[#F1A7B9]" },
  { icon: Star, text: "You're about to shine!", color: "text-[#F7DC6F]" },
  { icon: Trophy, text: "Success awaits you!", color: "text-[#48C9B0]" },
];

export const SignUpForm = () => {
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
          initial={{ scale: 0, rotate: 180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
        >
          <MessageIcon className={`h-6 w-6 ${currentMessage.color} drop-shadow-sm`} />
          <span className="text-sm font-medium text-panel-foreground/90 drop-shadow-sm">{currentMessage.text}</span>
        </motion.div>

        <h2 className="font-display text-4xl font-bold text-panel-foreground drop-shadow-sm">
          Create Account
        </h2>
        <p className="mt-2 text-panel-foreground/90 drop-shadow-sm">
          Join thousands of successful users today
        </p>
      </motion.div>

      <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <motion.div
          custom={0}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <motion.div
            animate={focusedField === "name" ? { scale: 1.02 } : { scale: 1 }}
            className="group relative overflow-hidden rounded-xl border border-panel-foreground/20 bg-panel-foreground/10 backdrop-blur-sm transition-all focus-within:border-panel-foreground/40 focus-within:bg-panel-foreground/15"
          >
            <AnimatePresence>
              {focusedField === "name" && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-panel-accent/20 via-panel-accent/10 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  exit={{ x: "200%" }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </AnimatePresence>
            <User className="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-panel-foreground/70 transition-all group-focus-within:scale-110 group-focus-within:text-panel-foreground" />
            <input
              type="text"
              placeholder="Full Name"
              onFocus={() => setFocusedField("name")}
              onBlur={() => setFocusedField(null)}
              className="relative z-10 w-full bg-transparent py-4 pl-12 pr-4 text-sm text-panel-foreground outline-none placeholder:text-panel-foreground/60"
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
            animate={focusedField === "email" ? { scale: 1.02 } : { scale: 1 }}
            className="group relative overflow-hidden rounded-xl border border-panel-foreground/20 bg-panel-foreground/10 backdrop-blur-sm transition-all focus-within:border-panel-foreground/40 focus-within:bg-panel-foreground/15"
          >
            <AnimatePresence>
              {focusedField === "email" && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-panel-accent/20 via-panel-accent/10 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  exit={{ x: "200%" }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </AnimatePresence>
            <Mail className="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-panel-foreground/70 transition-all group-focus-within:scale-110 group-focus-within:text-panel-foreground" />
            <input
              type="email"
              placeholder="Email Address"
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              className="relative z-10 w-full bg-transparent py-4 pl-12 pr-4 text-sm text-panel-foreground outline-none placeholder:text-panel-foreground/60"
            />
          </motion.div>
        </motion.div>

        <motion.div
          custom={2}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="relative"
        >
          <motion.div
            animate={focusedField === "password" ? { scale: 1.02 } : { scale: 1 }}
            className="group relative overflow-hidden rounded-xl border border-panel-foreground/20 bg-panel-foreground/10 backdrop-blur-sm transition-all focus-within:border-panel-foreground/40 focus-within:bg-panel-foreground/15"
          >
            <AnimatePresence>
              {focusedField === "password" && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-panel-accent/20 via-panel-accent/10 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  exit={{ x: "200%" }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </AnimatePresence>
            <Lock className="absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-panel-foreground/70 transition-all group-focus-within:scale-110 group-focus-within:text-panel-foreground" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              className="relative z-10 w-full bg-transparent py-4 pl-12 pr-12 text-sm text-panel-foreground outline-none placeholder:text-panel-foreground/60"
            />
            <motion.button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-panel-foreground/70 transition-colors hover:text-panel-foreground"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          custom={3}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          className="flex items-start gap-2 pt-2"
        >
          <motion.input 
            type="checkbox" 
            className="mt-0.5 h-4 w-4 rounded accent-panel-accent"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          />
          <label className="text-xs text-panel-foreground/80 drop-shadow-sm">
            I agree to the{" "}
            <motion.button 
              type="button" 
              className="font-medium text-panel-foreground underline drop-shadow-sm"
              whileHover={{ x: 2 }}
            >
              Terms of Service
            </motion.button>
            {" "}and{" "}
            <motion.button 
              type="button" 
              className="font-medium text-panel-foreground underline drop-shadow-sm"
              whileHover={{ x: 2 }}
            >
              Privacy Policy
            </motion.button>
          </label>
        </motion.div>

        <motion.button
          custom={4}
          variants={inputVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ 
            scale: 1.03, 
            y: -2,
            boxShadow: "0 20px 40px rgba(255,255,255,0.2)"
          }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="group relative w-full overflow-hidden rounded-xl border-2 border-panel-foreground/40 bg-panel-foreground/20 py-4 text-sm font-bold text-panel-foreground backdrop-blur-sm transition-all hover:bg-panel-foreground/30 shadow-lg"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
          <span className="relative z-10 flex items-center justify-center gap-2">
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              ✨
            </motion.span>
            Create Account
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
        className="mt-6 space-y-3"
      >
        <motion.div 
          className="flex items-center justify-center gap-6 text-xs text-panel-foreground/70 drop-shadow-sm font-medium"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="flex items-center gap-1">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🔒
            </motion.span>
            Secure
          </span>
          <span className="flex items-center gap-1">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            >
              ⚡
            </motion.span>
            Fast
          </span>
          <span className="flex items-center gap-1">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            >
              🎯
            </motion.span>
            Easy
          </span>
        </motion.div>
        
        <motion.p 
          className="text-center text-xs text-panel-foreground/80 drop-shadow-sm font-medium"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          🚀 Join 10,000+ happy users
        </motion.p>
      </motion.div>
    </div>
  );
};

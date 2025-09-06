import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SignupPage from "./SignUpPage";
import LoginPage from "./LoginPage";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);

  const swipeVariants = {
    initial: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    animate: { x: 0, opacity: 1 },
    exit: (direction) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden">
      <AnimatePresence mode="wait" custom={isLogin ? 1 : -1}>
        {!isLogin ? (
          <motion.div
            key="signup"
            variants={swipeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            custom={isLogin ? -1 : 1}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="w-full max-w-md"
          >
            <SignupPage switchToLogin={() => setIsLogin(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="login"
            variants={swipeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            custom={isLogin ? 1 : -1}
            transition={{ duration: 0.1, ease: "easeInOut" }}
            className="w-full max-w-md"
          >
            <LoginPage switchToSignup={() => setIsLogin(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink-950 px-6 text-center">
      {/* 背景光晕 */}
      <div className="pointer-events-none absolute inset-0 bg-radial-gold opacity-30" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <h1 className="text-gold-shimmer font-cinzel text-8xl font-bold md:text-9xl">404</h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 mt-4 font-display text-xl text-gold-200"
      >
        迷失于历史长河
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 mt-2 font-serif text-sm text-parchment-100/50"
      >
        此页已随烽烟散去，无迹可寻
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="relative z-10 mt-8"
      >
        <Link to="/home" className="btn-gold">
          <Home size={16} /> 返回主页
        </Link>
      </motion.div>
    </div>
  );
}

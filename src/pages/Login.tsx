import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Lock, ChevronRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { useUserStore } from "@/store/userStore";

export default function Login() {
  const navigate = useNavigate();
  const login = useUserStore((s) => s.login);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    login(username.trim());
    navigate("/profile");
  };

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <PageHeader title={mode === "login" ? "登录" : "注册"} backTo="/profile" />
      <div className="relative z-10 mx-auto max-w-md px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="scroll-card p-6"
        >
          {/* 装饰标题 */}
          <div className="mb-6 text-center">
            <h2 className="text-gold-shimmer font-display text-2xl">
              {mode === "login" ? "归来兮" : "新启程"}
            </h2>
            <p className="mt-1 font-serif text-xs text-parchment-100/40">
              {mode === "login" ? "登入你的史海之旅" : "开启你的读史征程"}
            </p>
          </div>

          {/* 模式切换 */}
          <div className="mb-6 flex rounded-sm border border-gold-700/30 p-0.5">
            <button
              onClick={() => setMode("login")}
              className={`flex-1 rounded-sm py-1.5 font-display text-sm transition-all ${
                mode === "login" ? "bg-gold-500/20 text-gold-200" : "text-parchment-100/50"
              }`}
            >
              登录
            </button>
            <button
              onClick={() => setMode("register")}
              className={`flex-1 rounded-sm py-1.5 font-display text-sm transition-all ${
                mode === "register" ? "bg-gold-500/20 text-gold-200" : "text-parchment-100/50"
              }`}
            >
              注册
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="mb-1.5 block font-serif text-xs text-parchment-100/60">
                用户名
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500/60" />
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="请输入用户名"
                  className="w-full rounded-sm border border-gold-700/30 bg-ink-850/80 py-2.5 pl-9 pr-3 font-serif text-sm text-parchment-100 placeholder:text-parchment-100/30 focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block font-serif text-xs text-parchment-100/60">
                密码
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500/60" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入密码"
                  className="w-full rounded-sm border border-gold-700/30 bg-ink-850/80 py-2.5 pl-9 pr-3 font-serif text-sm text-parchment-100 placeholder:text-parchment-100/30 focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>
            <button type="submit" className="btn-gold w-full justify-center">
              {mode === "login" ? "登录" : "注册并登录"}
              <ChevronRight size={14} />
            </button>
          </form>
          <p className="mt-4 text-center font-serif text-xs text-parchment-100/40">
            {mode === "login" ? "还没有账号？切换到注册" : "已有账号？切换到登录"}
          </p>
        </motion.div>
      </div>
      <BottomNav />
    </div>
  );
}

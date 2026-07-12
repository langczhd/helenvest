import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, BookOpen } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { stories } from "@/data/stories";

export default function Stories() {
  const [filter, setFilter] = useState("全部");
  const dynasties = useMemo(
    () => ["全部", ...Array.from(new Set(stories.map((s) => s.dynasty)))],
    []
  );
  const list = filter === "全部" ? stories : stories.filter((s) => s.dynasty === filter);

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <PageHeader title="历史故事" subtitle="读史明智 鉴往知来" backTo="/home" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-5">
        {/* 朝代筛选 */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-3">
          {dynasties.map((d) => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              className={`whitespace-nowrap rounded-sm border px-3 py-1 font-display text-xs transition-all ${
                filter === d
                  ? "border-gold-400 bg-gold-500/20 text-gold-200"
                  : "border-gold-700/30 text-parchment-100/50 hover:text-gold-400"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* 故事卡片网格 */}
        <div className="grid gap-4 sm:grid-cols-2">
          {list.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link to={`/stories/${s.id}`} className="scroll-card group block overflow-hidden">
                <div className="relative flex h-32 items-center justify-center bg-gradient-to-br from-ink-800 to-ink-950">
                  <BookOpen
                    size={36}
                    className="text-gold-700/40 transition-colors group-hover:text-gold-500/60"
                  />
                  <span className="seal absolute left-2 top-2 text-xs">{s.dynasty}</span>
                </div>
                <div className="p-3">
                  <h3 className="font-display text-base text-gold-200 group-hover:text-gold-100">
                    {s.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 font-serif text-xs text-parchment-100/50">
                    {s.summary}
                  </p>
                  <div className="mt-2 flex items-center justify-end text-gold-500">
                    <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {list.length === 0 && (
          <p className="py-10 text-center font-serif text-sm text-parchment-100/40">
            暂无该朝代的故事
          </p>
        )}
      </div>
      <BottomNav />
    </div>
  );
}

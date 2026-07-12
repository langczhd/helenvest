import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ChevronRight, Swords, Users, Calendar } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { battles, battleDynasties } from "@/data/battles";

export default function Battles() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("全部");

  const list = useMemo(() => {
    return battles.filter((b) => {
      const matchDynasty = filter === "全部" || b.dynasty === filter;
      const matchQuery = !query || b.name.includes(query);
      return matchDynasty && matchQuery;
    });
  }, [query, filter]);

  const formatArmy = (n: number) => (n >= 10000 ? `${(n / 10000).toFixed(1)}万` : `${n}`);

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <PageHeader title="战争分析" subtitle={`共 ${battles.length} 场战役`} backTo="/home" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-5">
        {/* 搜索框 */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold-500/60" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索战役名..."
            className="w-full rounded-sm border border-gold-700/30 bg-ink-850/80 py-2 pl-9 pr-3 font-serif text-sm text-parchment-100 placeholder:text-parchment-100/30 focus:border-gold-500 focus:outline-none"
          />
        </div>

        {/* 朝代筛选 */}
        <div className="mb-4 flex gap-2 overflow-x-auto pb-3">
          {["全部", ...battleDynasties].map((d) => (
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

        {/* 战役列表 */}
        <div className="space-y-3">
          {list.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link to={`/battles/${b.id}`} className="scroll-card group block p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Swords size={18} className="text-blood-500" />
                    <h3 className="font-display text-base text-gold-200 group-hover:text-gold-100">
                      {b.name}
                    </h3>
                  </div>
                  <span className="seal text-xs">{b.dynasty}</span>
                </div>
                <div className="mb-3 flex items-center gap-2 text-xs text-gold-500">
                  <Calendar size={12} />
                  {b.date}
                </div>
                {/* 双方势力 */}
                <div className="grid grid-cols-2 gap-2">
                  {b.factions.map((f, fi) => (
                    <div
                      key={fi}
                      className="rounded-sm border p-2"
                      style={{ borderColor: `${f.color}66` }}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: f.color }}
                        />
                        <span className="font-display text-xs text-gold-200">{f.name}</span>
                      </div>
                      <div className="mt-1 flex items-center gap-1 font-serif text-xs text-parchment-100/60">
                        <Users size={10} />
                        {f.leader}
                      </div>
                      <p className="mt-0.5 font-cinzel text-xs" style={{ color: f.color }}>
                        兵力 {formatArmy(f.army)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-end text-gold-500">
                  <ChevronRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {list.length === 0 && (
          <p className="py-10 text-center font-serif text-sm text-parchment-100/40">
            未找到匹配的战役
          </p>
        )}
      </div>
      <BottomNav />
    </div>
  );
}

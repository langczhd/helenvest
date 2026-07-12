import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Crown,
  Star,
  Heart,
  Clock,
  LogOut,
  ChevronRight,
  BookOpen,
  Swords,
  Trash2,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { useUserStore } from "@/store/userStore";
import { getStoryById } from "@/data/stories";
import { getBattleById } from "@/data/battles";

export default function Profile() {
  const {
    isLogin,
    username,
    membership,
    points,
    favorites,
    history,
    logout,
    upgradeToVip,
    clearHistory,
  } = useUserStore();
  const [favTab, setFavTab] = useState<"stories" | "battles">("stories");

  if (!isLogin) {
    return (
      <div className="parchment-grain min-h-screen pb-20">
        <PageHeader title="我的" backTo="/home" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 py-10">
          <div className="scroll-card p-8 text-center">
            <Crown size={48} className="mx-auto mb-4 text-gold-500/60" />
            <h2 className="mb-2 font-display text-xl text-gold-200">登录以解锁更多功能</h2>
            <p className="mb-6 font-serif text-sm text-parchment-100/50">
              收藏喜爱的人物战役，记录你的读史足迹
            </p>
            <Link to="/login" className="btn-gold">
              立即登录 <ChevronRight size={14} />
            </Link>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  const memberLabel = membership === "vip" ? "尊享会员" : "普通会员";

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <PageHeader title="我的" backTo="/home" />
      <div className="relative z-10 mx-auto max-w-3xl space-y-5 px-4 py-5">
        {/* 用户卡 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="scroll-card p-4"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-sm border border-gold-500 bg-gradient-to-b from-gold-700/30 to-ink-850">
              {membership === "vip" ? (
                <Crown size={28} className="text-gold-300" />
              ) : (
                <span className="font-display text-2xl text-gold-300">
                  {username.charAt(0).toUpperCase() || "?"}
                </span>
              )}
            </div>
            <div className="flex-1">
              <h2 className="font-display text-lg text-gold-200">{username}</h2>
              <div className="mt-1 flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-cinzel text-xs ${
                    membership === "vip"
                      ? "border-gold-400 text-gold-200"
                      : "border-parchment-100/20 text-parchment-100/60"
                  }`}
                >
                  {membership === "vip" && <Crown size={10} />}
                  {memberLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-cinzel text-xs text-gold-500">
                  <Star size={10} /> {points}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 会员权益 */}
        {membership !== "vip" && (
          <div className="scroll-card border-gold-700/40 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown size={18} className="text-gold-400" />
                <div>
                  <h3 className="font-display text-sm text-gold-200">升级尊享会员</h3>
                  <p className="font-serif text-xs text-parchment-100/50">
                    解锁全部历史内容与高清战役推演
                  </p>
                </div>
              </div>
              <button onClick={upgradeToVip} className="btn-gold">
                立即升级
              </button>
            </div>
          </div>
        )}

        {/* 收藏 */}
        <section className="scroll-card p-4">
          <div className="mb-3 flex items-center gap-2">
            <Heart size={16} className="text-blood-500" />
            <h3 className="font-display text-base text-gold-200">我的收藏</h3>
          </div>
          <div className="gold-divider mb-3" />
          <div className="mb-3 flex gap-2">
            <button
              onClick={() => setFavTab("stories")}
              className={`rounded-sm border px-3 py-1 font-display text-xs transition-all ${
                favTab === "stories"
                  ? "border-gold-400 bg-gold-500/15 text-gold-200"
                  : "border-gold-700/30 text-parchment-100/50"
              }`}
            >
              故事 ({favorites.stories.length})
            </button>
            <button
              onClick={() => setFavTab("battles")}
              className={`rounded-sm border px-3 py-1 font-display text-xs transition-all ${
                favTab === "battles"
                  ? "border-gold-400 bg-gold-500/15 text-gold-200"
                  : "border-gold-700/30 text-parchment-100/50"
              }`}
            >
              战役 ({favorites.battles.length})
            </button>
          </div>
          <div className="space-y-2">
            {favTab === "stories"
              ? favorites.stories.map((sid) => {
                  const s = getStoryById(sid);
                  if (!s) return null;
                  return (
                    <Link
                      key={sid}
                      to={`/stories/${sid}`}
                      className="flex items-center justify-between rounded-sm border border-gold-700/20 bg-ink-850/60 p-2 hover:border-gold-500"
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen size={14} className="text-gold-500" />
                        <span className="font-display text-sm text-gold-200">{s.title}</span>
                      </div>
                      <ChevronRight size={14} className="text-gold-500/60" />
                    </Link>
                  );
                })
              : favorites.battles.map((bid) => {
                  const b = getBattleById(bid);
                  if (!b) return null;
                  return (
                    <Link
                      key={bid}
                      to={`/battles/${bid}`}
                      className="flex items-center justify-between rounded-sm border border-gold-700/20 bg-ink-850/60 p-2 hover:border-gold-500"
                    >
                      <div className="flex items-center gap-2">
                        <Swords size={14} className="text-blood-500" />
                        <span className="font-display text-sm text-gold-200">{b.name}</span>
                      </div>
                      <ChevronRight size={14} className="text-gold-500/60" />
                    </Link>
                  );
                })}
            {favTab === "stories" && favorites.stories.length === 0 && (
              <p className="py-4 text-center font-serif text-xs text-parchment-100/40">
                暂无收藏的故事
              </p>
            )}
            {favTab === "battles" && favorites.battles.length === 0 && (
              <p className="py-4 text-center font-serif text-xs text-parchment-100/40">
                暂无收藏的战役
              </p>
            )}
          </div>
        </section>

        {/* 浏览历史 */}
        <section className="scroll-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-gold-400" />
              <h3 className="font-display text-base text-gold-200">浏览历史</h3>
            </div>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="flex items-center gap-1 font-serif text-xs text-blood-500 hover:text-blood-700"
              >
                <Trash2 size={12} /> 清除
              </button>
            )}
          </div>
          <div className="gold-divider mb-3" />
          <div className="space-y-2">
            {history.length === 0 && (
              <p className="py-4 text-center font-serif text-xs text-parchment-100/40">
                暂无浏览记录
              </p>
            )}
            {history.map((h, i) => (
              <Link
                key={`${h.id}-${i}`}
                to={h.type === "story" ? `/stories/${h.id}` : `/battles/${h.id}`}
                className="flex items-center justify-between rounded-sm border border-gold-700/20 bg-ink-850/60 p-2 hover:border-gold-500"
              >
                <div className="flex items-center gap-2">
                  {h.type === "story" ? (
                    <BookOpen size={14} className="text-gold-500" />
                  ) : (
                    <Swords size={14} className="text-blood-500" />
                  )}
                  <span className="font-display text-sm text-gold-200">{h.title}</span>
                </div>
                <span className="font-cinzel text-xs text-parchment-100/40">
                  {new Date(h.timestamp).toLocaleDateString("zh-CN")}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 退出登录 */}
        <button
          onClick={logout}
          className="flex w-full items-center justify-center gap-2 rounded-sm border border-blood-700/40 py-2.5 font-display text-sm text-blood-500 transition-all hover:bg-blood-600/20"
        >
          <LogOut size={16} /> 退出登录
        </button>
      </div>
      <BottomNav />
    </div>
  );
}

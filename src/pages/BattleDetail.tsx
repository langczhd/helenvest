import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  SkipBack,
  SkipForward,
  Play,
  Pause,
  Heart,
  MapPin,
  Users,
  Clock,
  Target,
  Mountain,
  Flag,
  Trophy,
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import WarCanvas from "@/components/WarCanvas";
import { getBattleById } from "@/data/battles";
import { useUserStore } from "@/store/userStore";

export default function BattleDetail() {
  const { id } = useParams<{ id: string }>();
  const battle = id ? getBattleById(id) : undefined;
  const [currentStep, setCurrentStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const toggleFavoriteBattle = useUserStore((s) => s.toggleFavoriteBattle);
  const addHistory = useUserStore((s) => s.addHistory);
  const isFav = useUserStore((s) =>
    battle ? s.favorites.battles.includes(battle.id) : false
  );

  useEffect(() => {
    if (battle) {
      addHistory({
        id: battle.id,
        type: "battle",
        title: battle.name,
        timestamp: Date.now(),
      });
    }
  }, [battle, addHistory]);

  // 自动播放推进
  useEffect(() => {
    if (!autoPlay || !battle) return;
    const timer = setInterval(() => {
      setCurrentStep((s) => {
        if (s >= battle.moves.length - 1) return s;
        return s + 1;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [autoPlay, battle]);

  // 到达末尾停止
  useEffect(() => {
    if (autoPlay && battle && currentStep >= battle.moves.length - 1) {
      setAutoPlay(false);
    }
  }, [autoPlay, currentStep, battle]);

  if (!battle) {
    return (
      <div className="min-h-screen pb-20">
        <PageHeader title="战役未找到" backTo="/battles" />
        <div className="flex items-center justify-center py-20 font-serif text-parchment-100/50">
          未找到该战役
        </div>
        <BottomNav />
      </div>
    );
  }

  const move = battle.moves[currentStep];
  const analysisItems = [
    { icon: Users, label: "实力对比", value: battle.analysis.strengthCompare },
    { icon: Mountain, label: "地形分析", value: battle.analysis.terrain },
    { icon: Target, label: "战术运用", value: battle.analysis.tactics },
    { icon: Flag, label: "关键节点", value: battle.analysis.keyPoint },
    { icon: Trophy, label: "战局结果", value: battle.analysis.result },
  ];

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <PageHeader
        title={battle.name}
        subtitle={`${battle.dynasty} · ${battle.date}`}
        backTo="/battles"
        right={
          <button
            onClick={() => toggleFavoriteBattle(battle.id)}
            className={`flex h-8 w-8 items-center justify-center rounded-sm border transition-all ${
              isFav
                ? "border-blood-500 bg-blood-600/30 text-blood-500"
                : "border-gold-700/30 text-gold-500 hover:text-gold-300"
            }`}
          >
            <Heart size={16} fill={isFav ? "currentColor" : "none"} />
          </button>
        }
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-5">
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          {/* 左侧步骤导航 */}
          <aside className="scroll-card p-3 lg:sticky lg:top-16 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto">
            <h3 className="mb-2 font-display text-sm text-gold-200">战役推演</h3>
            <div className="gold-divider mb-3" />
            <div className="space-y-1.5">
              {battle.moves.map((m, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCurrentStep(i);
                    setAutoPlay(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-sm border px-2 py-1.5 text-left transition-all ${
                    i === currentStep
                      ? "border-gold-400 bg-gold-500/15"
                      : "border-transparent hover:border-gold-700/40"
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-cinzel text-xs ${
                      i === currentStep
                        ? "bg-gold-500 text-ink-950"
                        : "bg-ink-700 text-gold-500"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={`line-clamp-1 font-serif text-xs ${
                      i === currentStep ? "text-gold-200" : "text-parchment-100/50"
                    }`}
                  >
                    {m.title}
                  </span>
                </button>
              ))}
            </div>
          </aside>

          {/* 右侧内容 */}
          <div className="space-y-4">
            {/* WarCanvas */}
            <WarCanvas battle={battle} currentStep={currentStep} />

            {/* 控制条 */}
            <div className="scroll-card flex items-center justify-between gap-2 p-3">
              <button
                onClick={() => {
                  setAutoPlay(false);
                  setCurrentStep((s) => Math.max(0, s - 1));
                }}
                disabled={currentStep === 0}
                className="flex items-center gap-1 rounded-sm border border-gold-700/30 px-3 py-1.5 font-display text-xs text-gold-300 transition-all hover:border-gold-400 disabled:opacity-30"
              >
                <SkipBack size={14} /> 上一步
              </button>
              <button onClick={() => setAutoPlay((p) => !p)} className="btn-gold">
                {autoPlay ? <Pause size={14} /> : <Play size={14} />}
                {autoPlay ? "暂停" : "自动播放"}
              </button>
              <button
                onClick={() => {
                  setAutoPlay(false);
                  setCurrentStep((s) => Math.min(battle.moves.length - 1, s + 1));
                }}
                disabled={currentStep === battle.moves.length - 1}
                className="flex items-center gap-1 rounded-sm border border-gold-700/30 px-3 py-1.5 font-display text-xs text-gold-300 transition-all hover:border-gold-400 disabled:opacity-30"
              >
                下一步 <SkipForward size={14} />
              </button>
            </div>

            {/* 步骤详情卡 */}
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="scroll-card p-4"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="font-cinzel text-xs text-gold-500">
                  STEP {String(currentStep + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base text-gold-200">{move.title}</h3>
              </div>
              <div className="gold-divider mb-3" />
              <p className="font-serif text-sm leading-7 text-parchment-100/75">{move.desc}</p>
            </motion.div>

            {/* 战场动态时间线 */}
            <section className="scroll-card p-4">
              <div className="mb-3 flex items-center gap-2">
                <Clock size={16} className="text-gold-400" />
                <h3 className="font-display text-base text-gold-200">战场动态</h3>
              </div>
              <div className="gold-divider mb-3" />
              <div className="relative pl-5">
                <div className="absolute bottom-1 left-1 top-1 w-px border-l border-dashed border-gold-700/40" />
                {battle.events.map((e, i) => (
                  <div key={i} className="relative mb-3 last:mb-0">
                    <span
                      className={`absolute left-[-19px] top-1.5 h-2 w-2 rounded-full ring-4 transition-all ${
                        e.step === currentStep
                          ? "scale-150 bg-blood-500 ring-blood-700/20"
                          : "bg-gold-400 ring-gold-700/20"
                      }`}
                    />
                    <p className="font-cinzel text-xs text-gold-500">阶段 {e.step + 1}</p>
                    <p className="font-display text-sm text-gold-200">{e.title}</p>
                    <p className="font-serif text-xs text-parchment-100/60">{e.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 战情分析5卡 */}
            <section>
              <h3 className="mb-3 font-display text-base text-gold-200">战情分析</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {analysisItems.map((a, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="scroll-card p-3"
                  >
                    <div className="mb-1.5 flex items-center gap-2">
                      <a.icon size={14} className="text-gold-400" />
                      <h4 className="font-display text-sm text-gold-300">{a.label}</h4>
                    </div>
                    <p className="font-serif text-xs leading-6 text-parchment-100/70">
                      {a.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* 地点网格 */}
            <section className="scroll-card p-4">
              <div className="mb-3 flex items-center gap-2">
                <MapPin size={16} className="text-gold-400" />
                <h3 className="font-display text-base text-gold-200">战场要地</h3>
              </div>
              <div className="gold-divider mb-3" />
              <div className="grid gap-2 sm:grid-cols-3">
                {battle.places.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-sm border border-gold-700/20 bg-ink-850/60 p-2"
                  >
                    <p className="font-display text-sm text-gold-200">{p.name}</p>
                    {p.desc && (
                      <p className="mt-0.5 font-serif text-xs text-parchment-100/50">
                        {p.desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* 人物网格 */}
            <section className="scroll-card p-4">
              <div className="mb-3 flex items-center gap-2">
                <Users size={16} className="text-gold-400" />
                <h3 className="font-display text-base text-gold-200">沙场名将</h3>
              </div>
              <div className="gold-divider mb-3" />
              <div className="grid gap-2 sm:grid-cols-2">
                {battle.figures.map((f, i) => {
                  const faction = battle.factions[f.faction];
                  return (
                    <div
                      key={i}
                      className="rounded-sm border p-2"
                      style={{ borderColor: `${faction.color}55` }}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: faction.color }}
                        />
                        <h4 className="font-display text-sm text-gold-200">{f.name}</h4>
                        <span className="font-serif text-xs text-gold-500">{f.role}</span>
                      </div>
                      <p className="mt-1 font-serif text-xs leading-5 text-parchment-100/55">
                        {f.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Users, ScrollText, Network } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import Tree from "@/components/Tree";
import { getDynastyById } from "@/data/dynasties";

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="scroll-card p-4"
    >
      <div className="mb-3 flex items-center gap-2">
        <Icon size={16} className="text-gold-400" />
        <h3 className="font-display text-base text-gold-200">{title}</h3>
      </div>
      <div className="gold-divider mb-3" />
      {children}
    </motion.section>
  );
}

export default function DynastyPage() {
  const { id } = useParams<{ id: string }>();
  const dynasty = id ? getDynastyById(id) : undefined;

  if (!dynasty) {
    return (
      <div className="min-h-screen pb-20">
        <PageHeader title="朝代未找到" backTo="/home" />
        <div className="flex items-center justify-center py-20 font-serif text-parchment-100/50">
          未找到该朝代
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <PageHeader title={dynasty.name} subtitle={dynasty.period} backTo="/home" />
      <div className="relative z-10 mx-auto max-w-3xl space-y-6 px-4 py-5">
        {/* 概览 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="scroll-card p-4"
        >
          <p className="font-serif text-sm leading-relaxed text-parchment-100/70">
            {dynasty.overview}
          </p>
          <div className="mt-3 flex items-center gap-2 font-cinzel text-xs text-gold-500">
            <Clock size={12} />
            {dynasty.startYear} — {dynasty.endYear}
          </div>
        </motion.div>

        {/* 时间模块 */}
        <Section icon={Clock} title="时间模块">
          <div className="relative pl-5">
            <div className="absolute bottom-1 left-1 top-1 w-px border-l border-dashed border-gold-700/40" />
            {dynasty.timeline.map((t, i) => (
              <div key={i} className="relative mb-3 last:mb-0">
                <span className="absolute left-[-19px] top-1.5 h-2 w-2 rounded-full bg-gold-400 ring-4 ring-gold-700/20" />
                <p className="font-cinzel text-xs text-gold-500">{t.year}</p>
                <p className="font-serif text-sm text-parchment-100/80">{t.event}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 政权结构 */}
        <Section icon={Network} title="政权结构">
          <Tree root={dynasty.government} />
        </Section>

        {/* 人物体系 */}
        <Section icon={Users} title="人物体系">
          <div className="grid gap-3 sm:grid-cols-2">
            {dynasty.figures.map((f, i) => (
              <div key={i} className="scroll-card p-3">
                <div className="flex items-baseline gap-2">
                  <h4 className="font-display text-sm text-gold-200">{f.name}</h4>
                  <span className="font-serif text-xs text-gold-500">{f.role}</span>
                </div>
                <p className="mt-1 font-serif text-xs leading-relaxed text-parchment-100/60">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* 历史事实结构 */}
        <Section icon={ScrollText} title="历史事实">
          <div className="space-y-3">
            {dynasty.facts.map((cat, i) => (
              <div key={i} className="scroll-card p-3">
                <h4 className="mb-2 font-display text-sm text-gold-300">{cat.category}</h4>
                <ul className="space-y-1">
                  {cat.items.map((item, j) => (
                    <li key={j} className="flex gap-2 font-serif text-xs text-parchment-100/70">
                      <span className="text-gold-500">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </div>
      <BottomNav />
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, X } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { quizQuestions } from "@/data/quiz";
import { dynasties } from "@/data/dynasties";

export default function Home() {
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const question = quizQuestions[qIndex];
  const answered = picked !== null;
  const correct = answered && picked === question.answer;

  const pick = (i: number) => {
    if (answered) return;
    setPicked(i);
  };
  const next = () => {
    setPicked(null);
    setQIndex((i) => (i + 1) % quizQuestions.length);
  };

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <div className="relative z-10 mx-auto max-w-3xl px-4 py-6">
        {/* 页头 */}
        <div className="mb-6 text-center">
          <h1 className="text-gold-shimmer font-display text-3xl">史海钩沉</h1>
          <p className="mt-1 font-serif text-xs text-parchment-100/40">问答悟史 · 年代溯源</p>
        </div>

        {/* 问答卷 */}
        <section className="scroll-card mb-8 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg text-gold-200">史海问答</h2>
            <span className="font-cinzel text-xs text-gold-500">
              {qIndex + 1} / {quizQuestions.length}
            </span>
          </div>
          <div className="gold-divider mb-4" />
          <AnimatePresence mode="wait">
            <motion.div
              key={qIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mb-4 font-serif text-base text-parchment-100">{question.q}</p>
              <div className="grid gap-2">
                {question.options.map((opt, i) => {
                  const isAnswer = i === question.answer;
                  const isPicked = i === picked;
                  return (
                    <button
                      key={i}
                      onClick={() => pick(i)}
                      disabled={answered}
                      className={`flex w-full items-center justify-between rounded-sm border px-3 py-2 font-serif text-sm transition-all disabled:cursor-not-allowed ${
                        answered && isAnswer
                          ? "border-gold-300 bg-blood-600 text-gold-100 shadow-gold-sm"
                          : answered && isPicked
                          ? "border-blood-500 bg-blood-700/40 text-parchment-100/50"
                          : "border-gold-700/40 bg-blood-700/30 text-parchment-100 hover:border-gold-400 hover:bg-blood-600/40"
                      }`}
                    >
                      <span>{opt}</span>
                      {answered && isAnswer && <Check size={16} className="text-gold-200" />}
                      {answered && isPicked && !isAnswer && (
                        <X size={16} className="text-blood-500" />
                      )}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3"
                >
                  <p
                    className={`font-display text-sm ${
                      correct ? "text-gold-300" : "text-blood-500"
                    }`}
                  >
                    {correct ? "答对了！" : "答错了。"}
                  </p>
                  <p className="mt-1 font-serif text-xs leading-6 text-parchment-100/60">
                    {question.explain}
                  </p>
                  <button onClick={next} className="btn-gold mt-3">
                    下一题 <ChevronRight size={14} />
                  </button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* 历史年代表 */}
        <section>
          <h2 className="mb-4 font-display text-lg text-gold-200">历史年代表</h2>
          <div className="relative">
            <div className="absolute bottom-0 left-2 top-0 w-px border-l border-dashed border-gold-700/40" />
            <div className="space-y-3">
              {dynasties.map((d) => (
                <Link
                  key={d.id}
                  to={`/dynasty/${d.id}`}
                  className="group relative flex items-start gap-4 pl-8"
                >
                  <span className="absolute left-[5px] top-3 h-2 w-2 rounded-full bg-gold-400 ring-4 ring-gold-700/20 transition-transform group-hover:scale-150" />
                  <div className="scroll-card flex-1 p-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base text-gold-200">{d.name}</h3>
                      <ChevronRight
                        size={16}
                        className="text-gold-500/60 transition-colors group-hover:text-gold-300"
                      />
                    </div>
                    <p className="mt-0.5 font-cinzel text-xs text-gold-500">{d.period}</p>
                    <p className="mt-1 line-clamp-1 font-serif text-xs text-parchment-100/50">
                      {d.overview}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
      <BottomNav />
    </div>
  );
}

import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Swords, Volume2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import BottomNav from "@/components/BottomNav";
import { getStoryById } from "@/data/stories";
import { battles } from "@/data/battles";
import { useUserStore } from "@/store/userStore";

export default function StoryDetail() {
  const { id } = useParams<{ id: string }>();
  const story = id ? getStoryById(id) : undefined;
  const toggleFavoriteStory = useUserStore((s) => s.toggleFavoriteStory);
  const addHistory = useUserStore((s) => s.addHistory);
  const isFav = useUserStore((s) =>
    story ? s.favorites.stories.includes(story.id) : false
  );

  useEffect(() => {
    if (story) {
      addHistory({
        id: story.id,
        type: "story",
        title: story.title,
        timestamp: Date.now(),
      });
    }
  }, [story, addHistory]);

  if (!story) {
    return (
      <div className="min-h-screen pb-20">
        <PageHeader title="故事未找到" backTo="/stories" />
        <div className="flex items-center justify-center py-20 font-serif text-parchment-100/50">
          未找到该故事
        </div>
        <BottomNav />
      </div>
    );
  }

  // 查找相关战役：标题或正文中提及战役名
  const relatedBattle = battles.find(
    (b) =>
      story.title.includes(b.name) ||
      b.name.includes(story.title) ||
      story.content.some((sec) =>
        sec.paragraphs.some((p) => p.includes(b.name))
      )
  );

  return (
    <div className="parchment-grain min-h-screen pb-20">
      <PageHeader
        title={story.title}
        subtitle={story.dynasty}
        backTo="/stories"
        right={
          <button
            onClick={() => toggleFavoriteStory(story.id)}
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
      <div className="relative z-10 mx-auto max-w-3xl space-y-6 px-4 py-5">
        {/* 摘要 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="scroll-card p-4"
        >
          <p className="font-serif text-sm italic text-parchment-100/70">{story.summary}</p>
        </motion.div>

        {/* 音频播放器 */}
        {story.audioUrl && (
          <div className="scroll-card p-3">
            <div className="mb-2 flex items-center gap-2">
              <Volume2 size={16} className="text-gold-400" />
              <span className="font-display text-sm text-gold-200">听书</span>
            </div>
            <audio
              controls
              src={story.audioUrl}
              className="h-9 w-full"
              style={{ filter: "sepia(0.3) hue-rotate(-10deg)" }}
            />
          </div>
        )}

        {/* 图片画廊占位 */}
        {story.images.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {story.images.map((img, i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-sm border border-gold-700/30 bg-ink-850 bg-cover bg-center"
                style={{ backgroundImage: `url(${img})` }}
              >
                <span className="font-cinzel text-xs text-gold-700/40">{i + 1}</span>
              </div>
            ))}
          </div>
        )}

        {/* 章节内容 */}
        <div className="space-y-5">
          {story.content.map((sec, i) => (
            <motion.section
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="scroll-card p-4"
            >
              <h3 className="mb-3 font-display text-lg text-gold-200">{sec.title}</h3>
              <div className="gold-divider mb-3" />
              <div className="space-y-3">
                {sec.paragraphs.map((p, j) => (
                  <p
                    key={j}
                    className="indent-7 font-serif text-sm leading-7 text-parchment-100/75"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        {/* 进入战争分析 */}
        {relatedBattle && (
          <Link
            to={`/battles/${relatedBattle.id}`}
            className="scroll-card group flex items-center justify-between p-4"
          >
            <div className="flex items-center gap-3">
              <Swords size={20} className="text-blood-500" />
              <div>
                <p className="font-serif text-xs text-parchment-100/50">相关战役</p>
                <p className="font-display text-base text-gold-200">{relatedBattle.name}</p>
              </div>
            </div>
            <span className="btn-gold">进入战争分析</span>
          </Link>
        )}
      </div>
      <BottomNav />
    </div>
  );
}

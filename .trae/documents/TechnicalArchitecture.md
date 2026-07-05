# 历史战争分析系统 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端层"]
        UI["React + Vite + TailwindCSS"]
        Route["React Router 路由"]
        State["Zustand 状态管理"]
        Canvas["Canvas 2D 战争推演引擎"]
        Audio["HTML5 Audio 音频引擎"]
    end
    subgraph DataLayer["数据层"]
        Mock["Mock 静态数据"]
        Dynasties["朝代数据"]
        Stories["故事数据"]
        Battles["战役数据"]
        Users["用户数据"]
    end
    subgraph Persistence["持久化层"]
        LS["localStorage 收藏/历史/用户"]
    end
    UI --> Route
    UI --> State
    UI --> Canvas
    UI --> Audio
    State --> Mock
    Mock --> Dynasties
    Mock --> Stories
    Mock --> Battles
    Mock --> Users
    State --> LS
```

## 2. 技术说明

- **前端框架**：React@18 + tailwindcss@3 + vite
- **初始化工具**：vite-init（React + TypeScript 模板）
- **路由**：react-router-dom@6
- **状态管理**：zustand（轻量，适合本项目中用户/收藏/历史记录状态）
- **动效**：framer-motion（页面切换、卡片入场、推演动画）+ Canvas 2D（战争地图推演）
- **音频**：原生 HTML5 Audio API
- **后端**：无（纯前端项目，使用 Mock 数据 + localStorage 持久化）
- **数据库**：无（Mock 静态数据 + localStorage）
- **图标**：lucide-react + 自定义 SVG（印章、卷轴、刀剑等历史元素）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 封面页（统一入口） |
| `/home` | 主页（问答卷 + 历史年代表） |
| `/dynasty/:id` | 朝代结构页（时间/政权/人物/事实结构） |
| `/stories` | 历史故事列表页（按朝代筛选） |
| `/stories/:id` | 历史故事详情页（正文 + 音频 + 图片） |
| `/battles` | 战争系统页（战役搜索 + 列表） |
| `/battles/:id` | 战争推演页（地图 + 战情分析 + 动态战斗） |
| `/profile` | 我的页（用户/收藏/历史/会员） |
| `/login` | 登录注册页 |
| `*` | 404 页面 |

## 4. API 定义

本项目为纯前端项目，无后端 API。所有数据通过 Mock 数据模块提供，用户相关数据通过 localStorage 持久化。

### 4.1 Mock 数据接口（前端 Service 层）

```typescript
// 朝代数据
interface Dynasty {
  id: string;
  name: string;           // 朝代名
  period: string;         // 起止时间
  startYear: number;
  endYear: number;
  overview: string;       // 简介
  timeline: TimelineEvent[];   // 时间节点
  government: TreeNode;        // 政权结构（树）
  figures: FigureNode[];       // 人物体系
  facts: FactCategory[];       // 历史事实结构
}

// 故事数据
interface Story {
  id: string;
  title: string;
  dynasty: string;
  summary: string;
  cover: string;          // 封面图 URL
  content: StorySection[];    // 章节正文
  audioUrl?: string;          // 音频讲解 URL
  images: string[];           // 图片参考
}

// 战役数据
interface Battle {
  id: string;
  name: string;           // 战役名
  dynasty: string;
  date: string;
  factions: { name: string; color: string; leader: string; army: number }[];
  location: { name: string; x: number; y: number };  // 地图坐标
  mapImage: string;       // 地图底图
  regions: Region[];      // 势力范围
  units: Unit[];          // 兵种单位（骑兵/步兵/将领）
  moves: MoveStep[];      // 推演步骤
  analysis: BattleAnalysis;  // 战情分析
}

// 用户数据
interface User {
  id: string;
  username: string;
  avatar: string;
  membership: 'guest' | 'normal' | 'vip';
  points: number;
  favorites: { stories: string[]; battles: string[] };
  history: HistoryItem[];
}
```

## 5. 服务器架构

本项目无后端，使用纯前端架构 + Mock 数据 + localStorage 持久化。

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    Dynasty ||--o{ TimelineEvent : "包含时间节点"
    Dynasty ||--|| TreeNode : "政权结构"
    Dynasty ||--o{ FigureNode : "人物体系"
    Dynasty ||--o{ FactCategory : "历史事实"
    Story }o--|| Dynasty : "所属朝代"
    Story ||--o{ StorySection : "章节"
    Battle }o--|| Dynasty : "所属朝代"
    Battle ||--o{ Region : "势力范围"
    Battle ||--o{ Unit : "兵种单位"
    Battle ||--o{ MoveStep : "推演步骤"
    User ||--o{ HistoryItem : "历史记录"
    User {
        string id PK
        string username
        string avatar
        string membership
        int points
    }
    Dynasty {
        string id PK
        string name
        string period
        int startYear
        int endYear
    }
    Story {
        string id PK
        string title
        string dynasty FK
        string audioUrl
    }
    Battle {
        string id PK
        string name
        string dynasty FK
        string date
    }
```

### 6.2 数据定义

本项目使用 Mock 数据（TypeScript 静态数据文件），无 DDL。数据文件结构：

- `src/data/dynasties.ts` —— 11 个朝代完整结构数据
- `src/data/stories.ts` —— 历史故事数据（按朝代分类）
- `src/data/battles.ts` —— 战役与推演数据
- `src/data/quiz.ts` —— 主页问答卷题目
- `src/store/userStore.ts` —— 用户/收藏/历史记录状态（zustand + localStorage）

## 7. 关键技术方案

### 7.1 战争推演引擎（Canvas 2D）

- 使用 Canvas 2D 绘制古卷风格地图底图 + 势力范围颜色填充。
- 兵种单位（骑兵/步兵/将领）以图标形式沿路径动态推进（requestAnimationFrame）。
- 推演步骤按时间轴播放，支持播放/暂停/上一步/下一步控制。
- 战果实时反馈：势力范围颜色变化 + 战果弹窗 + 兵力数值更新。

### 7.2 朝代结构谱系图

- 政权结构使用树状图组件（自研 SVG 树渲染）。
- 人物体系使用谱系图（卡片节点 + 连线）。
- 时间节点使用纵向时间轴。

### 7.3 状态管理与持久化

- 使用 zustand 管理用户登录态、收藏、历史记录、会员状态。
- 用户数据自动同步至 localStorage，刷新不丢失。
- 游客模式可浏览，登录后解锁收藏/历史/推演功能。

### 7.4 视觉氛围

- 全局黑金主题，CSS 变量统一管理色彩。
- 羊皮纸纹理通过 CSS 渐变 + SVG 噪点叠加实现。
- 烟雾粒子使用 Canvas 2D 在封面页绘制。
- 字体：标题 ZCOOL XiaoWei / Ma Shan Zheng，正文 Noto Serif SC，英文 Cinzel。

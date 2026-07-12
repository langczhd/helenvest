// ============ 通用树节点 ============
export interface TreeNode {
  name: string;
  title?: string;
  children?: TreeNode[];
}

// ============ 朝代相关 ============
export interface TimelineEvent {
  year: string;
  event: string;
}

export interface FigureNode {
  name: string;
  role: string;
  desc: string;
}

export interface FactCategory {
  category: string;
  items: string[];
}

export interface Dynasty {
  id: string;
  name: string;
  period: string;
  startYear: number;
  endYear: number;
  overview: string;
  timeline: TimelineEvent[];
  government: TreeNode;
  figures: FigureNode[];
  facts: FactCategory[];
}

// ============ 故事相关 ============
export interface StorySection {
  title: string;
  paragraphs: string[];
}

export interface Story {
  id: string;
  title: string;
  dynasty: string;
  summary: string;
  cover: string;
  content: StorySection[];
  audioUrl?: string;
  images: string[];
}

// ============ 战役相关 ============
export interface Faction {
  name: string;
  color: string;
  leader: string;
  army: number;
}

export interface Region {
  name: string;
  faction: number;
  points: [number, number][];
}

export interface Unit {
  id: string;
  type: "general" | "cavalry" | "infantry";
  faction: number;
  name: string;
  count: number;
  position: [number, number];
}

export interface BattlePlace {
  name: string;
  x: number;
  y: number;
  desc?: string;
}

export interface BattleFigure {
  name: string;
  role: string;
  faction: number;
  desc: string;
}

export interface DynamicEvent {
  step: number;
  title: string;
  desc: string;
}

export interface MoveStep {
  step: number;
  title: string;
  desc: string;
  unitMoves: { unitId: string; to: [number, number] }[];
  regionChanges?: { regionIndex: number; faction: number }[];
}

export interface BattleAnalysis {
  strengthCompare: string;
  terrain: string;
  tactics: string;
  keyPoint: string;
  result: string;
}

export interface Battle {
  id: string;
  name: string;
  dynasty: string;
  date: string;
  factions: Faction[];
  places: BattlePlace[];
  figures: BattleFigure[];
  regions: Region[];
  units: Unit[];
  moves: MoveStep[];
  events: DynamicEvent[];
  analysis: BattleAnalysis;
}

// ============ 问答 ============
export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

// ============ 用户 ============
export interface HistoryItem {
  id: string;
  type: "story" | "battle";
  title: string;
  timestamp: number;
}

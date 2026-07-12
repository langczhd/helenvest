import { useEffect, useRef } from "react";
import type { Battle, MoveStep } from "@/types";

interface Props {
  battle: Battle;
  currentStep: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke: string
) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (Math.PI / 2.5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * size;
    const y = cy + Math.sin(angle) * size;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
    const ia = angle + Math.PI / 5;
    ctx.lineTo(cx + Math.cos(ia) * size * 0.4, cy + Math.sin(ia) * size * 0.4);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawTriangle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke: string
) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - size);
  ctx.lineTo(cx + size * 0.866, cy + size * 0.5);
  ctx.lineTo(cx - size * 0.866, cy + size * 0.5);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  ctx.stroke();
}

function drawSquare(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke: string
) {
  ctx.fillStyle = fill;
  ctx.fillRect(cx - size, cy - size, size * 2, size * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  ctx.strokeRect(cx - size, cy - size, size * 2, size * 2);
}

function formatCount(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
  return `${n}`;
}

export default function WarCanvas({ battle, currentStep }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const unitPositionsRef = useRef<Record<string, [number, number]>>({});
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;

    // 初始化单位位置
    const initPositions: Record<string, [number, number]> = {};
    battle.units.forEach((u) => {
      initPositions[u.id] = [...u.position] as [number, number];
    });

    // 计算当前步骤的目标位置
    const targetPositions: Record<string, [number, number]> = {};
    Object.assign(targetPositions, initPositions);
    for (let s = 0; s <= currentStep && s < battle.moves.length; s++) {
      const move: MoveStep = battle.moves[s];
      move.unitMoves.forEach((m) => {
        if (targetPositions[m.unitId]) {
          targetPositions[m.unitId] = [...m.to] as [number, number];
        }
      });
    }

    // 初始化或保留当前显示位置
    if (Object.keys(unitPositionsRef.current).length === 0) {
      battle.units.forEach((u) => {
        unitPositionsRef.current[u.id] = [...u.position] as [number, number];
      });
    }

    // 计算当前势力归属
    const currentRegions = battle.regions.map((r) => ({ ...r }));
    for (let s = 0; s <= currentStep && s < battle.moves.length; s++) {
      const move = battle.moves[s];
      move.regionChanges?.forEach((rc) => {
        if (currentRegions[rc.regionIndex]) {
          currentRegions[rc.regionIndex].faction = rc.faction;
        }
      });
    }

    const draw = () => {
      // 背景
      const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.7);
      bgGrad.addColorStop(0, "#1a1a1a");
      bgGrad.addColorStop(1, "#050505");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 网格
      ctx.strokeStyle = "rgba(212,175,55,0.05)";
      ctx.lineWidth = 0.5;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // 势力区域
      currentRegions.forEach((region) => {
        if (region.points.length < 3) return;
        const faction = battle.factions[region.faction];
        const [r, g, b] = hexToRgb(faction.color);
        ctx.fillStyle = `rgba(${r},${g},${b},0.12)`;
        ctx.strokeStyle = `rgba(${r},${g},${b},0.4)`;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(region.points[0][0], region.points[0][1]);
        region.points.slice(1).forEach((p) => ctx.lineTo(p[0], p[1]));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        // 区域名
        const cx = region.points.reduce((s, p) => s + p[0], 0) / region.points.length;
        const cy = region.points.reduce((s, p) => s + p[1], 0) / region.points.length;
        ctx.fillStyle = `rgba(${r},${g},${b},0.6)`;
        ctx.font = "11px 'Noto Serif SC', serif";
        ctx.textAlign = "center";
        ctx.fillText(region.name, cx, cy);
      });

      // 地点标记
      battle.places.forEach((place) => {
        ctx.beginPath();
        ctx.arc(place.x, place.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#d4af37";
        ctx.fill();
        ctx.strokeStyle = "#f5d76e";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "#f5e6c8";
        ctx.font = "11px 'Noto Serif SC', serif";
        ctx.textAlign = "center";
        ctx.fillText(place.name, place.x, place.y - 10);
      });

      // 单位
      battle.units.forEach((u) => {
        const pos = unitPositionsRef.current[u.id];
        if (!pos) return;
        // lerp
        const target = targetPositions[u.id] || pos;
        pos[0] += (target[0] - pos[0]) * 0.06;
        pos[1] += (target[1] - pos[1]) * 0.06;

        const faction = battle.factions[u.faction];
        const [r, g, b] = hexToRgb(faction.color);
        const fill = `rgba(${r},${g},${b},0.8)`;
        const stroke = faction.color;

        if (u.type === "general") {
          drawStar(ctx, pos[0], pos[1], 7, fill, stroke);
        } else if (u.type === "cavalry") {
          drawTriangle(ctx, pos[0], pos[1], 6, fill, stroke);
        } else {
          drawSquare(ctx, pos[0], pos[1], 5, fill, stroke);
        }

        // 名称
        ctx.fillStyle = "#f5e6c8";
        ctx.font = "9px 'Noto Serif SC', serif";
        ctx.textAlign = "center";
        ctx.fillText(u.name, pos[0], pos[1] + 16);
        ctx.fillStyle = "rgba(212,175,55,0.7)";
        ctx.font = "8px 'Cinzel', serif";
        ctx.fillText(formatCount(u.count), pos[0], pos[1] + 26);
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [battle, currentStep]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={500}
      className="w-full rounded-sm border border-gold-700/30"
      style={{ aspectRatio: "8/5" }}
    />
  );
}

'use client';

import React, { useMemo, useRef, useState } from 'react';
import { RotateCcw, Trash2, Check } from 'lucide-react';
import type { PlotPointFt } from '@/lib/ghmcRules';

export interface DrawnPlotSummary {
  polygon: PlotPointFt[]; // centered around (0,0) in feet, y+ = rear, y- = front road
  widthFt: number;
  depthFt: number;
  areaSqFt: number;
  areaSqYds: number;
  isIrregular: boolean;
}

const GRID_STEP_OPTIONS = [80, 140, 220] as const;

export function analyzePolygonFt(raw: PlotPointFt[]): DrawnPlotSummary | null {
  if (raw.length < 3) return null;

  // Shoelace signed area
  let signed = 0;
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i];
    const b = raw[(i + 1) % raw.length];
    signed += a.x * b.y - b.x * a.y;
  }
  const areaSqFt = Math.max(100, Math.round(Math.abs(signed) / 2));
  const areaSqYds = Math.round(areaSqFt / 9);

  // Normalize to CCW winding so wall normals face cleanly outward
  const ordered = signed < 0 ? [...raw].reverse() : [...raw];

  const xs = ordered.map((p) => p.x);
  const ys = ordered.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const widthFt = Math.max(15, Math.round(maxX - minX));
  const depthFt = Math.max(15, Math.round(maxY - minY));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const polygon = ordered.map((p) => ({
    x: Math.round((p.x - cx) * 10) / 10,
    y: Math.round((p.y - cy) * 10) / 10,
  }));

  const boxArea = widthFt * depthFt;
  const isIrregular = ordered.length > 4 || areaSqFt / Math.max(1, boxArea) < 0.94;

  return { polygon, widthFt, depthFt, areaSqFt, areaSqYds, isIrregular };
}

/**
 * Super user-friendly click-to-trace plot sketchpad.
 * Click corners (snaps cleanly to 5 ft grid), tap first dot to close, drag any corner to reshape.
 */
export function PlotDrawPad({
  onApply,
  activeSummary,
}: {
  onApply: (summary: DrawnPlotSummary | null) => void;
  activeSummary: DrawnPlotSummary | null;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [gridSpanFt, setGridSpanFt] = useState<number>(100);
  const [points, setPoints] = useState<PlotPointFt[]>(() => {
    if (activeSummary) return activeSummary.polygon.map((p) => ({ x: p.x + 50, y: p.y + 50 }));
    return [];
  });
  const [closed, setClosed] = useState<boolean>(Boolean(activeSummary));
  const [hoverFt, setHoverFt] = useState<PlotPointFt | null>(null);
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  const VB_W = 360;
  const VB_H = 270;
  const PAD = 18;
  const innerW = VB_W - PAD * 2;
  const innerH = VB_H - PAD * 2;
  const maxYFt = Math.round((gridSpanFt * innerH) / innerW);
  const snapFt = 5;

  const toSvg = (p: PlotPointFt): [number, number] => [
    PAD + (p.x / gridSpanFt) * innerW,
    // In pad, bottom edge = front road (y = 0), top edge = rear (y = maxYFt)
    VB_H - PAD - (p.y / maxYFt) * innerH,
  ];

  const clientToFt = (clientX: number, clientY: number): PlotPointFt | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const r = svg.getBoundingClientRect();
    const sx = ((clientX - r.left) / r.width) * VB_W;
    const sy = ((clientY - r.top) / r.height) * VB_H;
    const rawX = ((sx - PAD) / innerW) * gridSpanFt;
    const rawY = ((VB_H - PAD - sy) / innerH) * maxYFt;
    const x = Math.max(0, Math.min(gridSpanFt, Math.round(rawX / snapFt) * snapFt));
    const y = Math.max(0, Math.min(maxYFt, Math.round(rawY / snapFt) * snapFt));
    return { x, y };
  };

  const commitShape = (pts: PlotPointFt[], isClosed: boolean) => {
    setPoints(pts);
    setClosed(isClosed);
    if (isClosed && pts.length >= 3) {
      onApply(analyzePolygonFt(pts));
    } else if (!isClosed) {
      onApply(null);
    }
  };

  const loadTemplate = (kind: 'rect' | 'lshape' | 'taper') => {
    const s = gridSpanFt;
    const my = maxYFt;
    let pts: PlotPointFt[];
    if (kind === 'rect') {
      const w = Math.round((s * 0.5) / 5) * 5;
      const d = Math.round((my * 0.72) / 5) * 5;
      const ox = Math.round(((s - w) / 2) / 5) * 5;
      const oy = Math.round(((my - d) / 2) / 5) * 5;
      pts = [
        { x: ox, y: oy },
        { x: ox + w, y: oy },
        { x: ox + w, y: oy + d },
        { x: ox, y: oy + d },
      ];
    } else if (kind === 'lshape') {
      const ox = Math.round((s * 0.2) / 5) * 5;
      const oy = Math.round((my * 0.14) / 5) * 5;
      const w = Math.round((s * 0.6) / 5) * 5;
      const d = Math.round((my * 0.72) / 5) * 5;
      pts = [
        { x: ox, y: oy },
        { x: ox + w, y: oy },
        { x: ox + w, y: oy + Math.round((d * 0.55) / 5) * 5 },
        { x: ox + Math.round((w * 0.55) / 5) * 5, y: oy + Math.round((d * 0.55) / 5) * 5 },
        { x: ox + Math.round((w * 0.55) / 5) * 5, y: oy + d },
        { x: ox, y: oy + d },
      ];
    } else {
      const ox = Math.round((s * 0.22) / 5) * 5;
      const oy = Math.round((my * 0.14) / 5) * 5;
      const w = Math.round((s * 0.55) / 5) * 5;
      const d = Math.round((my * 0.72) / 5) * 5;
      pts = [
        { x: ox, y: oy },
        { x: ox + w, y: oy },
        { x: ox + Math.round((w * 0.85) / 5) * 5, y: oy + d },
        { x: ox + Math.round((w * 0.1) / 5) * 5, y: oy + d },
      ];
    }
    commitShape(pts, true);
  };

  const liveSummary = useMemo(
    () => (closed && points.length >= 3 ? analyzePolygonFt(points) : null),
    [closed, points]
  );

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (dragIdx !== null || closed) return;
    const p = clientToFt(e.clientX, e.clientY);
    if (!p) return;

    // Close automatically if tapping near the first corner!
    if (points.length >= 3 && Math.hypot(p.x - points[0].x, p.y - points[0].y) <= snapFt * 1.4) {
      commitShape(points, true);
      return;
    }

    // Ignore duplicate consecutive click
    const last = points[points.length - 1];
    if (last && last.x === p.x && last.y === p.y) return;

    setPoints((prev) => [...prev, p]);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = clientToFt(e.clientX, e.clientY);
    if (!p) return;
    setHoverFt(p);
    if (dragIdx !== null) {
      const next = points.map((pt, i) => (i === dragIdx ? p : pt));
      setPoints(next);
      if (closed) {
        onApply(analyzePolygonFt(next));
      }
    }
  };

  const handlePointerUp = () => {
    setDragIdx(null);
  };

  const gridLines: number[] = [];
  for (let x = 0; x <= gridSpanFt; x += 10) gridLines.push(x);
  const gridY: number[] = [];
  for (let y = 0; y <= maxYFt; y += 10) gridY.push(y);

  const polyStr = points.map((p) => toSvg(p).join(',')).join(' ');

  return (
    <div className="space-y-3">
      {/* Top helper + scale toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11.5px] text-[#6E6E73]">
          {closed
            ? 'Drag any dot to adjust your plot boundary.'
            : points.length === 0
              ? 'Tap corners to trace your plot (snaps to 5 ft).'
              : 'Keep tapping corners, then tap dot 1 to close.'}
        </span>
        <div className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F7] p-0.5 text-[10.5px] font-mono">
          {GRID_STEP_OPTIONS.map((span) => (
            <button
              key={span}
              type="button"
              onClick={() => {
                setGridSpanFt(span);
                commitShape([], false);
              }}
              className={`px-2 py-0.5 rounded-full transition-colors ${
                gridSpanFt === span
                  ? 'bg-white text-[#0B0C10] shadow-sm font-semibold'
                  : 'text-[#6E6E73] hover:text-[#0B0C10]'
              }`}
            >
              {span}ft
            </button>
          ))}
        </div>
      </div>

      {/* Tactile Minimal Grid Pad */}
      <div className="rounded-2xl border border-black/[0.1] bg-[#FAFAFC] overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="w-full h-auto block select-none touch-none cursor-crosshair"
          onClick={handleSvgClick}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            setHoverFt(null);
            setDragIdx(null);
          }}
          role="application"
          aria-label="Interactive plot drawing pad"
        >
          {/* Quiet architectural dot/line grid */}
          {gridLines.map((x) => {
            const [sx, sy0] = toSvg({ x, y: 0 });
            const [, sy1] = toSvg({ x, y: maxYFt });
            return (
              <line
                key={`gx-${x}`}
                x1={sx}
                y1={sy0}
                x2={sx}
                y2={sy1}
                stroke="rgba(11,12,16,0.06)"
                strokeWidth={x % 20 === 0 ? 0.9 : 0.5}
              />
            );
          })}
          {gridY.map((y) => {
            const [sx0, sy] = toSvg({ x: 0, y });
            const [sx1] = toSvg({ x: gridSpanFt, y });
            return (
              <line
                key={`gy-${y}`}
                x1={sx0}
                y1={sy}
                x2={sx1}
                y2={sy}
                stroke="rgba(11,12,16,0.06)"
                strokeWidth={y % 20 === 0 ? 0.9 : 0.5}
              />
            );
          })}

          {/* Front road guide bar along bottom */}
          <rect x={PAD} y={VB_H - PAD + 2} width={innerW} height={11} rx={3} fill="#DDE1E8" />
          <text
            x={VB_W / 2}
            y={VB_H - PAD + 10.5}
            textAnchor="middle"
            fontSize="7"
            fontFamily="ui-monospace, monospace"
            fontWeight="700"
            fill="#555C6D"
            letterSpacing="0.14em"
          >
            FRONT ROAD SIDE
          </text>

          {/* Filled closed plot OR open polyline */}
          {closed && points.length >= 3 ? (
            <polygon
              points={polyStr}
              fill="#DCEAD7"
              fillOpacity="0.82"
              stroke="#1C1C72"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ) : (
            points.length >= 2 && (
              <polyline
                points={polyStr}
                fill="none"
                stroke="#1C1C72"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            )
          )}

          {/* Rubber-band preview line to cursor */}
          {!closed && points.length >= 1 && hoverFt && (
            <>
              <line
                x1={toSvg(points[points.length - 1])[0]}
                y1={toSvg(points[points.length - 1])[1]}
                x2={toSvg(hoverFt)[0]}
                y2={toSvg(hoverFt)[1]}
                stroke="#1C1C72"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.6"
              />
              <circle
                cx={toSvg(hoverFt)[0]}
                cy={toSvg(hoverFt)[1]}
                r="4"
                fill="none"
                stroke="#1C1C72"
                strokeWidth="1.2"
                opacity="0.5"
              />
            </>
          )}

          {/* Live edge lengths in ft */}
          {points.map((a, i) => {
            if (!closed && i === points.length - 1) return null;
            const b = points[(i + 1) % points.length];
            const lenFt = Math.round(Math.hypot(b.x - a.x, b.y - a.y));
            if (lenFt < 5) return null;
            const [ax, ay] = toSvg(a);
            const [bx, by] = toSvg(b);
            const mx = (ax + bx) / 2;
            const my = (ay + by) / 2;
            return (
              <g key={`len-${i}`} style={{ pointerEvents: 'none' }}>
                <rect
                  x={mx - 16}
                  y={my - 7}
                  width="32"
                  height="14"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="rgba(28,28,114,0.18)"
                  strokeWidth="0.6"
                />
                <text
                  x={mx}
                  y={my + 3}
                  textAnchor="middle"
                  fontSize="8"
                  fontFamily="ui-monospace, monospace"
                  fontWeight="700"
                  fill="#1C1C72"
                >
                  {lenFt}&apos;
                </text>
              </g>
            );
          })}

          {/* Corner vertex handles (draggable!) */}
          {points.map((p, i) => {
            const [sx, sy] = toSvg(p);
            const isFirst = i === 0 && !closed && points.length >= 3;
            return (
              <g
                key={`v-${i}`}
                transform={`translate(${sx} ${sy})`}
                className="cursor-grab active:cursor-grabbing"
                onPointerDown={(e) => {
                  if (closed) {
                    e.stopPropagation();
                    setDragIdx(i);
                  }
                }}
                onClick={(e) => {
                  if (isFirst) {
                    e.stopPropagation();
                    commitShape(points, true);
                  }
                }}
              >
                <circle
                  r={isFirst ? 8 : 6}
                  fill={isFirst ? '#1C1C72' : '#FFFFFF'}
                  stroke="#1C1C72"
                  strokeWidth="2"
                />
                {i === 0 && (
                  <text
                    y="3"
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="700"
                    fill={isFirst ? '#FFFFFF' : '#1C1C72'}
                  >
                    1
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Quick 1-tap shape templates + Undo/Close/Clear */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => loadTemplate('rect')}
            className="px-2.5 py-1 rounded-full bg-[#F5F5F7] hover:bg-black/[0.08] text-[11.5px] font-medium text-[#0B0C10]"
          >
            Rectangle
          </button>
          <button
            type="button"
            onClick={() => loadTemplate('lshape')}
            className="px-2.5 py-1 rounded-full bg-[#F5F5F7] hover:bg-black/[0.08] text-[11.5px] font-medium text-[#0B0C10]"
          >
            L-Shape
          </button>
          <button
            type="button"
            onClick={() => loadTemplate('taper')}
            className="px-2.5 py-1 rounded-full bg-[#F5F5F7] hover:bg-black/[0.08] text-[11.5px] font-medium text-[#0B0C10]"
          >
            Tapered
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {!closed && points.length >= 3 && (
            <button
              type="button"
              onClick={() => commitShape(points, true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B0C10] text-white text-[11.5px] font-medium"
            >
              <Check className="w-3 h-3" aria-hidden="true" />
              Close
            </button>
          )}
          {points.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (closed) {
                  commitShape(points, false);
                } else {
                  setPoints((prev) => prev.slice(0, -1));
                }
              }}
              className="p-1.5 rounded-full bg-[#F5F5F7] hover:bg-black/[0.08] text-[#55575E]"
              aria-label="Undo last corner"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          {points.length > 0 && (
            <button
              type="button"
              onClick={() => commitShape([], false)}
              className="p-1.5 rounded-full bg-[#F5F5F7] hover:bg-red-50 text-[#55575E] hover:text-red-600"
              aria-label="Clear drawing"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Crisp assumed-plot readout */}
      {liveSummary && (
        <div className="rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[12px] flex items-center justify-between gap-2">
          <div>
            <span className="font-semibold text-[#0B0C10] tabular-nums">
              Assumed {liveSummary.areaSqYds} sq yd ({liveSummary.areaSqFt.toLocaleString('en-IN')} sq ft)
            </span>
            <span className="block text-[11px] text-[#6E6E73] tabular-nums">
              Span ~{liveSummary.widthFt}&apos; × {liveSummary.depthFt}&apos; · {liveSummary.polygon.length} corners · Applied to 3D model
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-semibold shrink-0">
            Live
          </span>
        </div>
      )}
    </div>
  );
}

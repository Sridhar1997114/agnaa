'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { evaluateGhmcRules, type GhmcCheckResult, type PlotPointFt } from '@/lib/ghmcRules';

export type FacingDir = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';
export type FinishTier = 'economic' | 'standard' | 'premium';
export type StageViewMode = 'exterior' | 'blocks';
export type StandardKey =
  | 'outer-wall'
  | 'inner-wall'
  | 'slab'
  | 'plinth'
  | 'stair'
  | 'parapet'
  | 'compound'
  | 'setback'
  | 'window';

export interface PlotConfig {
  facing: FacingDir;
  widthFt: number;
  depthFt: number;
  roadWidthFt: number;
  isCorner: boolean;
  floors: number; // 1..10 habitable floors (1 = G+0 / S+1, up to G+9 / S+10)
  hasStilt: boolean;
  finishTier: FinishTier;
  customPolygon?: PlotPointFt[]; // optional drawn boundary centered at (0,0) in feet
  customAreaSqFt?: number; // exact Shoelace area in sq ft
}

export const FACING_OPTIONS: Array<{
  dir: FacingDir;
  label: string;
  hint: string;
  angle: number;
}> = [
  { dir: 'N', label: 'North', hint: 'Soft even daylight', angle: 0 },
  { dir: 'NE', label: 'North-East', hint: 'Bright morning light', angle: 45 },
  { dir: 'E', label: 'East', hint: 'Gentle sunrise entry', angle: 90 },
  { dir: 'SE', label: 'South-East', hint: 'Warm morning sun', angle: 135 },
  { dir: 'S', label: 'South', hint: 'Best with deep eaves', angle: 180 },
  { dir: 'SW', label: 'South-West', hint: 'Shaded rear ideal', angle: 225 },
  { dir: 'W', label: 'West', hint: 'Evening sun shading', angle: 270 },
  { dir: 'NW', label: 'North-West', hint: 'Cross-breeze edge', angle: 315 },
];

export const PLOT_PRESETS = [
  { label: '150', unit: 'sq yd', w: 30, d: 45 },
  { label: '200', unit: 'sq yd', w: 30, d: 60 },
  { label: '300', unit: 'sq yd', w: 45, d: 60 },
  { label: '400', unit: 'sq yd', w: 45, d: 80 },
  { label: '500', unit: 'sq yd', w: 50, d: 90 },
  { label: '600', unit: 'sq yd', w: 60, d: 90 },
] as const;

export const ROAD_WIDTH_OPTIONS = [25, 30, 40, 60, 80, 100] as const;

export const FINISH_OPTIONS: Array<{
  key: FinishTier;
  label: string;
  rate: number;
  note: string;
  swatch: string;
  accent: string;
}> = [
  {
    key: 'economic',
    label: 'Economic',
    rate: 1700,
    note: 'Clean plaster, durable vitrified & UPVC',
    swatch: '#ECEBE6',
    accent: '#9DA4B0',
  },
  {
    key: 'standard',
    label: 'Standard',
    rate: 2150,
    note: 'Warm limestone, timber fins & slim glazing',
    swatch: '#E7DDD0',
    accent: '#9C6F47',
  },
  {
    key: 'premium',
    label: 'Premium',
    rate: 2400,
    note: 'Terracotta jali, stone courts & rooftop deck',
    swatch: '#C97B58',
    accent: '#6B3B2A',
  },
];

export interface BuildingStandardItem {
  key: StandardKey;
  num: string;
  label: string;
  spec: string;
  note: string;
  color: string;
}

export const BUILDING_STANDARDS: BuildingStandardItem[] = [
  {
    key: 'outer-wall',
    num: '1',
    label: 'Outer Wall',
    spec: '9" (230 mm)',
    note: 'Brick or 200 mm AAC shell for heat & weather',
    color: '#C97B58',
  },
  {
    key: 'inner-wall',
    num: '2',
    label: 'Inner Wall',
    spec: '4.5" (115 mm)',
    note: 'Slim room partition or 100 mm AAC block',
    color: '#6E879E',
  },
  {
    key: 'slab',
    num: '3',
    label: 'RCC Slab',
    spec: '5"–6" thick',
    note: '125–150 mm reinforced concrete floor plate',
    color: '#9AA3B2',
  },
  {
    key: 'plinth',
    num: '4',
    label: 'Plinth',
    spec: "+2'0\" (600 mm)",
    note: 'Raised above road for rain & drainage safety',
    color: '#B8AC99',
  },
  {
    key: 'stair',
    num: '5',
    label: 'Stair Core',
    spec: '6" × 11" step',
    note: 'Max 6" riser, 10"–12" tread, clear headroom',
    color: '#1C1C72',
  },
  {
    key: 'parapet',
    num: '6',
    label: 'Parapet',
    spec: "3'3\" (1.0 m)",
    note: 'Minimum terrace safety wall height (NBC)',
    color: '#7D8696',
  },
  {
    key: 'compound',
    num: '7',
    label: 'Compound Wall',
    spec: "5'6\" (1.65 m)",
    note: 'Boundary wall with open front gate entry',
    color: '#8DA194',
  },
  {
    key: 'setback',
    num: '8',
    label: 'Open Setbacks',
    spec: 'Open Margin',
    note: 'Clear front, side & rear space for air and light',
    color: '#8FBF93',
  },
];

const TIER_PALETTE: Record<
  FinishTier,
  {
    wall: string;
    slab: string;
    parapet: string;
    roof: string;
    louver: string;
    glass: string;
    glassGlow: string;
    pergola: string;
  }
> = {
  economic: {
    wall: '#F0EFEA',
    slab: '#E3E5EA',
    parapet: '#E8E8E4',
    roof: '#E6E7EC',
    louver: '#8D95A5',
    glass: '#8DA6BF',
    glassGlow: '#D2E4F5',
    pergola: '#7E8696',
  },
  standard: {
    wall: '#F2EAE0',
    slab: '#E5DBCC',
    parapet: '#ECE3D6',
    roof: '#E1D8CA',
    louver: '#9C6E46',
    glass: '#627B96',
    glassGlow: '#C3D8EC',
    pergola: '#7A5434',
  },
  premium: {
    wall: '#EEE6DC',
    slab: '#C97B58',
    parapet: '#BE6E4C',
    roof: '#D3C9BC',
    louver: '#944A31',
    glass: '#3E566E',
    glassGlow: '#F2C98A',
    pergola: '#5C3A29',
  },
};

export function computePlotMetrics(config: PlotConfig) {
  const ghmc: GhmcCheckResult = evaluateGhmcRules({
    widthFt: config.widthFt,
    depthFt: config.depthFt,
    roadWidthFt: config.roadWidthFt,
    isCorner: config.isCorner,
    floors: config.floors,
    hasStilt: config.hasStilt,
    customAreaSqFt: config.customAreaSqFt,
  });
  const builtUpSqFt = Math.round(ghmc.buildableFootprintSqFt * config.floors);
  const finish = FINISH_OPTIONS.find((f) => f.key === config.finishTier) || FINISH_OPTIONS[1];
  const lowEstimate = Math.round((builtUpSqFt * finish.rate * 0.92) / 100000) * 100000;
  const highEstimate = Math.round((builtUpSqFt * finish.rate * 1.1) / 100000) * 100000;
  const midEstimate = Math.round((lowEstimate + highEstimate) / 2);

  let budgetBracket = '₹50 L – ₹1.5 Cr';
  if (midEstimate < 5000000) budgetBracket = 'Under ₹50 Lakhs';
  else if (midEstimate < 15000000) budgetBracket = '₹50 L – ₹1.5 Cr';
  else if (midEstimate < 40000000) budgetBracket = '₹1.5 Cr – ₹4 Cr';
  else budgetBracket = '₹4 Cr+';

  const floorLabel = config.hasStilt ? `Stilt + ${config.floors}` : `G + ${config.floors - 1}`;

  return {
    areaSqFt: ghmc.areaSqFt,
    areaSqYds: ghmc.areaSqYds,
    areaSqM: ghmc.areaSqM,
    builtUpSqFt,
    finish,
    lowEstimate,
    highEstimate,
    midEstimate,
    budgetBracket,
    floorLabel,
    ghmc,
  };
}

export function fmtLakhsCr(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  return `₹${(amount / 100000).toFixed(1)} L`;
}

// ---------------------------------------------------------------------------
// Minimal Pure-TS 3D Orthographic Projection Engine (0 external deps, 60fps)
// World axes:
//   x = left (-W/2) -> right (+W/2) standing on front road facing building
//   y = front road (-D/2) -> rear garden (+D/2)
//   z = ground (0) -> sky (+Z)
// ---------------------------------------------------------------------------

type Vec3 = [number, number, number];

interface Camera {
  eye: Vec3;
  right: Vec3;
  up: Vec3;
  cx: number;
  cy: number;
  scale: number;
}

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function makeCamera(yawDeg: number, pitchDeg: number, cx: number, cy: number, scale: number): Camera {
  const yr = (yawDeg * Math.PI) / 180;
  const pr = (pitchDeg * Math.PI) / 180;
  const cp = Math.cos(pr);
  const sp = Math.sin(pr);
  const sy = Math.sin(yr);
  const cyaw = Math.cos(yr);

  const eye: Vec3 = [sy * cp, -cyaw * cp, sp];
  const right: Vec3 = [cyaw, sy, 0];
  const up: Vec3 = [-sy * sp, cyaw * sp, cp];
  return { eye, right, up, cx, cy, scale };
}

function project(cam: Camera, p: Vec3): [number, number] {
  return [cam.cx + dot(p, cam.right) * cam.scale, cam.cy - dot(p, cam.up) * cam.scale];
}

function pts(list: Array<[number, number]>): string {
  return list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shadeHex(hex: string, normal: Vec3, sunDir: Vec3, strength = 0.24): string {
  const [r, g, b] = hexToRgb(hex);
  const ndotl = Math.max(0, dot(normal, sunDir));
  const skyLift = Math.max(0, normal[2]) * 0.1;
  const factor = Math.min(1.1, 0.78 + ndotl * strength + skyLift);
  const nr = Math.min(255, Math.round(r * factor));
  const ng = Math.min(255, Math.round(g * factor));
  const nb = Math.min(255, Math.round(b * factor));
  return `rgb(${nr},${ng},${nb})`;
}

// Compute a 2D affine SVG matrix placing local (u right, v down) flat on a 3D plane
function planeMatrix(
  cam: Camera,
  origin: Vec3,
  axisU: Vec3,
  axisVUp: Vec3,
  allowFlip = false
): string {
  let u = axisU;
  let v = axisVUp;
  let ux = dot(u, cam.right);
  let uy = -dot(u, cam.up);
  // Keep ground/wall typography readable & never upside-down when orbiting 360°
  if (allowFlip && ux < -0.02) {
    u = [-u[0], -u[1], -u[2]];
    v = [-v[0], -v[1], -v[2]];
    ux = -ux;
    uy = -uy;
  }
  const vx = -dot(v, cam.right);
  const vy = dot(v, cam.up);
  const [tx, ty] = project(cam, origin);
  return `matrix(${(ux * cam.scale).toFixed(4)} ${(uy * cam.scale).toFixed(4)} ${(vx * cam.scale).toFixed(4)} ${(vy * cam.scale).toFixed(4)} ${tx.toFixed(1)} ${ty.toFixed(1)})`;
}

function shortestAngleDiff(from: number, to: number): number {
  let d = ((to - from + 540) % 360) - 180;
  if (d < -180) d += 360;
  return d;
}

function normYaw(yaw: number): number {
  let y = ((yaw + 180) % 360) - 180;
  if (y <= -180) y += 360;
  return y;
}

interface DrawItem {
  layer: number;
  depth: number;
  kind: 'poly' | 'line' | 'tree' | 'text';
  points?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  strokeDash?: string;
  opacity?: number;
  // line fields
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  // tree fields
  tx?: number;
  ty?: number;
  ts?: number;
  // text fields
  matrix?: string;
  text?: string;
  fontSize?: number;
  textFill?: string;
  badgeW?: number;
  badgeH?: number;
  badgeFill?: string;
}

interface BoxOpts {
  layer?: number;
  depthBias?: number;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  skipTop?: boolean;
  skipFront?: boolean;
  skipBack?: boolean;
  skipLeft?: boolean;
  skipRight?: boolean;
  skipBottom?: boolean;
  topColor?: string;
  unshaded?: boolean;
  flatShade?: number;
}

function createSceneCollector(cam: Camera, sunDir: Vec3) {
  const items: DrawItem[] = [];

  const pushPoly = (
    verts: Vec3[],
    normal: Vec3,
    fill: string,
    opts: {
      layer?: number;
      depthBias?: number;
      stroke?: string;
      strokeWidth?: number;
      strokeDash?: string;
      opacity?: number;
      unshaded?: boolean;
      cull?: boolean;
      shadeStrength?: number;
    } = {}
  ) => {
    if (opts.cull !== false && dot(normal, cam.eye) <= 0.002) return;
    const cx = verts.reduce((s, p) => s + p[0], 0) / verts.length;
    const cy = verts.reduce((s, p) => s + p[1], 0) / verts.length;
    const cz = verts.reduce((s, p) => s + p[2], 0) / verts.length;
    const depth = dot([cx, cy, cz], cam.eye) + (opts.depthBias || 0);
    const finalFill = opts.unshaded
      ? fill
      : shadeHex(fill, normal, sunDir, opts.shadeStrength ?? 0.24);
    items.push({
      layer: opts.layer ?? 4,
      depth,
      kind: 'poly',
      points: pts(verts.map((v) => project(cam, v))),
      fill: finalFill,
      stroke: opts.stroke ?? finalFill,
      strokeWidth: opts.strokeWidth ?? 0.55,
      strokeDash: opts.strokeDash,
      opacity: opts.opacity ?? 1,
    });
  };

  const addBox = (
    x0: number,
    x1: number,
    y0: number,
    y1: number,
    z0: number,
    z1: number,
    color: string,
    opts: BoxOpts = {}
  ) => {
    const base = {
      layer: opts.layer ?? 4,
      depthBias: opts.depthBias ?? 0,
      stroke: opts.stroke,
      strokeWidth: opts.strokeWidth ?? 0.55,
      opacity: opts.opacity ?? 1,
      unshaded: opts.unshaded,
      shadeStrength: opts.flatShade ?? 0.24,
    };
    if (!opts.skipBottom) {
      pushPoly(
        [
          [x0, y0, z0],
          [x1, y0, z0],
          [x1, y1, z0],
          [x0, y1, z0],
        ],
        [0, 0, -1],
        color,
        base
      );
    }
    if (!opts.skipTop) {
      pushPoly(
        [
          [x0, y0, z1],
          [x1, y0, z1],
          [x1, y1, z1],
          [x0, y1, z1],
        ],
        [0, 0, 1],
        opts.topColor || color,
        base
      );
    }
    if (!opts.skipFront) {
      // y = y0, normal (0, -1, 0)
      pushPoly(
        [
          [x0, y0, z0],
          [x1, y0, z0],
          [x1, y0, z1],
          [x0, y0, z1],
        ],
        [0, -1, 0],
        color,
        base
      );
    }
    if (!opts.skipBack) {
      // y = y1, normal (0, 1, 0)
      pushPoly(
        [
          [x1, y1, z0],
          [x0, y1, z0],
          [x0, y1, z1],
          [x1, y1, z1],
        ],
        [0, 1, 0],
        color,
        base
      );
    }
    if (!opts.skipLeft) {
      // x = x0, normal (-1, 0, 0)
      pushPoly(
        [
          [x0, y1, z0],
          [x0, y0, z0],
          [x0, y0, z1],
          [x0, y1, z1],
        ],
        [-1, 0, 0],
        color,
        base
      );
    }
    if (!opts.skipRight) {
      // x = x1, normal (1, 0, 0)
      pushPoly(
        [
          [x1, y0, z0],
          [x1, y1, z0],
          [x1, y1, z1],
          [x1, y0, z1],
        ],
        [1, 0, 0],
        color,
        base
      );
    }
  };

  const addLine = (
    a: Vec3,
    b: Vec3,
    stroke: string,
    strokeWidth = 1,
    opts: { layer?: number; depthBias?: number; strokeDash?: string; opacity?: number; cullNormal?: Vec3 } = {}
  ) => {
    if (opts.cullNormal && dot(opts.cullNormal, cam.eye) <= 0.01) return;
    const [x1, y1] = project(cam, a);
    const [x2, y2] = project(cam, b);
    const mid: Vec3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    items.push({
      layer: opts.layer ?? 4,
      depth: dot(mid, cam.eye) + (opts.depthBias ?? 0),
      kind: 'line',
      x1,
      y1,
      x2,
      y2,
      stroke,
      strokeWidth,
      strokeDash: opts.strokeDash,
      opacity: opts.opacity ?? 1,
    });
  };

  const addTree = (x: number, y: number, z: number, scale: number, opacity = 1) => {
    const [tx, ty] = project(cam, [x, y, z]);
    items.push({
      layer: 4,
      depth: dot([x, y, z + 6 * scale], cam.eye),
      kind: 'tree',
      tx,
      ty,
      ts: scale * cam.scale,
      opacity,
    });
  };

  const addPlaneText = (
    origin: Vec3,
    axisU: Vec3,
    axisVUp: Vec3,
    text: string,
    opts: {
      layer?: number;
      depthBias?: number;
      fontSize?: number;
      textFill?: string;
      badgeW?: number;
      badgeH?: number;
      badgeFill?: string;
      opacity?: number;
    } = {}
  ) => {
    items.push({
      layer: opts.layer ?? 3,
      depth: dot(origin, cam.eye) + (opts.depthBias ?? 0),
      kind: 'text',
      matrix: planeMatrix(cam, origin, axisU, axisVUp, true),
      text,
      fontSize: opts.fontSize ?? 9,
      textFill: opts.textFill ?? '#474E5E',
      badgeW: opts.badgeW,
      badgeH: opts.badgeH,
      badgeFill: opts.badgeFill,
      opacity: opts.opacity ?? 1,
    });
  };

  return { items, pushPoly, addBox, addLine, addTree, addPlaneText };
}

// ---------------------------------------------------------------------------
// Minimal 3D Interactive ViewCube (Fusion / Rhino style, clean Apple frosted)
// ---------------------------------------------------------------------------

interface CubeFaceDef {
  id: string;
  label: string;
  normal: Vec3;
  u: Vec3;
  v: Vec3;
  verts: Vec3[];
  snapYaw: number;
  snapPitch: number;
}

const CUBE_FACES: CubeFaceDef[] = [
  {
    id: 'front',
    label: 'FRONT',
    normal: [0, -1, 0],
    u: [1, 0, 0],
    v: [0, 0, 1],
    verts: [
      [-1, -1, -1],
      [1, -1, -1],
      [1, -1, 1],
      [-1, -1, 1],
    ],
    snapYaw: 0,
    snapPitch: 0,
  },
  {
    id: 'right',
    label: 'RIGHT',
    normal: [1, 0, 0],
    u: [0, 1, 0],
    v: [0, 0, 1],
    verts: [
      [1, -1, -1],
      [1, 1, -1],
      [1, 1, 1],
      [1, -1, 1],
    ],
    snapYaw: 90,
    snapPitch: 0,
  },
  {
    id: 'back',
    label: 'BACK',
    normal: [0, 1, 0],
    u: [-1, 0, 0],
    v: [0, 0, 1],
    verts: [
      [1, 1, -1],
      [-1, 1, -1],
      [-1, 1, 1],
      [1, 1, 1],
    ],
    snapYaw: 180,
    snapPitch: 0,
  },
  {
    id: 'left',
    label: 'LEFT',
    normal: [-1, 0, 0],
    u: [0, -1, 0],
    v: [0, 0, 1],
    verts: [
      [-1, 1, -1],
      [-1, -1, -1],
      [-1, -1, 1],
      [-1, 1, 1],
    ],
    snapYaw: -90,
    snapPitch: 0,
  },
  {
    id: 'top',
    label: 'TOP',
    normal: [0, 0, 1],
    u: [1, 0, 0],
    v: [0, 1, 0],
    verts: [
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ],
    snapYaw: 0,
    snapPitch: 89.2,
  },
  {
    id: 'bottom',
    label: '',
    normal: [0, 0, -1],
    u: [1, 0, 0],
    v: [0, -1, 0],
    verts: [
      [-1, 1, -1],
      [1, 1, -1],
      [1, -1, -1],
      [-1, -1, -1],
    ],
    snapYaw: 0,
    snapPitch: 0,
  },
];

const CUBE_CORNERS: Array<{ id: string; pos: Vec3; yaw: number; pitch: number; title: string }> = [
  { id: 'fr', pos: [1, -1, 1], yaw: 40, pitch: 26, title: 'Front-right 3/4 view' },
  { id: 'fl', pos: [-1, -1, 1], yaw: -40, pitch: 26, title: 'Front-left 3/4 view' },
  { id: 'br', pos: [1, 1, 1], yaw: 140, pitch: 26, title: 'Rear-right 3/4 view' },
  { id: 'bl', pos: [-1, 1, 1], yaw: -140, pitch: 26, title: 'Rear-left 3/4 view' },
];

function ViewCube({
  yaw,
  pitch,
  onSnap,
  onDragDelta,
}: {
  yaw: number;
  pitch: number;
  onSnap: (targetYaw: number, targetPitch: number) => void;
  onDragDelta: (dx: number, dy: number) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const dragRef = useRef<{
    x: number;
    y: number;
    moved: boolean;
    captured: boolean;
    snap: { yaw: number; pitch: number } | null;
  } | null>(null);
  const cam = makeCamera(yaw, pitch, 46, 46, 18.5);
  const sunDir = normalize([0.45, -0.55, 0.85]);

  const visibleFaces = CUBE_FACES.filter((f) => dot(f.normal, cam.eye) > 0.02).sort(
    (a, b) => dot(a.normal, cam.eye) - dot(b.normal, cam.eye)
  );

  const visibleCorners = CUBE_CORNERS.filter((c) => dot(normalize(c.pos), cam.eye) > 0.2);

  const handlePointerDown = (
    e: React.PointerEvent<SVGSVGElement>,
    snap: { yaw: number; pitch: number } | null = null
  ) => {
    e.stopPropagation();
    dragRef.current = { x: e.clientX, y: e.clientY, moved: false, captured: false, snap };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > 3) {
      dragRef.current.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        dragRef.current.captured = true;
      } catch {}
    }
    if (dragRef.current.moved) {
      dragRef.current.x = e.clientX;
      dragRef.current.y = e.clientY;
      onDragDelta(dx, dy);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const state = dragRef.current;
    if (!state) return;
    dragRef.current = null;
    if (state.captured) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
    }
    if (!state.moved && state.snap) {
      onSnap(state.snap.yaw, state.snap.pitch);
    }
  };

  const isIso = Math.abs(shortestAngleDiff(yaw, 36)) < 2 && Math.abs(pitch - 26) < 2;

  return (
    <div
      className="flex flex-col items-center gap-1 select-none"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="relative rounded-2xl bg-white/84 backdrop-blur-md border border-black/[0.06] shadow-[0_8px_26px_rgba(11,12,16,0.06)] p-1">
        <svg
          width="92"
          height="92"
          viewBox="0 0 92 92"
          className="block touch-none cursor-grab active:cursor-grabbing"
          aria-label="3D view orientation cube — click a face to snap angle or drag to rotate"
          onPointerDown={(e) => handlePointerDown(e, null)}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {visibleFaces.map((f) => {
            const poly = pts(f.verts.map((v) => project(cam, v)));
            const ndot = dot(f.normal, cam.eye);
            const activeSnap =
              Math.abs(shortestAngleDiff(yaw, f.snapYaw)) < 1.5 &&
              Math.abs(pitch - f.snapPitch) < 1.5;
            const isHover = hovered === f.id;
            const baseHex = activeSnap ? '#E4E7F7' : isHover ? '#ECEFF8' : '#F8F9FB';
            const fill = shadeHex(baseHex, f.normal, sunDir, 0.16);
            const labelOpacity = Math.max(0, Math.min(1, (ndot - 0.15) / 0.25));
            const mat = planeMatrix(cam, f.normal, f.u, f.v, false);
            return (
              <g
                key={f.id}
                className="cursor-pointer"
                onMouseEnter={() => setHovered(f.id)}
                onMouseLeave={() => setHovered(null)}
                onPointerDown={(e) => {
                  const svg = e.currentTarget.ownerSVGElement;
                  if (svg) {
                    e.stopPropagation();
                    dragRef.current = {
                      x: e.clientX,
                      y: e.clientY,
                      moved: false,
                      captured: false,
                      snap: { yaw: f.snapYaw, pitch: f.snapPitch },
                    };
                  }
                }}
              >
                <polygon
                  points={poly}
                  fill={fill}
                  stroke={activeSnap || isHover ? '#1C1C72' : 'rgba(11,12,16,0.22)'}
                  strokeWidth={activeSnap ? 1.2 : 0.8}
                  strokeLinejoin="round"
                />
                {f.label && labelOpacity > 0.05 && (
                  <g transform={mat} opacity={labelOpacity} style={{ pointerEvents: 'none' }}>
                    <text
                      x="0"
                      y="0.16"
                      textAnchor="middle"
                      fontSize="0.46"
                      fontWeight="700"
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                      fill={activeSnap || isHover ? '#1C1C72' : '#4B505C'}
                      letterSpacing="0.03"
                    >
                      {f.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Subtle clickable corner dots for instant 3/4 isometric angles */}
          {visibleCorners.map((c) => {
            const [cx, cy] = project(cam, c.pos);
            const isHover = hovered === c.id;
            return (
              <circle
                key={c.id}
                cx={cx}
                cy={cy}
                r={isHover ? 4.4 : 3.1}
                fill={isHover ? '#1C1C72' : 'rgba(11,12,16,0.14)'}
                stroke="#FFFFFF"
                strokeWidth="0.9"
                className="cursor-pointer transition-colors"
                onMouseEnter={() => setHovered(c.id)}
                onMouseLeave={() => setHovered(null)}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  dragRef.current = {
                    x: e.clientX,
                    y: e.clientY,
                    moved: false,
                    captured: false,
                    snap: { yaw: c.yaw, pitch: c.pitch },
                  };
                }}
              >
                <title>{c.title}</title>
              </circle>
            );
          })}
        </svg>
      </div>

      {/* Whisper-quiet angle readout + Iso reset */}
      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/80 backdrop-blur-md border border-black/[0.06] text-[9.5px] font-mono text-[#6E6E73] tabular-nums">
        <span>
          {Math.round(((yaw % 360) + 360) % 360)}° · {Math.round(pitch)}°
        </span>
        {!isIso && (
          <button
            type="button"
            onClick={() => onSnap(36, 26)}
            className="pl-1.5 border-l border-black/[0.12] text-[#1C1C72] font-semibold hover:opacity-75"
            aria-label="Reset to isometric angle"
          >
            ISO
          </button>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Full-Bleed Minimal 3D Architectural Stage
// ---------------------------------------------------------------------------

export function PlotIsometricStage({
  config,
  rulesHref = '#plot-details',
}: {
  config: PlotConfig;
  rulesHref?: string;
}) {
  const m = computePlotMetrics(config);
  const pal = TIER_PALETTE[config.finishTier];
  const facingMeta = FACING_OPTIONS.find((f) => f.dir === config.facing) || FACING_OPTIONS[2];

  const [viewMode, setViewMode] = useState<StageViewMode>('exterior');
  const [activeBlock, setActiveBlock] = useState<StandardKey | null>(null);
  const [angle, setAngle] = useState<{ yaw: number; pitch: number }>({ yaw: 36, pitch: 26 });
  const [dragging, setDragging] = useState(false);
  const [interacted, setInteracted] = useState(false);

  const animRef = useRef<number | null>(null);
  const dragRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const cancelAnim = useCallback(() => {
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  useEffect(() => () => cancelAnim(), [cancelAnim]);

  const animateToAngle = useCallback(
    (targetYaw: number, targetPitch: number) => {
      cancelAnim();
      setInteracted(true);
      const startYaw = angle.yaw;
      const startPitch = angle.pitch;
      const dYaw = shortestAngleDiff(startYaw, targetYaw);
      const dPitch = Math.max(0, Math.min(89.2, targetPitch)) - startPitch;
      const start = performance.now();
      const duration = 420;

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        // smooth cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        setAngle({
          yaw: normYaw(startYaw + dYaw * eased),
          pitch: startPitch + dPitch * eased,
        });
        if (t < 1) {
          animRef.current = requestAnimationFrame(tick);
        } else {
          animRef.current = null;
        }
      };
      animRef.current = requestAnimationFrame(tick);
    },
    [angle.pitch, angle.yaw, cancelAnim]
  );

  const handleCubeDrag = useCallback(
    (dx: number, dy: number) => {
      cancelAnim();
      setInteracted(true);
      setAngle((prev) => ({
        yaw: normYaw(prev.yaw - dx * 0.65),
        pitch: Math.max(0, Math.min(89.2, prev.pitch + dy * 0.5)),
      }));
    },
    [cancelAnim]
  );

  const handleStagePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    cancelAnim();
    setDragging(true);
    setInteracted(true);
    dragRef.current = { x: e.clientX, y: e.clientY, yaw: angle.yaw, pitch: angle.pitch };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleStagePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setAngle({
      yaw: normYaw(dragRef.current.yaw - dx * 0.5),
      pitch: Math.max(0, Math.min(89.2, dragRef.current.pitch + dy * 0.42)),
    });
  };

  const handleStagePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    dragRef.current = null;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  // Compass rotation: road faces world -y. In screen space at current yaw, front road direction
  // rotates intuitively as you drag the camera AND flip facing!
  const compassRot = (180 - facingMeta.angle - angle.yaw + 720) % 360;

  // Build 3D scene items for current camera angle + config + view mode
  const scene = useMemo(() => {
    const sum = config.widthFt + config.depthFt;
    const targetSum = 248 + Math.min(68, (sum - 55) * 0.45);
    const k = targetSum / sum;
    const W = config.widthFt * k;
    const D = config.depthFt * k;

    const roadW = Math.max(30, Math.min(48, 26 + config.roadWidthFt * 0.2));
    const sideRoadW = config.isCorner ? Math.max(28, Math.min(44, 24 + config.roadWidthFt * 0.18)) : 0;

    const padSide = 18;
    const padRear = 18;
    const px0 = -W / 2 - padSide;
    const px1 = W / 2 + (config.isCorner ? sideRoadW + 8 : padSide);
    const py0 = -D / 2 - roadW - 8;
    const py1 = D / 2 + padRear;

    // Real GHMC G.O. Ms. No. 168 Table-III setbacks driving the actual 3D building envelope!
    const ghmc = m.ghmc;
    const minVisSpanW = W * 0.36;
    const minVisSpanD = D * 0.34;
    const rawSetFront = Math.max(4, ghmc.frontFt * k);
    const rawSetRear = Math.max(3.5, ghmc.rearFt * k);
    const rawSetLeft = Math.max(3.5, ghmc.leftFt * k);
    const rawSetRight = Math.max(3.5, ghmc.rightFt * k);

    const availW = Math.max(0.1, W - minVisSpanW);
    const scaleW = rawSetLeft + rawSetRight > availW ? availW / (rawSetLeft + rawSetRight) : 1;
    const availD = Math.max(0.1, D - minVisSpanD);
    const scaleD = rawSetFront + rawSetRear > availD ? availD / (rawSetFront + rawSetRear) : 1;

    const setFront = rawSetFront * scaleD;
    const setRear = rawSetRear * scaleD;
    const setLeft = rawSetLeft * scaleW;
    const setRight = rawSetRight * scaleW;

    let bx0 = -W / 2 + setLeft;
    let bx1 = W / 2 - setRight;
    let by0 = -D / 2 + setFront;
    let by1 = D / 2 - setRear;

    // If user drew an irregular custom polygon, shrink building rectangle cleanly inside it
    const polyWorld: Array<[number, number]> | null =
      config.customPolygon && config.customPolygon.length >= 3
        ? config.customPolygon.map((pt) => [pt.x * k, pt.y * k])
        : null;

    const pointInPoly = (px: number, py: number, poly: Array<[number, number]>) => {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i];
        const [xj, yj] = poly[j];
        const hit =
          yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
        if (hit) inside = !inside;
      }
      return inside;
    };

    let fbx0 = bx0;
    let fbx1 = bx1;
    let fby0 = by0;
    let fby1 = by1;
    if (polyWorld) {
      // Find largest centered sub-box tucked inside the drawn polygon
      const cX = (bx0 + bx1) / 2;
      const cY = (by0 + by1) / 2;
      let shrink = 1;
      for (let s = 1; s >= 0.35; s -= 0.08) {
        const hx = ((bx1 - bx0) / 2) * s;
        const hy = ((by1 - by0) / 2) * s;
        if (
          pointInPoly(cX - hx, cY - hy, polyWorld) &&
          pointInPoly(cX + hx, cY - hy, polyWorld) &&
          pointInPoly(cX + hx, cY + hy, polyWorld) &&
          pointInPoly(cX - hx, cY + hy, polyWorld)
        ) {
          shrink = s;
          break;
        }
        // Fallback: gently shift down-left toward L-shape leg center
        shrink = s;
      }
      const nHx = ((bx1 - bx0) / 2) * shrink;
      const nHy = ((by1 - by0) / 2) * shrink;
      const anchorX = pointInPoly(cX, cY, polyWorld)
        ? cX
        : polyWorld.reduce((a, p) => a + p[0], 0) / polyWorld.length;
      const anchorY = pointInPoly(cX, cY, polyWorld)
        ? cY
        : polyWorld.reduce((a, p) => a + p[1], 0) / polyWorld.length;
      fbx0 = anchorX - nHx;
      fbx1 = anchorX + nHx;
      fby0 = anchorY - nHy;
      fby1 = anchorY + nHy;
    }

    const plinthH = 10;
    const stiltH = config.hasStilt ? Math.max(12, Math.min(20, 120 / Math.max(config.floors, 2))) : 0;
    const floorH = Math.min(26, Math.max(10.5, 138 / Math.max(config.floors, 1)));
    const slabH = Math.max(2.6, Math.min(4.2, floorH * 0.19));
    const totalH = plinthH + stiltH + config.floors * floorH;
    const parapetH = Math.max(6, Math.min(9.5, floorH * 0.42));

    // Frame generously like an Apple hardware showcase (works smoothly from 1 to 10 floors!)
    const maxSpan = Math.max(px1 - px0, py1 - py0, totalH * 1.12);
    const fitScale = Math.min(1.44, Math.max(0.76, 435 / maxSpan));
    const elevationLift =
      (1 - Math.sin((angle.pitch * Math.PI) / 180)) * (totalH * 0.45 * fitScale);
    const centerShiftX = -((px0 + px1) / 2);
    const centerShiftY = -((py0 + py1) / 2);

    const cam = makeCamera(
      angle.yaw,
      angle.pitch,
      360 + dot([centerShiftX, centerShiftY, 0], makeCamera(angle.yaw, angle.pitch, 0, 0, fitScale).right) * fitScale,
      258 + elevationLift,
      fitScale
    );

    // Sun direction tied to world compass angle (gentle warm key light)
    const eastDeg = (90 - facingMeta.angle + 360) % 360;
    const sunRad = (eastDeg * Math.PI) / 180;
    const sunDir = normalize([Math.sin(sunRad) * 0.72 + 0.15, -Math.cos(sunRad) * 0.65 - 0.15, 0.88]);

    const c = createSceneCollector(cam, sunDir);
    const isBlocks = viewMode === 'blocks';

    // Helper: dim non-focused blocks subtly when user selects a standard chip
    const bOp = (key: StandardKey) => (!isBlocks || !activeBlock || activeBlock === key ? 1 : 0.24);

    // --- 0. Soft Floating Drop Shadow underneath pedestal ---
    if (angle.pitch > 4) {
      c.pushPoly(
        [
          [px0 + 4, py0 + 4, -22],
          [px1 + 4, py0 + 4, -22],
          [px1 + 4, py1 + 4, -22],
          [px0 + 4, py1 + 4, -22],
        ],
        [0, 0, 1],
        '#0B0C10',
        { layer: 0, unshaded: true, opacity: 0.1, stroke: 'none', strokeWidth: 0, cull: false }
      );
    }

    // --- 1. Crisp Extruded Model Pedestal Board ---
    c.addBox(px0, px1, py0, py1, -13, 0, '#F5F4F0', {
      layer: 1,
      topColor: '#F8F7F4',
      stroke: 'rgba(11,12,16,0.06)',
      strokeWidth: 0.5,
      flatShade: 0.14,
    });

    // --- 2. Ground Context (Roads, Sidewalk, Lawn, Courtyard, Entry Path, Setbacks) ---
    // Front Road
    c.addBox(px0 + 2, px1 - 2, -D / 2 - roadW, -D / 2 - 2, 0, 2.2, '#D7DAE1', {
      layer: 2,
      topColor: '#DBDEE5',
      stroke: 'rgba(11,12,16,0.04)',
      strokeWidth: 0.4,
      flatShade: 0.12,
    });
    // Raised light sidewalk lip
    c.pushPoly(
      [
        [-W / 2 - 2, -D / 2 - 4.5, 2.5],
        [W / 2 + 2, -D / 2 - 4.5, 2.5],
        [W / 2 + 2, -D / 2, 2.5],
        [-W / 2 - 2, -D / 2, 2.5],
      ],
      [0, 0, 1],
      '#EEEDE9',
      { layer: 2, unshaded: true, strokeWidth: 0.3 }
    );
    // Front road dashed center markings (strictly below text badge!)
    const frontRoadY = -D / 2 - roadW / 2;
    const roadDashEndX = config.isCorner ? W / 2 + sideRoadW / 2 : px1 - 14;
    c.addLine([px0 + 14, frontRoadY, 2.55], [roadDashEndX, frontRoadY, 2.55], '#FFFFFF', 2, {
      layer: 2,
      depthBias: 15,
      strokeDash: '9 9',
      opacity: 0.9,
      cullNormal: [0, 0, 1],
    });
    if (angle.pitch > 8) {
      const roadLabelText = `${config.roadWidthFt === 100 ? '100 FT+' : `${config.roadWidthFt} FT`} ${facingMeta.label.toUpperCase()} ROAD`;
      c.addPlaneText(
        [-W * 0.04, frontRoadY, 2.9],
        [1, 0, 0],
        [0, 1, 0],
        roadLabelText,
        {
          layer: 3,
          depthBias: 20,
          fontSize: 7.4,
          textFill: '#474E5E',
          badgeW: Math.max(108, roadLabelText.length * 5.2 + 12),
          badgeH: 12,
          badgeFill: '#DBDEE5',
          opacity: 1,
        }
      );
    }

    // Optional Corner Side Road on +x edge
    if (config.isCorner) {
      c.addBox(W / 2 + 2, W / 2 + sideRoadW, -D / 2 - roadW, py1 - 2, 0, 2.2, '#D7DAE1', {
        layer: 2,
        topColor: '#DBDEE5',
        stroke: 'rgba(11,12,16,0.04)',
        strokeWidth: 0.4,
        flatShade: 0.12,
      });
      // Seamless intersection cap
      c.pushPoly(
        [
          [W / 2 + 0.5, -D / 2 - roadW + 0.5, 2.3],
          [W / 2 + sideRoadW - 0.5, -D / 2 - roadW + 0.5, 2.3],
          [W / 2 + sideRoadW - 0.5, -D / 2 - 1.5, 2.3],
          [W / 2 + 0.5, -D / 2 - 1.5, 2.3],
        ],
        [0, 0, 1],
        '#DBDEE5',
        { layer: 2, unshaded: true, stroke: 'none', strokeWidth: 0 }
      );
      const sideRoadX = W / 2 + sideRoadW / 2;
      c.addLine([sideRoadX, frontRoadY, 2.55], [sideRoadX, py1 - 14, 2.55], '#FFFFFF', 2, {
        layer: 2,
        depthBias: 15,
        strokeDash: '9 9',
        opacity: 0.9,
        cullNormal: [0, 0, 1],
      });
      if (angle.pitch > 8) {
        c.addPlaneText([sideRoadX, D * 0.04, 2.9], [0, 1, 0], [-1, 0, 0], 'SIDE ROAD', {
          layer: 3,
          depthBias: 20,
          fontSize: 7,
          textFill: '#474E5E',
          badgeW: 56,
          badgeH: 11,
          badgeFill: '#DBDEE5',
          opacity: 1,
        });
      }
    }

    // Plot Site Base (exact custom drawn polygon when active, or rectangular plot!)
    if (polyWorld) {
      const lawnFill = isBlocks ? '#CCE3CE' : '#DFECD9';
      const sideFill = isBlocks ? '#AFC8B1' : '#BDD0BA';
      const strokeCol = isBlocks ? '#528258' : '#6B866C';
      c.pushPoly(
        polyWorld.map(([x, y]) => [x, y, 2.6] as Vec3),
        [0, 0, 1],
        lawnFill,
        { layer: 2, stroke: strokeCol, strokeWidth: 0.9, opacity: isBlocks ? bOp('setback') : 1, shadeStrength: 0.1 }
      );
      for (let i = 0; i < polyWorld.length; i++) {
        const [x0, y0] = polyWorld[i];
        const [x1, y1] = polyWorld[(i + 1) % polyWorld.length];
        const edgeLen = Math.hypot(x1 - x0, y1 - y0) || 1;
        const nx = (y1 - y0) / edgeLen;
        const ny = -(x1 - x0) / edgeLen;
        // Extruded plot edge skirt
        c.pushPoly(
          [
            [x0, y0, 0],
            [x1, y1, 0],
            [x1, y1, 2.6],
            [x0, y0, 2.6],
          ],
          [nx, ny, 0],
          sideFill,
          { layer: 2, stroke: strokeCol, strokeWidth: 0.5, opacity: isBlocks ? bOp('setback') : 1 }
        );
      }
    } else {
      c.addBox(
        -W / 2,
        W / 2,
        -D / 2,
        D / 2,
        0,
        2.6,
        isBlocks ? '#C6DEC8' : '#DCEAD7',
        {
          layer: 2,
          topColor: isBlocks ? '#CCE3CE' : '#DFECD9',
          stroke: isBlocks ? '#528258' : '#6B866C',
          strokeWidth: 0.65,
          flatShade: 0.12,
          opacity: isBlocks ? bOp('setback') : 1,
        }
      );
    }

    if (isBlocks && angle.pitch > 12) {
      // Crisp dashed setback boundary rectangle on the ground plane
      const sbPts: Vec3[] = [
        [fbx0 - 2.5, fby0 - 2.5, 3],
        [fbx1 + 2.5, fby0 - 2.5, 3],
        [fbx1 + 2.5, fby1 + 2.5, 3],
        [fbx0 - 2.5, fby1 + 2.5, 3],
      ];
      for (let i = 0; i < 4; i++) {
        c.addLine(sbPts[i], sbPts[(i + 1) % 4], ghmc.envelopeWarning ? '#B45309' : '#2F6638', 1.1, {
          layer: 3,
          strokeDash: '4 4',
          opacity: bOp('setback') * 0.85,
          cullNormal: [0, 0, 1],
        });
      }
      // Whisper-clean GHMC Table-III setback measurements in TOP / high-angle Blocks view
      if (angle.pitch > 55) {
        c.addPlaneText([0, -D / 2 + setFront * 0.36, 3.1], [1, 0, 0], [0, 1, 0], `F ${ghmc.frontM}m (${ghmc.frontFt}')`, {
          layer: 3,
          fontSize: 6,
          textFill: '#24522B',
          opacity: bOp('setback') * 0.9,
        });
        c.addPlaneText([0, D / 2 - setRear * 0.48, 3.1], [1, 0, 0], [0, 1, 0], `R ${ghmc.rearM}m`, {
          layer: 3,
          fontSize: 5.8,
          textFill: '#24522B',
          opacity: bOp('setback') * 0.9,
        });
        c.addPlaneText([-W / 2 + setLeft * 0.5, 0, 3.1], [0, 1, 0], [-1, 0, 0], `S ${ghmc.leftM}m`, {
          layer: 3,
          fontSize: 5.6,
          textFill: '#24522B',
          opacity: bOp('setback') * 0.9,
        });
        if (config.isCorner) {
          c.addPlaneText([W / 2 - setRight * 0.5, 0, 3.1], [0, 1, 0], [-1, 0, 0], `2ND RD ${ghmc.rightM}m`, {
            layer: 3,
            fontSize: 5.4,
            textFill: '#1C1C72',
            opacity: bOp('setback') * 0.95,
          });
        }
      }
    }

    // Exterior mode paving + reflection pool + cast shadow
    if (!isBlocks) {
      c.pushPoly(
        [
          [bx0 - 4, by0 - 6, 2.9],
          [bx1 + 4, by0 - 6, 2.9],
          [bx1 + 4, by1 + 4, 2.9],
          [bx0 - 4, by1 + 4, 2.9],
        ],
        [0, 0, 1],
        '#F0EDE6',
        { layer: 2, unshaded: true, strokeWidth: 0.3 }
      );
      c.pushPoly(
        [
          [-10, -D / 2, 3.05],
          [10, -D / 2, 3.05],
          [10, by0 - 6, 3.05],
          [-10, by0 - 6, 3.05],
        ],
        [0, 0, 1],
        '#FAF9F6',
        { layer: 2, unshaded: true, strokeWidth: 0.25 }
      );
      if (config.finishTier === 'premium') {
        c.pushPoly(
          [
            [bx0 + 1, -D / 2 + 5, 3.15],
            [bx0 + Math.min(34, (bx1 - bx0) * 0.38), -D / 2 + 5, 3.15],
            [bx0 + Math.min(34, (bx1 - bx0) * 0.38), by0 - 2, 3.15],
            [bx0 + 1, by0 - 2, 3.15],
          ],
          [0, 0, 1],
          '#83BFD6',
          { layer: 2, unshaded: true, stroke: '#FFFFFF', strokeWidth: 1 }
        );
      }
      // Subtle dynamic ground sun shadow from building footprint
      if (angle.pitch > 6) {
        const sOffX = -sunDir[0] * (totalH * 0.26);
        const sOffY = -sunDir[1] * (totalH * 0.26);
        c.pushPoly(
          [
            [bx0 + sOffX, by0 + sOffY, 3.2],
            [bx1 + sOffX, by0 + sOffY, 3.2],
            [bx1 + sOffX, by1 + sOffY, 3.2],
            [bx0 + sOffX, by1 + sOffY, 3.2],
          ],
          [0, 0, 1],
          '#1B2538',
          { layer: 3, unshaded: true, opacity: 0.12, stroke: 'none', strokeWidth: 0 }
        );
      }
    }

    // --- 4. Compound Wall (follows custom polygon boundary OR rectangular plot!) ---
    const cwH = isBlocks ? 11.5 : 8.2;
    const cwT = 2.4;
    const cwColor = isBlocks ? '#8DA194' : '#ECEAE4';
    const cwOp = isBlocks ? bOp('compound') : 1;
    if (polyWorld) {
      for (let i = 0; i < polyWorld.length; i++) {
        const [x0, y0] = polyWorld[i];
        const [x1, y1] = polyWorld[(i + 1) % polyWorld.length];
        const isFrontEdge = Math.abs((y0 + y1) / 2 - Math.min(...polyWorld.map((p) => p[1]))) < 5;
        if (isFrontEdge && Math.hypot(x1 - x0, y1 - y0) > 32) {
          // Leave clean gate opening centered along front road edge
          const mx = (x0 + x1) / 2;
          const my = (y0 + y1) / 2;
          const dx = (x1 - x0) / Math.hypot(x1 - x0, y1 - y0);
          const dy = (y1 - y0) / Math.hypot(x1 - x0, y1 - y0);
          c.addLine([x0, y0, cwH], [mx - dx * 12, my - dy * 12, cwH], '#1C1C72', 1.4, { opacity: 0.4 });
          c.pushPoly(
            [
              [x0, y0, 2.6],
              [mx - dx * 12, my - dy * 12, 2.6],
              [mx - dx * 12, my - dy * 12, cwH],
              [x0, y0, cwH],
            ],
            [dy, -dx, 0],
            cwColor,
            { stroke: 'rgba(11,12,16,0.16)', opacity: cwOp, cull: false }
          );
          c.pushPoly(
            [
              [mx + dx * 12, my + dy * 12, 2.6],
              [x1, y1, 2.6],
              [x1, y1, cwH],
              [mx + dx * 12, my + dy * 12, cwH],
            ],
            [dy, -dx, 0],
            cwColor,
            { stroke: 'rgba(11,12,16,0.16)', opacity: cwOp, cull: false }
          );
        } else {
          const edgeLen = Math.hypot(x1 - x0, y1 - y0) || 1;
          c.pushPoly(
            [
              [x0, y0, 2.6],
              [x1, y1, 2.6],
              [x1, y1, cwH],
              [x0, y0, cwH],
            ],
            [(y1 - y0) / edgeLen, -(x1 - x0) / edgeLen, 0],
            cwColor,
            { stroke: 'rgba(11,12,16,0.16)', opacity: cwOp, cull: false }
          );
        }
      }
    } else {
      // Rear wall
      c.addBox(-W / 2, W / 2, D / 2 - cwT, D / 2, 2.6, cwH, cwColor, {
        stroke: 'rgba(11,12,16,0.12)',
        opacity: cwOp,
      });
      // Left wall
      c.addBox(-W / 2, -W / 2 + cwT, -D / 2, D / 2 - cwT, 2.6, cwH, cwColor, {
        stroke: 'rgba(11,12,16,0.12)',
        opacity: cwOp,
      });
      // Right wall
      c.addBox(W / 2 - cwT, W / 2, -D / 2, D / 2 - cwT, 2.6, cwH, cwColor, {
        stroke: 'rgba(11,12,16,0.12)',
        opacity: cwOp,
      });
      // Front wall split with clear entrance gate opening (-13..+13)
      c.addBox(-W / 2, -13, -D / 2, -D / 2 + cwT, 2.6, cwH, cwColor, {
        stroke: 'rgba(11,12,16,0.12)',
        opacity: cwOp,
      });
      c.addBox(13, W / 2, -D / 2, -D / 2 + cwT, 2.6, cwH, cwColor, {
        stroke: 'rgba(11,12,16,0.12)',
        opacity: cwOp,
      });
      // Gate piers
      c.addBox(-15, -12, -D / 2 - 0.6, -D / 2 + cwT + 0.6, 2.6, cwH + 2.5, isBlocks ? '#6F8476' : '#DDDAD2', {
        stroke: 'rgba(11,12,16,0.14)',
        opacity: cwOp,
      });
      c.addBox(12, 15, -D / 2 - 0.6, -D / 2 + cwT + 0.6, 2.6, cwH + 2.5, isBlocks ? '#6F8476' : '#DDDAD2', {
        stroke: 'rgba(11,12,16,0.14)',
        opacity: cwOp,
      });
    }

    // Snap building footprint strictly to fitted rectangle inside drawn polygon
    bx0 = fbx0;
    bx1 = fbx1;
    by0 = fby0;
    by1 = fby1;

    // Subtle landscape canopy trees in Exterior mode
    if (!isBlocks) {
      c.addTree(-W / 2 + 10, D / 2 - 10, 2.6, 0.85);
      c.addTree(W / 2 - 10, D / 2 - 11, 2.6, 0.72);
      c.addTree(W / 2 - 10, -D / 2 + 12, 2.6, 0.76);
    }

    // --- Plinth Block (+2'0" raised above ground) ---
    c.addBox(
      bx0 - 2,
      bx1 + 2,
      by0 - 2,
      by1 + 2,
      2.6,
      plinthH,
      isBlocks ? '#B8AC99' : '#ECEAE4',
      {
        stroke: 'rgba(11,12,16,0.12)',
        strokeWidth: 0.55,
        opacity: isBlocks ? bOp('plinth') : 1,
      }
    );

    // --- Optional Stilt Parking Level ---
    if (config.hasStilt) {
      const stOp = isBlocks ? bOp('slab') * 0.92 : 1;
      if (!isBlocks) {
        // Dark shaded parking core
        c.addBox(bx0 + 8, bx1 - 8, by0 + 8, by1 - 8, plinthH, plinthH + stiltH - 2, '#2B303A', {
          stroke: 'rgba(11,12,16,0.15)',
        });
        // Minimal matte silver car parked cleanly near front bay
        c.addBox(
          bx0 + 14,
          bx0 + Math.min(40, (bx1 - bx0) * 0.42),
          by0 + 5,
          by0 + 17,
          plinthH + 0.5,
          plinthH + 7,
          '#DCE1E8',
          { topColor: '#F3F6FA', stroke: 'rgba(11,12,16,0.1)', strokeWidth: 0.4 }
        );
        c.addBox(
          bx0 + 19,
          bx0 + Math.min(35, (bx1 - bx0) * 0.36),
          by0 + 6.5,
          by0 + 15.5,
          plinthH + 7,
          plinthH + 11,
          '#475569',
          { topColor: '#F5F7FA', stroke: 'rgba(11,12,16,0.08)', strokeWidth: 0.3 }
        );
      }
      // Slender perimeter pilotis columns
      const cols: Array<[number, number]> = [
        [bx0 + 1, by0 + 1],
        [(bx0 + bx1) / 2 - 2, by0 + 1],
        [bx1 - 5, by0 + 1],
        [bx0 + 1, by1 - 5],
        [(bx0 + bx1) / 2 - 2, by1 - 5],
        [bx1 - 5, by1 - 5],
      ];
      cols.forEach(([cx, cy]) => {
        c.addBox(
          cx,
          cx + 4,
          cy,
          cy + 4,
          plinthH,
          plinthH + stiltH,
          isBlocks ? '#9AA3B2' : pal.slab,
          { stroke: 'rgba(11,12,16,0.1)', opacity: stOp }
        );
      });
    }

    // --- Stacked Floor Volumes (Exterior vs Blocks Cutaway!) ---
    const outerT = 5.4; // visual block thickness for 9" (230mm) outer wall
    const innerT = 2.7; // exactly half thickness for 4.5" (115mm) inner partition!

    for (let idx = 0; idx < config.floors; idx++) {
      const zBase = plinthH + stiltH + idx * floorH;
      const zSlab = zBase + floorH - slabH;
      const zTop = zBase + floorH;
      const isTopFloor = idx === config.floors - 1;

      if (isBlocks) {
        // Architectural Cutaway Blocks View!
        // Open front-right corner so visitor immediately sees outer wall thickness (9"),
        // slim inner partitions (4.5"), concrete slabs (5–6"), stair core, and openings.
        const openCut = isTopFloor || idx === config.floors - 2;
        const winZ0 = zBase + 5;
        const winZ1 = zSlab - 3.5;

        // 1. Rear Outer Wall (9" / 230mm)
        c.addBox(bx0, bx1, by1 - outerT, by1, zBase, zSlab, '#C97B58', {
          stroke: 'rgba(11,12,16,0.15)',
          opacity: bOp('outer-wall'),
        });
        // Rear window glazing inset
        c.pushPoly(
          [
            [bx0 + 18, by1 + 0.35, winZ0],
            [bx1 - 18, by1 + 0.35, winZ0],
            [bx1 - 18, by1 + 0.35, winZ1],
            [bx0 + 18, by1 + 0.35, winZ1],
          ],
          [0, 1, 0],
          '#6FA4CC',
          { unshaded: true, opacity: bOp('outer-wall'), stroke: '#FFFFFF', strokeWidth: 0.7 }
        );

        // 2. Left Outer Wall (9" / 230mm)
        c.addBox(bx0, bx0 + outerT, by0, by1 - outerT, zBase, zSlab, '#C97B58', {
          stroke: 'rgba(11,12,16,0.15)',
          opacity: bOp('outer-wall'),
        });
        // Left side window
        c.pushPoly(
          [
            [bx0 - 0.35, by0 + 14, winZ0],
            [bx0 - 0.35, by1 - 16, winZ0],
            [bx0 - 0.35, by1 - 16, winZ1],
            [bx0 - 0.35, by0 + 14, winZ1],
          ],
          [-1, 0, 0],
          '#6FA4CC',
          { unshaded: true, opacity: bOp('outer-wall'), stroke: '#FFFFFF', strokeWidth: 0.7 }
        );

        // 3. Front Outer Wall — low knee stub on open upper floors so you see right inside!
        const frontH = openCut ? zBase + 6.5 : zSlab;
        c.addBox(bx0 + outerT, bx1 - outerT, by0, by0 + outerT, zBase, frontH, '#C97B58', {
          stroke: 'rgba(11,12,16,0.15)',
          opacity: bOp('outer-wall'),
        });
        // 4. Right Outer Wall — low stub on open upper floors so cross-section pops cleanly!
        c.addBox(bx1 - outerT, bx1, by0, by1 - outerT, zBase, frontH, '#C97B58', {
          stroke: 'rgba(11,12,16,0.15)',
          opacity: bOp('outer-wall'),
        });
        // Corner pier up to slab on front-left for structural realism
        if (!openCut) {
          c.pushPoly(
            [
              [bx0 + 14, by0 - 0.35, winZ0],
              [bx1 - 14, by0 - 0.35, winZ0],
              [bx1 - 14, by0 - 0.35, winZ1],
              [bx0 + 14, by0 - 0.35, winZ1],
            ],
            [0, -1, 0],
            '#6FA4CC',
            { unshaded: true, opacity: bOp('outer-wall'), stroke: '#FFFFFF', strokeWidth: 0.7 }
          );
        }

        // 5. Inner Partition Walls (4.5" / 115mm — literally HALF the outer wall thickness!)
        const partX = bx0 + (bx1 - bx0) * 0.44;
        const partY = by0 + (by1 - by0) * 0.52;
        c.addBox(partX - innerT / 2, partX + innerT / 2, partY, by1 - outerT, zBase, zSlab - 1, '#6E879E', {
          stroke: 'rgba(11,12,16,0.14)',
          opacity: bOp('inner-wall'),
        });
        c.addBox(partX + innerT / 2, bx1 - outerT, partY - innerT / 2, partY + innerT / 2, zBase, zSlab - 1, '#6E879E', {
          stroke: 'rgba(11,12,16,0.14)',
          opacity: bOp('inner-wall'),
        });

        // 6. Staircase Core Block (cobalt blue stepped mass inside rear-left bay)
        const sx0 = bx0 + outerT + 2;
        const sx1 = Math.min(partX - innerT / 2 - 2, sx0 + 22);
        const sy0 = by1 - outerT - 20;
        const sy1 = by1 - outerT - 1;
        const steps = 4;
        for (let s = 0; s < steps; s++) {
          const stepY0 = sy0 + (s * (sy1 - sy0)) / steps;
          const stepY1 = sy0 + ((s + 1) * (sy1 - sy0)) / steps;
          const stepZ1 = zBase + ((s + 1) / steps) * (floorH - 1.5);
          c.addBox(sx0, sx1, stepY0, stepY1, zBase, stepZ1, '#2B3290', {
            topColor: '#5660BD',
            stroke: 'rgba(255,255,255,0.42)',
            strokeWidth: 0.45,
            opacity: bOp('stair') * 0.96,
          });
        }

        // 7. RCC Floor Slab (5"–6" concrete plate) — cut open slightly on top so rooms stay visible!
        if (!isTopFloor) {
          c.addBox(bx0 - 2.5, bx1 + 2.5, by0 - 3, by1 + 1.5, zSlab, zTop, '#9AA3B2', {
            topColor: '#CFD4DE',
            stroke: 'rgba(11,12,16,0.14)',
            opacity: bOp('slab'),
          });
        } else {
          // Leave rear slab cap strip on top floor so roof slab + parapet both read cleanly!
          c.addBox(bx0 - 2.5, bx1 + 2.5, by1 - 22, by1 + 1.5, zSlab, zTop, '#9AA3B2', {
            topColor: '#CFD4DE',
            stroke: 'rgba(11,12,16,0.14)',
            opacity: bOp('slab'),
          });
          // Parapet Wall (3'3" / 1.0m) along rear & left roof edge + front corner stub
          c.addBox(bx0 - 1.5, bx1 + 1.5, by1 - 2.2, by1 + 1.2, zTop, zTop + parapetH, '#7D8696', {
            stroke: 'rgba(11,12,16,0.16)',
            opacity: bOp('parapet'),
          });
          c.addBox(bx0 - 1.5, bx0 + 1.9, by1 - 22, by1 - 2.2, zTop, zTop + parapetH, '#7D8696', {
            stroke: 'rgba(11,12,16,0.16)',
            opacity: bOp('parapet'),
          });
        }
      } else {
        // --- Clean Apple-Editorial Exterior Mode ---
        const inset = isTopFloor && config.floors >= 2 && config.finishTier !== 'economic' ? 6 : 0;
        const fx0 = bx0 + inset;
        const fx1 = bx1 - (inset ? 2 : 0);
        const fy0 = by0 + inset;
        const fy1 = by1 - inset;

        c.addBox(fx0, fx1, fy0, fy1, zBase, zSlab, pal.wall, {
          stroke: 'rgba(11,12,16,0.08)',
          strokeWidth: 0.45,
          flatShade: 0.2,
        });

        const winZ0 = zBase + 4.4;
        const winZ1 = zSlab - 2.8;
        const padX = (fx1 - fx0) * 0.12;
        const padY = (fy1 - fy0) * 0.14;

        // Front panoramic glass band (y = fy0, normal 0,-1,0)
        c.pushPoly(
          [
            [fx0 + padX, fy0 - 0.35, winZ0],
            [fx1 - padX * 1.4, fy0 - 0.35, winZ0],
            [fx1 - padX * 1.4, fy0 - 0.35, winZ1],
            [fx0 + padX, fy0 - 0.35, winZ1],
          ],
          [0, -1, 0],
          pal.glass,
          { unshaded: true, stroke: 'rgba(255,255,255,0.2)', strokeWidth: 0.4 }
        );
        // Subtle light glint on front glass
        c.pushPoly(
          [
            [fx0 + padX + 4, fy0 - 0.45, winZ0],
            [fx0 + padX + 16, fy0 - 0.45, winZ0],
            [fx0 + padX + 22, fy0 - 0.45, winZ1],
            [fx0 + padX + 10, fy0 - 0.45, winZ1],
          ],
          [0, -1, 0],
          pal.glassGlow,
          { unshaded: true, opacity: 0.36, stroke: 'none', strokeWidth: 0 }
        );

        // Rear calm horizontal window band (y = fy1, normal 0,+1,0)
        c.pushPoly(
          [
            [fx1 - padX, fy1 + 0.35, winZ0 + 0.5],
            [fx0 + padX, fy1 + 0.35, winZ0 + 0.5],
            [fx0 + padX, fy1 + 0.35, winZ1 - 0.5],
            [fx1 - padX, fy1 + 0.35, winZ1 - 0.5],
          ],
          [0, 1, 0],
          pal.glass,
          { unshaded: true, opacity: 0.85, stroke: 'rgba(255,255,255,0.2)', strokeWidth: 0.35 }
        );

        // Right side window + delicate vertical timber/terracotta louvers (x = fx1)
        c.pushPoly(
          [
            [fx1 + 0.35, fy0 + padY, winZ0],
            [fx1 + 0.35, fy1 - padY, winZ0],
            [fx1 + 0.35, fy1 - padY, winZ1],
            [fx1 + 0.35, fy0 + padY, winZ1],
          ],
          [1, 0, 0],
          pal.glass,
          { unshaded: true, opacity: 0.88, stroke: 'none', strokeWidth: 0 }
        );
        if (config.finishTier !== 'economic') {
          for (let li = 0; li < 5; li++) {
            const ly = fy0 + padY + ((fy1 - fy0 - padY * 2) * (li + 0.5)) / 5;
            c.addLine([fx1 + 1.1, ly, winZ0], [fx1 + 1.1, ly, winZ1], pal.louver, 1.8, {
              depthBias: 0.5,
              cullNormal: [1, 0, 0],
            });
          }
        }

        // Left side calm window (x = fx0)
        c.pushPoly(
          [
            [fx0 - 0.35, fy1 - padY, winZ0],
            [fx0 - 0.35, fy0 + padY, winZ0],
            [fx0 - 0.35, fy0 + padY, winZ1],
            [fx0 - 0.35, fy1 - padY, winZ1],
          ],
          [-1, 0, 0],
          pal.glass,
          { unshaded: true, opacity: 0.85, stroke: 'none', strokeWidth: 0 }
        );

        // Projecting Floor Slab / Deep Chhajja
        c.addBox(bx0 - 2.4, bx1 + 2.4, by0 - 3, by1 + 1.4, zSlab, zTop, pal.slab, {
          topColor: isTopFloor ? pal.roof : pal.slab,
          stroke: 'rgba(11,12,16,0.09)',
          strokeWidth: 0.45,
          flatShade: 0.16,
        });

        // Subtle glass balcony rail on stepped terrace
        if (inset > 0) {
          c.pushPoly(
            [
              [bx0 - 1, by0 - 2.2, zBase],
              [bx1 + 1, by0 - 2.2, zBase],
              [bx1 + 1, by0 - 2.2, zBase + 6],
              [bx0 - 1, by0 - 2.2, zBase + 6],
            ],
            [0, -1, 0],
            '#B7D0E4',
            { unshaded: true, opacity: 0.42, stroke: '#FFFFFF', strokeWidth: 0.65, cull: false }
          );
        }
      }
    }

    // --- Rooftop Parapet, Skylight & Pergola (Exterior Mode) ---
    if (!isBlocks) {
      // Crisp 4-sided low roof parapet rim
      const rT = 2;
      c.addBox(bx0 - 1.5, bx1 + 1.5, by0 - 2, by0 + rT - 2, totalH, totalH + 3.2, pal.parapet, {
        stroke: 'rgba(11,12,16,0.07)',
      });
      c.addBox(bx0 - 1.5, bx1 + 1.5, by1 - rT, by1 + 0.8, totalH, totalH + 3.2, pal.parapet, {
        stroke: 'rgba(11,12,16,0.07)',
      });
      c.addBox(bx0 - 1.5, bx0 + rT - 1.5, by0, by1 - rT, totalH, totalH + 3.2, pal.parapet, {
        stroke: 'rgba(11,12,16,0.07)',
      });
      c.addBox(bx1 - rT + 1.5, bx1 + 1.5, by0, by1 - rT, totalH, totalH + 3.2, pal.parapet, {
        stroke: 'rgba(11,12,16,0.07)',
      });
      // Skylight box
      c.addBox(
        bx0 + 6,
        bx0 + Math.min(36, (bx1 - bx0) * 0.44),
        by1 - Math.min(34, (by1 - by0) * 0.42),
        by1 - 6,
        totalH,
        totalH + 4,
        '#6E8BA3',
        { topColor: '#B9D4EA', stroke: '#FFFFFF', strokeWidth: 0.6 }
      );
      // Timber pergola on Standard / Premium (solid slim 3D bars for clean straight elevations)
      if (config.finishTier !== 'economic') {
        const pxStart = bx1 - 36;
        for (let s = 0; s < 4; s++) {
          const lx = pxStart + s * 9;
          c.addBox(lx - 1.1, lx + 1.1, by0 + 10, by1 - 12, totalH + 11.2, totalH + 13.4, pal.pergola, {
            stroke: 'rgba(11,12,16,0.08)',
            strokeWidth: 0.35,
          });
        }
        // Horizontal cross tie-beam tying rafters cleanly
        c.addBox(pxStart - 1.5, pxStart + 28.5, by0 + 9.5, by0 + 12, totalH + 10, totalH + 11.4, pal.pergola, {
          stroke: 'rgba(11,12,16,0.08)',
          strokeWidth: 0.35,
        });
        c.addBox(pxStart - 1.1, pxStart + 1.1, by0 + 10, by0 + 12.2, totalH, totalH + 11.4, pal.pergola, {
          stroke: 'rgba(11,12,16,0.08)',
          strokeWidth: 0.3,
        });
        c.addBox(pxStart + 25.9, pxStart + 28.1, by1 - 14.2, by1 - 12, totalH, totalH + 11.4, pal.pergola, {
          stroke: 'rgba(11,12,16,0.08)',
          strokeWidth: 0.3,
        });
      }
    }

    // --- Architectural Hairline Dimensions (3D Ground-Plane, Always Upright!) ---
    if (angle.pitch > 6) {
      const fDimY = py0 - 15;
      c.addLine([-W / 2, py0 - 2, -13], [-W / 2, fDimY, -13], '#1C1C72', 0.65, { layer: 1, opacity: 0.42 });
      c.addLine([W / 2, py0 - 2, -13], [W / 2, fDimY, -13], '#1C1C72', 0.65, { layer: 1, opacity: 0.42 });
      c.addLine([-W / 2, fDimY, -13], [W / 2, fDimY, -13], '#1C1C72', 0.95, { layer: 1, opacity: 0.78 });
      c.addPlaneText([0, fDimY - 9, -13], [1, 0, 0], [0, 1, 0], `${config.widthFt} FT FRONT`, {
        layer: 3,
        fontSize: 8.6,
        textFill: '#1C1C72',
        opacity: 0.85,
      });

      const sDimX = px1 + 15;
      c.addLine([px1 + 2, -D / 2, -13], [sDimX, -D / 2, -13], '#1C1C72', 0.65, { layer: 1, opacity: 0.42 });
      c.addLine([px1 + 2, D / 2, -13], [sDimX, D / 2, -13], '#1C1C72', 0.65, { layer: 1, opacity: 0.42 });
      c.addLine([sDimX, -D / 2, -13], [sDimX, D / 2, -13], '#1C1C72', 0.95, { layer: 1, opacity: 0.78 });
      c.addPlaneText([sDimX + 9.5, 0, -13], [0, 1, 0], [-1, 0, 0], `${config.depthFt} FT DEEP`, {
        layer: 3,
        fontSize: 8.6,
        textFill: '#1C1C72',
        opacity: 0.85,
      });
    }

    // Painter's sort: layer first, then centroid depth along camera eye vector
    c.items.sort((a, b) => (a.layer !== b.layer ? a.layer - b.layer : a.depth - b.depth));

    // Minimal Apple-style numbered pins in Blocks mode (zero crossing leader lines!)
    const pins: Array<{ key: StandardKey; num: string; x: number; y: number; color: string }> = [];
    if (isBlocks) {
      const zTopFloor = plinthH + stiltH + (config.floors - 1) * floorH;
      const pinDefs: Array<{ key: StandardKey; num: string; pos: Vec3; color: string }> = [
        { key: 'outer-wall', num: '1', pos: [bx0 + 2.7, by0 + 18, zTopFloor + 6], color: '#C97B58' },
        {
          key: 'inner-wall',
          num: '2',
          pos: [bx0 + (bx1 - bx0) * 0.44, by0 + (by1 - by0) * 0.56, zTopFloor + 14],
          color: '#6E879E',
        },
        { key: 'slab', num: '3', pos: [bx1 + 2, by0 + 4, zTopFloor - 1], color: '#7D8696' },
        { key: 'plinth', num: '4', pos: [bx0 - 1, by0 - 1, plinthH - 2], color: '#9D907D' },
        {
          key: 'stair',
          num: '5',
          pos: [bx0 + 14, by1 - 16, zTopFloor + 16],
          color: '#1C1C72',
        },
        { key: 'parapet', num: '6', pos: [bx0 + 26, by1, totalH + parapetH * 0.6], color: '#616A78' },
        { key: 'compound', num: '7', pos: [W / 2 - 1, -D / 2 + 12, 11.5], color: '#6F8476' },
        { key: 'setback', num: '8', pos: [0, -D / 2 + setFront * 0.52, 3.2], color: '#4B8253' },
      ];
      pinDefs.forEach((p) => {
        const [x, y] = project(cam, p.pos);
        pins.push({ key: p.key, num: p.num, x, y, color: p.color });
      });
    }

    // Subtle elevation height indicator when near straight side/front elevation
    const elevLine =
      angle.pitch < 16
        ? (() => {
            const x = bx1 + 24;
            const [ax, ay] = project(cam, [x, 0, 2.6]);
            const [bx, by] = project(cam, [x, 0, totalH]);
            return {
              ax,
              ay,
              bx,
              by,
              label: `~${ghmc.totalPhysicalHeightFt} ft (${ghmc.habitableHeightM}m/${ghmc.maxPermissibleHeightM}m)`,
              warn: !ghmc.heightCompliant,
            };
          })()
        : null;

    return { items: c.items, pins, elevLine };
  }, [activeBlock, angle.pitch, angle.yaw, config, facingMeta.label, m.ghmc, pal, viewMode]);

  return (
    <div className="space-y-3.5">
      <div className="w-full rounded-[28px] bg-[#F5F5F7] border border-black/[0.06] overflow-hidden shadow-[0_18px_48px_rgba(11,12,16,0.05)]">
        {/* Canvas Wrapper — ultra clean, only 2 quiet controls */}
        <div className="relative w-full">
        <div className="absolute top-4 left-4 right-4 z-10 flex items-start justify-between gap-3 pointer-events-none">
          {/* Top-left: plain-English Exterior | Inside toggle */}
          <div
            role="tablist"
            aria-label="Model view mode"
            className="pointer-events-auto inline-flex items-center p-1 rounded-full bg-white/88 backdrop-blur-md border border-black/[0.06] shadow-[0_4px_14px_rgba(11,12,16,0.05)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'exterior'}
              onClick={() => {
                setViewMode('exterior');
                setActiveBlock(null);
              }}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                viewMode === 'exterior'
                  ? 'bg-[#0B0C10] text-white shadow-sm'
                  : 'text-[#55575E] hover:text-[#0B0C10]'
              }`}
            >
              Exterior
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'blocks'}
              onClick={() => setViewMode('blocks')}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                viewMode === 'blocks'
                  ? 'bg-[#0B0C10] text-white shadow-sm'
                  : 'text-[#55575E] hover:text-[#0B0C10]'
              }`}
            >
              Inside
            </button>
          </div>

          {/* Top-right: Minimal Interactive 3D ViewCube (compact on phones!) */}
          <div className="pointer-events-auto scale-75 origin-top-right sm:scale-100">
            <ViewCube
              yaw={angle.yaw}
              pitch={angle.pitch}
              onSnap={animateToAngle}
              onDragDelta={handleCubeDrag}
            />
          </div>
        </div>

        {/* Main 3D Rotatable Architectural SVG Stage */}
        <svg
          viewBox="0 0 720 460"
          className={`w-full h-auto block select-none touch-none ${
            dragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          role="img"
          aria-label={`Interactive 3D architectural model of a ${config.widthFt} by ${config.depthFt} ft ${facingMeta.label}-facing plot with ${m.floorLabel} building. Drag to rotate 360 degrees or click the cube to snap angles.`}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          onDoubleClick={() => animateToAngle(36, 26)}
        >
          <defs>
            <radialGradient id="studioSweep3D" cx="50%" cy="40%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#F5F6F8" />
              <stop offset="100%" stopColor="#ECEEF2" />
            </radialGradient>
          </defs>

          <rect width="720" height="460" fill="url(#studioSweep3D)" />

          {/* Depth-sorted 3D geometry */}
          {scene.items.map((it, idx) => {
            if (it.kind === 'poly') {
              return (
                <polygon
                  key={idx}
                  points={it.points}
                  fill={it.fill}
                  stroke={it.stroke}
                  strokeWidth={it.strokeWidth}
                  strokeDasharray={it.strokeDash}
                  strokeLinejoin="round"
                  opacity={it.opacity}
                />
              );
            }
            if (it.kind === 'line') {
              return (
                <line
                  key={idx}
                  x1={it.x1}
                  y1={it.y1}
                  x2={it.x2}
                  y2={it.y2}
                  stroke={it.stroke}
                  strokeWidth={it.strokeWidth}
                  strokeDasharray={it.strokeDash}
                  strokeLinecap="round"
                  opacity={it.opacity}
                />
              );
            }
            if (it.kind === 'tree') {
              const s = it.ts || 1;
              return (
                <g key={idx} transform={`translate(${(it.tx || 0).toFixed(1)} ${(it.ty || 0).toFixed(1)})`} opacity={it.opacity}>
                  <ellipse cx={2 * s} cy={1.5 * s} rx={10 * s} ry={5.5 * s} fill="#1E3824" opacity="0.14" />
                  <line x1={0} y1={0} x2={0} y2={-9.5 * s} stroke="#6E5844" strokeWidth={2.1 * s} strokeLinecap="round" />
                  <circle cx={-3.2 * s} cy={-13 * s} r={6.8 * s} fill="#4E8059" />
                  <circle cx={3.2 * s} cy={-13.5 * s} r={7.2 * s} fill="#679D71" />
                  <circle cx={0} cy={-17.2 * s} r={7.5 * s} fill="#7DB484" />
                  <circle cx={-1.5 * s} cy={-19.5 * s} r={3.4 * s} fill="#A3D2A6" opacity="0.7" />
                </g>
              );
            }
            if (it.kind === 'text') {
              return (
                <g key={idx} transform={it.matrix} opacity={it.opacity} style={{ pointerEvents: 'none' }}>
                  {it.badgeW && it.badgeH && (
                    <rect
                      x={-it.badgeW / 2}
                      y={-it.badgeH / 2}
                      width={it.badgeW}
                      height={it.badgeH}
                      rx="3"
                      fill={it.badgeFill}
                      opacity="0.92"
                    />
                  )}
                  <text
                    x="0"
                    y={(it.fontSize || 8) * 0.34}
                    textAnchor="middle"
                    fontSize={it.fontSize}
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                    fontWeight="700"
                    fill={it.textFill}
                    letterSpacing="0.06em"
                  >
                    {it.text}
                  </text>
                </g>
              );
            }
            return null;
          })}

          {/* Straight elevation hairline height marker */}
          {scene.elevLine && (
            <g opacity="0.72" style={{ pointerEvents: 'none' }}>
              <line
                x1={scene.elevLine.ax}
                y1={scene.elevLine.ay}
                x2={scene.elevLine.bx}
                y2={scene.elevLine.by}
                stroke="#1C1C72"
                strokeWidth="0.9"
              />
              <circle cx={scene.elevLine.ax} cy={scene.elevLine.ay} r="1.8" fill="#1C1C72" />
              <circle cx={scene.elevLine.bx} cy={scene.elevLine.by} r="1.8" fill="#1C1C72" />
              <text
                x={scene.elevLine.ax + 7}
                y={(scene.elevLine.ay + scene.elevLine.by) / 2 + 3}
                fontSize="9"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontWeight="600"
                fill={scene.elevLine.warn ? '#B45309' : '#1C1C72'}
              >
                {scene.elevLine.label}
              </text>
            </g>
          )}

          {/* Apple-minimal numbered pins in Blocks mode (zero crossing leader lines!) */}
          {viewMode === 'blocks' &&
            scene.pins.map((p) => {
              const active = activeBlock === p.key;
              return (
                <g
                  key={p.key}
                  transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}
                  className="cursor-pointer"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveBlock((prev) => (prev === p.key ? null : p.key));
                  }}
                >
                  <circle
                    r={active ? 11.5 : 9.2}
                    fill={active ? p.color : '#FFFFFF'}
                    stroke={p.color}
                    strokeWidth={active ? 2 : 1.6}
                    style={{ transition: 'all 180ms ease' }}
                  />
                  <text
                    y="3.4"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontWeight="700"
                    fill={active ? '#FFFFFF' : '#0B0C10'}
                  >
                    {p.num}
                  </text>
                </g>
              );
            })}
        </svg>

        </div>

        {/* Calm customer-friendly summary bar — crisp on BOTH desktop and 390px mobile */}
        <div className="bg-white border-t border-black/[0.06]">
          <div className="px-5 sm:px-7 py-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3 items-center">
            <div>
              <span className="block text-[11px] text-[#6E6E73]">Plot</span>
              <span className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#0B0C10] tabular-nums">
                {m.areaSqYds} sq yd
              </span>
              <span className="block text-[11.5px] text-[#6E6E73] tabular-nums">
                {facingMeta.label} · {config.widthFt}×{config.depthFt} ft
              </span>
            </div>

            <div className="border-l border-black/[0.08] pl-4">
              <span className="block text-[11px] text-[#6E6E73]">Home size</span>
              <span className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[#0B0C10] tabular-nums">
                {m.floorLabel}
              </span>
              <span className="block text-[11.5px] text-[#6E6E73] tabular-nums">
                {m.ghmc.envelopeWarning && m.ghmc.isHighRise
                  ? 'Needs a larger plot'
                  : `~${m.builtUpSqFt.toLocaleString('en-IN')} sq ft`}
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1 border-t sm:border-t-0 sm:border-l border-black/[0.08] pt-3 sm:pt-0 pl-0 sm:pl-4 flex sm:block items-baseline justify-between gap-2">
              <span className="block text-[11px] text-[#6E6E73]">Est. budget</span>
              <span
                className={`text-[18px] sm:text-[19px] font-semibold tracking-[-0.02em] tabular-nums whitespace-nowrap ${
                  m.ghmc.envelopeWarning && m.ghmc.isHighRise ? 'text-amber-700' : 'text-[#0B0C10]'
                }`}
              >
                {m.ghmc.envelopeWarning && m.ghmc.isHighRise
                  ? 'Review plot'
                  : `${fmtLakhsCr(m.lowEstimate)}–${fmtLakhsCr(m.highEstimate)}`}
              </span>
              <span className="hidden sm:block text-[11.5px] text-[#6E6E73]">
                {m.finish.label} · ₹{m.finish.rate.toLocaleString('en-IN')}/sft
              </span>
            </div>
          </div>

          <div className="px-5 sm:px-7 py-2.5 border-t border-black/[0.05] bg-[#FAFAFC] flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="inline-flex items-center gap-2 text-[#2B303A]">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  m.ghmc.isCompliant ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                aria-hidden="true"
              />
              <span>
                {m.ghmc.isCompliant
                  ? m.ghmc.approvalTier === 'Instant Registration' || m.ghmc.approvalTier === 'Instant Approval'
                    ? 'Fits GHMC rules · Eligible for quick online approval'
                    : 'Fits GHMC rules · Standard approval route'
                  : m.ghmc.isHighRise
                    ? 'Check road width & fire approval for this height'
                    : 'Height is tight for this plot — reduce floors or review'}
              </span>
            </span>
            <a
              href={rulesHref}
              className="text-[#1C1C72] font-medium hover:underline underline-offset-4 shrink-0"
            >
              {rulesHref.startsWith('#') ? 'See rules ↓' : 'See rules →'}
            </a>
          </div>
        </div>
      </div>

      {/* Interactive wall/slab legend shown only in Inside mode */}
      {viewMode === 'blocks' ? (
        <div className="rounded-2xl bg-[#F5F5F7]/75 border border-black/[0.06] p-3">
          <div className="flex items-center justify-between px-1 pb-2">
            <span className="text-[11px] font-medium text-[#55575E]">
              Tap any part to highlight it inside the building
            </span>
            {activeBlock && (
              <button
                type="button"
                onClick={() => setActiveBlock(null)}
                className="text-[11px] font-medium text-[#1C1C72] hover:opacity-75"
              >
                Show all
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BUILDING_STANDARDS.map((item) => {
              const active = activeBlock === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveBlock((prev) => (prev === item.key ? null : item.key))}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                    active
                      ? 'bg-white border-[#0B0C10] shadow-sm'
                      : 'bg-white/80 border-black/[0.05] hover:border-black/[0.2]'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold text-white mt-0.5"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.num}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <span className="block text-[12px] font-semibold text-[#0B0C10] truncate">
                      {item.label}
                    </span>
                    <span className="block text-[10.5px] font-mono text-[#6E6E73] mt-0.5">
                      {item.spec}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-center text-[11.5px] text-[#8E8E93]">
          Drag model to rotate 360° · Click cube for exact angles
        </p>
      )}
    </div>
  );
}

/**
 * Tactile circular compass ring selector for road facing
 */
export function CompassFacingDial({
  value,
  onChange,
}: {
  value: FacingDir;
  onChange: (dir: FacingDir) => void;
}) {
  const radius = 66;
  const center = 88;
  const selected = FACING_OPTIONS.find((f) => f.dir === value) || FACING_OPTIONS[2];

  return (
    <div className="flex items-center gap-5">
      <div className="relative w-[176px] h-[176px] shrink-0">
        <div className="absolute inset-3 rounded-full border border-black/[0.08] bg-[#F5F5F7]/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-[#6E6E73]">
            Facing
          </span>
          <span className="text-[14px] font-semibold text-[#0B0C10] tracking-[-0.01em]">
            {selected.dir}
          </span>
        </div>

        {FACING_OPTIONS.map((opt) => {
          const rad = ((opt.angle - 90) * Math.PI) / 180;
          const x = center + Math.cos(rad) * radius;
          const y = center + Math.sin(rad) * radius;
          const active = opt.dir === value;
          return (
            <button
              key={opt.dir}
              type="button"
              onClick={() => onChange(opt.dir)}
              style={{ left: `${x}px`, top: `${y}px` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full text-[11px] font-semibold transition-all duration-200 ${
                active
                  ? 'bg-[#0B0C10] text-white shadow-[0_6px_16px_rgba(11,12,16,0.22)] scale-110'
                  : 'bg-white text-[#55575E] border border-black/[0.08] hover:border-black/[0.25] hover:text-[#0B0C10]'
              }`}
              aria-label={`${opt.label} road facing`}
            >
              {opt.dir}
            </button>
          );
        })}
      </div>

      <div className="space-y-1 text-[13px]">
        <p className="text-[15px] font-semibold text-[#0B0C10]">{selected.label}-facing road</p>
        <p className="text-[#6E6E73] leading-[1.5]">{selected.hint}.</p>
        <p className="text-[12px] text-[#6E6E73] pt-1">
          Tap any compass point to shift orientation and sunlight live.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

// ── Palette ──────────────────────────────────────────────────────────────────
const B = (a: number) => `rgba(8,145,209,${a})`;
const G = "#22C55E";
const W = (a: number) => `rgba(255,255,255,${a})`;

// ── Desktop SVG constants ─────────────────────────────────────────────────────
const VB_W = 1200;
const VB_H = 418;
const BAND_Y = 316;

// ═════════════════════════════════════════════════════════════════════════════
// DESKTOP DOMAIN VISUALIZATIONS
// ═════════════════════════════════════════════════════════════════════════════

function DataCentersSvg() {
  const racks = [
    { x: 60, label: "RACK-A" },
    { x: 170, label: "RACK-B" },
  ];
  const RW = 72, RH = 244, RY = 36;

  return (
    <g>
      {/* Cold aisle */}
      <rect x={132} y={RY} width={38} height={RH} fill={B(0.05)} />
      <text
        x={151} y={RY + RH / 2}
        textAnchor="middle" fontSize={5}
        fill={B(0.22)} fontFamily="monospace" letterSpacing={0.5}
        transform={`rotate(-90 151 ${RY + RH / 2})`}
      >COLD AISLE</text>

      {racks.map((rack, ri) => {
        const cx = rack.x + RW / 2;
        const utils = [0.72, 0.44, 0.91, 0.58, 0.35, 0.63];
        return (
          <g key={ri}>
            <rect x={rack.x} y={RY} width={RW} height={RH} rx={2}
              fill={B(0.07)} stroke={B(0.24)} strokeWidth={0.8} />
            <rect x={rack.x} y={RY} width={RW} height={18} rx={2} fill={B(0.22)} />
            <text x={cx} y={RY + 12} textAnchor="middle"
              fontSize={5.5} fill={B(0.88)} fontFamily="monospace" letterSpacing={0.5}>
              {rack.label}
            </text>

            {utils.map((util, i) => {
              const uy = RY + 23 + i * 33;
              return (
                <g key={i}>
                  <rect x={rack.x + 4} y={uy} width={RW - 8} height={27} rx={1.5}
                    fill={B(0.08)} stroke={B(0.12)} strokeWidth={0.4} />
                  {/* util bar */}
                  <rect x={rack.x + 7} y={uy + 10} width={RW - 30} height={3} rx={1} fill={B(0.07)} />
                  <rect x={rack.x + 7} y={uy + 10} width={(RW - 30) * util} height={3} rx={1}
                    fill={util > 0.8 ? "rgba(251,191,36,0.55)" : B(0.40)} />
                  {/* LEDs */}
                  {[G, B(0.55), G].map((col, li) => (
                    <motion.circle key={li}
                      cx={rack.x + RW - 8 - li * 8} cy={uy + 13}
                      r={2.4} fill={col}
                      animate={{ opacity: [0.38, 1, 0.38] }}
                      transition={{ duration: 1.4 + li * 0.18, delay: i * 0.08 + ri * 0.2 + li * 0.04, repeat: Infinity }}
                    />
                  ))}
                </g>
              );
            })}

            {/* PDU */}
            <rect x={rack.x + 4} y={RY + RH - 14} width={RW - 8} height={10} rx={1.5}
              fill={B(0.05)} stroke={B(0.14)} strokeWidth={0.4} />
            <text x={cx} y={RY + RH - 6} textAnchor="middle"
              fontSize={4.5} fill={B(0.32)} fontFamily="monospace">PDU</text>
          </g>
        );
      })}

      {/* Cross-rack fiber */}
      {[88, 136, 184, 232].map((y, i) => (
        <g key={i}>
          <line x1={132} y1={y} x2={170} y2={y} stroke={B(0.22)} strokeWidth={0.6} />
          <motion.circle cy={y} r={2} fill={B(0.85)}
            animate={{ cx: [132, 170, 132] }}
            transition={{ duration: 1.7 + i * 0.4, delay: i * 0.7, repeat: Infinity, ease: "linear" }}
          />
        </g>
      ))}

      {/* Connector to band */}
      <line x1={150} y1={RY + RH} x2={150} y2={BAND_Y}
        stroke={B(0.18)} strokeWidth={0.5} strokeDasharray="3 3" />
      <circle cx={150} cy={BAND_Y} r={2.8} fill={B(0.45)} />
    </g>
  );
}

function NetworkSvg() {
  type Kind = "wan" | "core" | "dist" | "ap";
  const nodes: { id: string; x: number; y: number; r: number; kind: Kind }[] = [
    { id: "wan", x: 450, y: 62,  r: 13, kind: "wan"  },
    { id: "c1",  x: 402, y: 122, r: 9,  kind: "core" },
    { id: "c2",  x: 498, y: 122, r: 9,  kind: "core" },
    { id: "d1",  x: 358, y: 188, r: 7,  kind: "dist" },
    { id: "d2",  x: 450, y: 188, r: 7,  kind: "dist" },
    { id: "d3",  x: 542, y: 188, r: 7,  kind: "dist" },
    { id: "ap1", x: 335, y: 252, r: 6,  kind: "ap"   },
    { id: "ap2", x: 428, y: 252, r: 6,  kind: "ap"   },
    { id: "ap3", x: 530, y: 252, r: 6,  kind: "ap"   },
  ];
  const edges = [
    ["wan","c1"],["wan","c2"],
    ["c1","d1"],["c1","d2"],["c2","d2"],["c2","d3"],
    ["d1","ap1"],["d2","ap2"],["d3","ap3"],
  ];

  function hex(cx: number, cy: number, r: number) {
    return [0,1,2,3,4,5].map(i => {
      const a = (i * 60 - 90) * Math.PI / 180;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(" ");
  }

  return (
    <g>
      {/* Tier guides */}
      {[
        { y: 62, label: "WAN" }, { y: 122, label: "CORE" },
        { y: 188, label: "DIST" }, { y: 252, label: "ACCESS" },
      ].map(t => (
        <g key={t.label}>
          <line x1={308} y1={t.y} x2={590} y2={t.y}
            stroke={B(0.06)} strokeWidth={0.5} strokeDasharray="2 3" />
          <text x={310} y={t.y - 3}
            fontSize={5.5} fill={B(0.28)} fontFamily="monospace" letterSpacing={0.3}>{t.label}</text>
        </g>
      ))}

      {/* Edges */}
      {edges.map(([aId, bId], i) => {
        const a = nodes.find(n => n.id === aId)!;
        const b = nodes.find(n => n.id === bId)!;
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
          stroke={B(0.20)} strokeWidth={0.65} />;
      })}

      {/* Wireless coverage zones */}
      {nodes.filter(n => n.kind === "ap").map((ap, i) => (
        <ellipse key={i} cx={ap.x} cy={ap.y} rx={68} ry={30}
          fill={B(0.05)} stroke={B(0.18)} strokeWidth={0.6} strokeDasharray="3 2" />
      ))}

      {/* Pulse signals */}
      {[
        { path: ["wan","c1","d1","ap1"], delay: 0.3 },
        { path: ["wan","c2","d3","ap3"], delay: 1.4 },
      ].map((p, pi) => {
        const pts = p.path.map(id => nodes.find(n => n.id === id)!);
        return (
          <motion.circle key={pi} r={2.5} fill={B(0.9)}
            animate={{
              cx: pts.map(n => n.x),
              cy: pts.map(n => n.y),
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{ duration: 2.4, delay: p.delay, repeat: Infinity, ease: "linear" }}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map(n => {
        if (n.kind === "wan") return (
          <circle key={n.id} cx={n.x} cy={n.y} r={n.r}
            fill={B(0.28)} stroke={B(0.62)} strokeWidth={1.2} />
        );
        if (n.kind === "core") return (
          <polygon key={n.id} points={hex(n.x, n.y, n.r)}
            fill={B(0.50)} stroke={B(0.72)} strokeWidth={0.8} />
        );
        if (n.kind === "dist") return (
          <rect key={n.id} x={n.x - n.r} y={n.y - n.r * 0.75} width={n.r * 2} height={n.r * 1.5} rx={1.5}
            fill={B(0.35)} stroke={B(0.55)} strokeWidth={0.7} />
        );
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={n.r} fill={B(0.22)} stroke={B(0.40)} strokeWidth={0.7} />
            <motion.circle cx={n.x} cy={n.y} r={n.r}
              fill="none" stroke={B(0.22)} strokeWidth={0.5}
              animate={{ r: [n.r, n.r + 12], opacity: [0.45, 0] }}
              transition={{ duration: 2.5, delay: parseInt(n.id.replace("ap","")) * 0.35, repeat: Infinity }}
            />
          </g>
        );
      })}

      {/* Connector to band */}
      <line x1={450} y1={260} x2={450} y2={BAND_Y}
        stroke={B(0.18)} strokeWidth={0.5} strokeDasharray="3 3" />
      <circle cx={450} cy={BAND_Y} r={2.8} fill={B(0.45)} />
    </g>
  );
}

function SecuritySvg() {
  const BX = 616, BY = 38, BW = 268, BH = 255;
  const midX = BX + BW / 2;
  const midY = BY + BH / 2;

  function fovCone(cx: number, cy: number, angleDeg: number) {
    const len = 95, spread = 50;
    const rad = (angleDeg - 90) * Math.PI / 180;
    const sr = (spread / 2) * Math.PI / 180;
    const x1 = cx + len * Math.cos(rad - sr);
    const y1 = cy + len * Math.sin(rad - sr);
    const x2 = cx + len * Math.cos(rad + sr);
    const y2 = cy + len * Math.sin(rad + sr);
    return `M${cx},${cy} L${x1},${y1} A${len},${len} 0 0,1 ${x2},${y2} Z`;
  }

  const cameras = [
    { x: BX + 10, y: BY + 10, angle: 135 },
    { x: BX + BW - 10, y: BY + 10, angle: 225 },
    { x: BX + 10, y: BY + BH - 10, angle: 45 },
    { x: BX + BW - 10, y: BY + BH - 10, angle: 315 },
  ];
  const readers = [
    { x: midX, y: BY + 8 },
    { x: BX + 8, y: midY },
  ];
  const zoneLabels = [
    { x: BX + BW / 4, y: BY + BH / 4, t: "LOBBY" },
    { x: BX + 3 * BW / 4, y: BY + BH / 4, t: "OFFICE" },
    { x: BX + BW / 4, y: BY + 3 * BH / 4, t: "SERVER" },
    { x: BX + 3 * BW / 4, y: BY + 3 * BH / 4, t: "CONF" },
  ];

  return (
    <g>
      <rect x={BX} y={BY} width={BW / 2} height={BH / 2} fill={B(0.04)} />
      <rect x={BX + BW / 2} y={BY + BH / 2} width={BW / 2} height={BH / 2} fill={B(0.03)} />

      <line x1={midX} y1={BY} x2={midX} y2={BY + BH} stroke={B(0.25)} strokeWidth={0.8} />
      <line x1={BX} y1={midY} x2={BX + BW} y2={midY} stroke={B(0.25)} strokeWidth={0.8} />
      <rect x={BX} y={BY} width={BW} height={BH} fill="none"
        stroke={B(0.46)} strokeWidth={1.0} rx={2} />

      {zoneLabels.map((l, i) => (
        <text key={i} x={l.x} y={l.y} textAnchor="middle"
          fontSize={6.5} fill={W(0.18)} fontFamily="monospace">{l.t}</text>
      ))}

      {cameras.map((cam, i) => (
        <motion.path key={i} d={fovCone(cam.x, cam.y, cam.angle)}
          fill={B(0.07)} stroke={B(0.14)} strokeWidth={0.4}
          animate={{ opacity: [0.45, 0.90, 0.45] }}
          transition={{ duration: 3.8, delay: i * 0.75, repeat: Infinity }}
        />
      ))}

      {cameras.map((cam, i) => (
        <g key={i}>
          <circle cx={cam.x} cy={cam.y} r={6} fill={B(0.55)} stroke={B(0.76)} strokeWidth={0.8} />
          <motion.circle cx={cam.x} cy={cam.y} r={6}
            fill="none" stroke={B(0.3)} strokeWidth={0.5}
            animate={{ r: [6, 16], opacity: [0.45, 0] }}
            transition={{ duration: 2.6, delay: i * 0.6, repeat: Infinity }}
          />
        </g>
      ))}

      {readers.map((r, i) => (
        <g key={i}>
          <rect x={r.x - 4} y={r.y - 6} width={8} height={12} rx={1.5}
            fill={B(0.32)} stroke={B(0.56)} strokeWidth={0.6} />
          <motion.circle cx={r.x} cy={r.y} r={2} fill={G}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, delay: i * 0.6, repeat: Infinity }}
          />
        </g>
      ))}

      {/* Connector to band */}
      <line x1={750} y1={BY + BH} x2={750} y2={BAND_Y}
        stroke={B(0.18)} strokeWidth={0.5} strokeDasharray="3 3" />
      <circle cx={750} cy={BAND_Y} r={2.8} fill={B(0.45)} />
    </g>
  );
}

function BuildingsSvg() {
  const BX = 938, BY = 42, BW = 202, FLOOR_H = 72, NUM_FLOORS = 3;
  const BH = NUM_FLOORS * FLOOR_H;
  const BMS_X = BX + BW + 16;
  const NUM_ROOMS = 4;
  const CELL_W = BW / NUM_ROOMS;
  const sensorMap: number[][] = [[0, 2], [1, 3], [0, 2, 3]];
  const temps = ["22°C", "23°C", "21°C"];

  return (
    <g>
      <rect x={BX} y={BY} width={BW} height={BH} rx={2}
        fill="none" stroke={B(0.35)} strokeWidth={1.0} />

      <line x1={BMS_X} y1={BY} x2={BMS_X} y2={BY + BH}
        stroke={B(0.52)} strokeWidth={1.5} />
      <text x={BMS_X + 5} y={BY - 4}
        fontSize={6} fill={B(0.55)} fontFamily="monospace">BMS</text>

      {Array.from({ length: NUM_FLOORS }, (_, fi) => {
        const floorY = BY + fi * FLOOR_H;
        return (
          <g key={fi}>
            {fi > 0 && (
              <line x1={BX} y1={floorY} x2={BX + BW} y2={floorY}
                stroke={B(0.18)} strokeWidth={0.6} />
            )}
            <text x={BX - 8} y={floorY + FLOOR_H / 2 + 3}
              textAnchor="middle" fontSize={7}
              fill={B(0.50)} fontFamily="monospace">
              F{NUM_FLOORS - fi}
            </text>

            {Array.from({ length: NUM_ROOMS }, (_, ci) => {
              const has = sensorMap[fi].includes(ci);
              const cellX = BX + ci * CELL_W;
              const nodeCx = cellX + CELL_W / 2;
              const nodeCy = floorY + FLOOR_H / 2;
              return (
                <g key={ci}>
                  <rect x={cellX + 1} y={floorY + 2} width={CELL_W - 2} height={FLOOR_H - 4} rx={1}
                    fill={has ? B(0.09) : B(0.03)} stroke={B(0.10)} strokeWidth={0.35} />
                  {/* Windows */}
                  {[0, 1].map(wi => (
                    <rect key={wi} x={cellX + 5 + wi * 18} y={floorY + 9} width={12} height={7} rx={0.5}
                      fill={B(0.10)} stroke={B(0.22)} strokeWidth={0.3} />
                  ))}
                  {has && (
                    <>
                      <line x1={nodeCx} y1={nodeCy} x2={BMS_X} y2={nodeCy}
                        stroke={B(0.14)} strokeWidth={0.5} strokeDasharray="2 2" />
                      <motion.circle cx={nodeCx} cy={nodeCy} r={5}
                        fill={B(0.55)} stroke={B(0.35)} strokeWidth={0.5}
                        animate={{ opacity: [0.38, 1, 0.38] }}
                        transition={{ duration: 2.8, delay: (fi * NUM_ROOMS + ci) * 0.1, repeat: Infinity }}
                      />
                      <motion.circle cx={BMS_X} cy={nodeCy} r={2.8}
                        fill={B(0.7)}
                        animate={{ opacity: [0.38, 1, 0.38] }}
                        transition={{ duration: 2.8, delay: (fi * NUM_ROOMS + ci) * 0.1 + 0.3, repeat: Infinity }}
                      />
                    </>
                  )}
                </g>
              );
            })}

            <text x={BMS_X + 8} y={floorY + FLOOR_H / 2 + 3}
              fontSize={6.5} fill={B(0.42)} fontFamily="monospace">
              {temps[fi]}
            </text>
          </g>
        );
      })}

      {[0, 1].map(i => (
        <motion.circle key={i} cx={BMS_X} r={3}
          fill={B(0.75)}
          animate={{ cy: [BY, BY + BH, BY] }}
          transition={{ duration: 3.5, delay: i * 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Connector to band */}
      <line x1={1050} y1={BY + BH} x2={1050} y2={BAND_Y}
        stroke={B(0.18)} strokeWidth={0.5} strokeDasharray="3 3" />
      <circle cx={1050} cy={BAND_Y} r={2.8} fill={B(0.45)} />
    </g>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// DESKTOP BLUEPRINT
// ═════════════════════════════════════════════════════════════════════════════

const COL_LABELS = [
  { x: 0,   n: "01", name: "DATA CENTERS"        },
  { x: 300, n: "02", name: "ENTERPRISE NETWORKS"  },
  { x: 600, n: "03", name: "SECURITY SYSTEMS"     },
  { x: 900, n: "04", name: "SMART BUILDINGS"      },
];

const STATUS_ITEMS = [
  { cx: 150,  text: "UPTIME  99.999%"      },
  { cx: 450,  text: "247 NODES  ACTIVE"    },
  { cx: 750,  text: "12 CAMERAS  ONLINE"   },
  { cx: 1050, text: "23°C AVG  OPTIMIZED"  },
];

function DesktopBlueprint({ inView }: { inView: boolean }) {
  return (
    <div
      className="hidden lg:block w-full relative overflow-hidden rounded-xl"
      style={{
        aspectRatio: `${VB_W} / ${VB_H}`,
        boxShadow: "0 0 0 1px rgba(8,145,209,0.18), 0 24px 64px -12px rgba(8,145,209,0.14), 0 8px 32px -4px rgba(0,0,0,0.36)",
      }}
    >
      {/* Base */}
      <div className="absolute inset-0" style={{ background: "#07111E" }} />
      {/* Grid */}
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(rgba(8,145,209,0.026) 1px, transparent 1px), linear-gradient(90deg, rgba(8,145,209,0.026) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
      }} />

      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={inView ? { clipPath: "inset(0 0 0% 0)" } : {}}
        transition={{ duration: 1.15, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <filter id="bp-glow" x="-20%" y="-120%" width="140%" height="340%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Column dividers */}
          {[300, 600, 900].map(x => (
            <line key={x} x1={x} y1={0} x2={x} y2={VB_H}
              stroke={W(0.07)} strokeWidth={0.5} />
          ))}

          {/* Corner brackets */}
          {[
            [10, 10,         14,  14],
            [VB_W - 10, 10, -14,  14],
            [10, VB_H - 10,  14, -14],
            [VB_W - 10, VB_H - 10, -14, -14],
          ].map(([x, y, dx, dy], i) => (
            <polyline key={i}
              points={`${x + dx},${y} ${x},${y} ${x},${y + dy}`}
              fill="none" stroke={B(0.32)} strokeWidth={0.8} />
          ))}

          {/* Domain labels */}
          {COL_LABELS.map((col) => (
            <text key={col.n} x={col.x + 12} y={22}
              fontSize={7} fill={B(0.45)} fontFamily="monospace" letterSpacing={0.6}>
              {col.n}  {col.name}
            </text>
          ))}

          {/* Visualizations */}
          <DataCentersSvg />
          <NetworkSvg />
          <SecuritySvg />
          <BuildingsSvg />

          {/* GF Integration Band */}
          <rect x={0} y={BAND_Y - 14} width={VB_W} height={28} fill={B(0.07)} />
          <line x1={0} y1={BAND_Y} x2={VB_W} y2={BAND_Y}
            stroke={B(0.95)} strokeWidth={2.5}
            filter="url(#bp-glow)" />

          {/* Band label */}
          <circle cx={16} cy={BAND_Y} r={5} fill={B(0.95)} />
          <text x={30} y={BAND_Y + 3.5}
            fontSize={9.5} fill={B(0.92)} fontFamily="monospace" letterSpacing={1.0}>
            GREEN FIELD INTEGRATION LAYER
          </text>

          {/* Signal pulses */}
          {[0, 1, 2, 3].map(i => (
            <motion.circle key={i} cy={BAND_Y} r={4}
              fill={B(0.92)} filter="url(#bp-glow)"
              animate={{ cx: [-24, VB_W + 24], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 4.2, delay: i * 1.05,
                repeat: Infinity, ease: "linear",
                times: [0, 0.04, 0.96, 1],
              }}
            />
          ))}

          {/* Status below band */}
          {STATUS_ITEMS.map((s, i) => (
            <g key={i}>
              <motion.circle cx={s.cx - 44} cy={BAND_Y + 30} r={2.8} fill={G}
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, delay: i * 0.4, repeat: Infinity }}
              />
              <text x={s.cx - 35} y={BAND_Y + 34}
                fontSize={7} fill={W(0.38)} fontFamily="monospace" letterSpacing={0.3}>
                {s.text}
              </text>
            </g>
          ))}

          {/* Blueprint title block */}
          <text x={VB_W - 12} y={VB_H - 10}
            textAnchor="end" fontSize={6.5}
            fill={W(0.16)} fontFamily="monospace" letterSpacing={0.5}>
            ENTERPRISE INFRASTRUCTURE · GREEN FIELD SOLUTIONS · SCALE NTS
          </text>
        </svg>
      </motion.div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// MOBILE BLUEPRINT — 4 stacked zones, GF band as horizontal separator
// ═════════════════════════════════════════════════════════════════════════════

const MB_W = 380;
const MB_ZONE_H = 148;
const MB_BAND_H = 28;
const MB_ZONES = 4;
const MB_H = MB_ZONES * MB_ZONE_H + (MB_ZONES - 1) * MB_BAND_H + 16;

function MobileDCZone({ y }: { y: number }) {
  const racks = [{ x: 55 }, { x: 210 }];
  const RW = 80, RH = 100;
  const ry = y + 26;
  return (
    <g>
      {racks.map((r, ri) => (
        <g key={ri}>
          <rect x={r.x} y={ry} width={RW} height={RH} rx={2}
            fill={B(0.07)} stroke={B(0.24)} strokeWidth={0.8} />
          <rect x={r.x} y={ry} width={RW} height={16} rx={2} fill={B(0.22)} />
          {[0,1,2,3].map(i => (
            <g key={i}>
              <rect x={r.x + 4} y={ry + 20 + i * 20} width={RW - 8} height={15} rx={1.5}
                fill={B(0.08)} stroke={B(0.12)} strokeWidth={0.4} />
              {[G, B(0.5), G].map((c, li) => (
                <motion.circle key={li}
                  cx={r.x + RW - 8 - li * 8} cy={ry + 27 + i * 20}
                  r={2.2} fill={c}
                  animate={{ opacity: [0.38, 1, 0.38] }}
                  transition={{ duration: 1.4, delay: i * 0.08 + ri * 0.2 + li * 0.04, repeat: Infinity }}
                />
              ))}
            </g>
          ))}
        </g>
      ))}
      {/* Cold aisle */}
      <rect x={135} y={ry} width={75} height={RH} fill={B(0.04)} />
      {/* Fiber */}
      {[45, 75].map((fy, i) => (
        <g key={i}>
          <line x1={135} y1={ry + fy} x2={210} y2={ry + fy} stroke={B(0.22)} strokeWidth={0.6} />
          <motion.circle cy={ry + fy} r={2} fill={B(0.85)}
            animate={{ cx: [135, 210, 135] }}
            transition={{ duration: 1.7, delay: i * 0.8, repeat: Infinity, ease: "linear" }}
          />
        </g>
      ))}
    </g>
  );
}

function MobileNetworkZone({ y }: { y: number }) {
  const oy = y + 16;
  const nodes = [
    { x: 190, y: oy + 12, r: 11, kind: "wan" },
    { x: 130, y: oy + 56, r: 8, kind: "core" },
    { x: 250, y: oy + 56, r: 8, kind: "core" },
    { x: 80,  y: oy + 106, r: 6, kind: "ap"   },
    { x: 190, y: oy + 106, r: 6, kind: "ap"   },
    { x: 300, y: oy + 106, r: 6, kind: "ap"   },
  ];
  const edges = [[0,1],[0,2],[1,3],[1,4],[2,4],[2,5]];

  function hex(cx: number, cy: number, r: number) {
    return [0,1,2,3,4,5].map(i => {
      const a = (i*60-90)*Math.PI/180;
      return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`;
    }).join(" ");
  }

  return (
    <g>
      {edges.map(([a,b], i) => (
        <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke={B(0.20)} strokeWidth={0.65} />
      ))}
      {nodes.map((n, i) => {
        if (n.kind === "wan") return (
          <circle key={i} cx={n.x} cy={n.y} r={n.r}
            fill={B(0.28)} stroke={B(0.62)} strokeWidth={1.2} />
        );
        if (n.kind === "core") return (
          <polygon key={i} points={hex(n.x, n.y, n.r)}
            fill={B(0.50)} stroke={B(0.72)} strokeWidth={0.8} />
        );
        return (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={n.r} fill={B(0.22)} stroke={B(0.40)} strokeWidth={0.7} />
            <motion.circle cx={n.x} cy={n.y} r={n.r}
              fill="none" stroke={B(0.22)} strokeWidth={0.5}
              animate={{ r: [n.r, n.r + 12], opacity: [0.45, 0] }}
              transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}
            />
          </g>
        );
      })}
    </g>
  );
}

function MobileSecurityZone({ y }: { y: number }) {
  const BX = 40, BY = y + 18, BW = 300, BH = 108;
  const midX = BX + BW/2, midY = BY + BH/2;

  function cone(cx: number, cy: number, ang: number) {
    const len = 60, sp = 50;
    const rad = (ang-90)*Math.PI/180, sr = sp/2*Math.PI/180;
    const x1=cx+len*Math.cos(rad-sr), y1=cy+len*Math.sin(rad-sr);
    const x2=cx+len*Math.cos(rad+sr), y2=cy+len*Math.sin(rad+sr);
    return `M${cx},${cy} L${x1},${y1} A${len},${len} 0 0,1 ${x2},${y2} Z`;
  }

  const cams = [
    { x: BX+8, y: BY+8, a: 135 }, { x: BX+BW-8, y: BY+8, a: 225 },
    { x: BX+8, y: BY+BH-8, a: 45 }, { x: BX+BW-8, y: BY+BH-8, a: 315 },
  ];

  return (
    <g>
      <rect x={BX} y={BY} width={BW/2} height={BH/2} fill={B(0.04)} />
      <rect x={midX} y={midY} width={BW/2} height={BH/2} fill={B(0.03)} />
      <line x1={midX} y1={BY} x2={midX} y2={BY+BH} stroke={B(0.22)} strokeWidth={0.7} />
      <line x1={BX} y1={midY} x2={BX+BW} y2={midY} stroke={B(0.22)} strokeWidth={0.7} />
      <rect x={BX} y={BY} width={BW} height={BH} fill="none" stroke={B(0.44)} strokeWidth={0.9} rx={2} />
      {[
        {x:BX+BW/4, y:midY-BH/6, t:"LOBBY"}, {x:BX+3*BW/4, y:midY-BH/6, t:"OFFICE"},
        {x:BX+BW/4, y:midY+BH/4, t:"SERVER"}, {x:BX+3*BW/4, y:midY+BH/4, t:"CONF"},
      ].map((l,i)=>(<text key={i} x={l.x} y={l.y} textAnchor="middle" fontSize={6.5} fill={W(0.18)} fontFamily="monospace">{l.t}</text>))}
      {cams.map((c,i)=>(
        <g key={i}>
          <motion.path d={cone(c.x,c.y,c.a)} fill={B(0.07)} stroke={B(0.14)} strokeWidth={0.4}
            animate={{ opacity:[0.45,0.9,0.45] }} transition={{ duration:3.8, delay:i*0.7, repeat:Infinity }} />
          <circle cx={c.x} cy={c.y} r={5.5} fill={B(0.55)} stroke={B(0.76)} strokeWidth={0.8} />
          <motion.circle cx={c.x} cy={c.y} r={5.5} fill="none" stroke={B(0.3)} strokeWidth={0.5}
            animate={{ r:[5.5,14], opacity:[0.4,0] }} transition={{ duration:2.6, delay:i*0.6, repeat:Infinity }} />
        </g>
      ))}
    </g>
  );
}

function MobileBuildingZone({ y }: { y: number }) {
  const BX=60, BY=y+16, BW=220, FH=38, NF=3, BH=NF*FH, BMS=BX+BW+14;
  const sensorMap=[[0,2],[1,3],[0,3]];
  const NCR=4, CW=BW/NCR;

  return (
    <g>
      <rect x={BX} y={BY} width={BW} height={BH} rx={2} fill="none" stroke={B(0.35)} strokeWidth={0.9} />
      <line x1={BMS} y1={BY} x2={BMS} y2={BY+BH} stroke={B(0.52)} strokeWidth={1.5} />
      <text x={BMS+4} y={BY-4} fontSize={6} fill={B(0.55)} fontFamily="monospace">BMS</text>
      {Array.from({length:NF},(_,fi)=>{
        const fy=BY+fi*FH;
        return (
          <g key={fi}>
            {fi>0&&<line x1={BX} y1={fy} x2={BX+BW} y2={fy} stroke={B(0.18)} strokeWidth={0.5} />}
            <text x={BX-7} y={fy+FH/2+3} textAnchor="middle" fontSize={6} fill={B(0.5)} fontFamily="monospace">F{NF-fi}</text>
            {Array.from({length:NCR},(_,ci)=>{
              const has=sensorMap[fi].includes(ci);
              const cx=BX+ci*CW+CW/2, cy=fy+FH/2;
              return (
                <g key={ci}>
                  <rect x={BX+ci*CW+1} y={fy+2} width={CW-2} height={FH-4} rx={1}
                    fill={has?B(0.09):B(0.03)} stroke={B(0.10)} strokeWidth={0.3} />
                  {has&&(
                    <>
                      <line x1={cx} y1={cy} x2={BMS} y2={cy} stroke={B(0.13)} strokeWidth={0.5} strokeDasharray="2 2" />
                      <motion.circle cx={cx} cy={cy} r={4} fill={B(0.55)}
                        animate={{ opacity:[0.38,1,0.38] }}
                        transition={{ duration:2.8, delay:(fi*NCR+ci)*0.1, repeat:Infinity }} />
                    </>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      {[0,1].map(i=>(
        <motion.circle key={i} cx={BMS} r={3} fill={B(0.75)}
          animate={{ cy:[BY,BY+BH,BY] }}
          transition={{ duration:3.5, delay:i*1.8, repeat:Infinity, ease:"easeInOut" }} />
      ))}
    </g>
  );
}

function MobileBlueprint({ inView }: { inView: boolean }) {
  const zoneY = (i: number) => i * (MB_ZONE_H + MB_BAND_H) + 8;
  const bandY  = (i: number) => zoneY(i) + MB_ZONE_H; // y of band after zone i

  const ZONE_LABELS = ["01  DATA CENTERS","02  ENT. NETWORKS","03  SECURITY SYS.","04  SMART BUILDINGS"];

  return (
    <div
      className="lg:hidden w-full relative overflow-hidden rounded-xl"
      style={{ aspectRatio: `${MB_W} / ${MB_H}` }}
    >
      <div className="absolute inset-0" style={{ background: "#07111E" }} />
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(rgba(8,145,209,0.026) 1px, transparent 1px), linear-gradient(90deg, rgba(8,145,209,0.026) 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }} />
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={inView ? { clipPath: "inset(0 0 0% 0)" } : {}}
        transition={{ duration: 1.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg
          viewBox={`0 0 ${MB_W} ${MB_H}`}
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <filter id="mb-glow" x="-20%" y="-120%" width="140%" height="340%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Zone labels */}
          {ZONE_LABELS.map((label, i) => (
            <text key={i} x={12} y={zoneY(i) + 16}
              fontSize={7.5} fill={B(0.45)} fontFamily="monospace" letterSpacing={0.5}>
              {label}
            </text>
          ))}

          <MobileDCZone       y={zoneY(0)} />
          <MobileNetworkZone  y={zoneY(1)} />
          <MobileSecurityZone y={zoneY(2)} />
          <MobileBuildingZone y={zoneY(3)} />

          {/* GF separator bands */}
          {[0, 1, 2].map(i => {
            const by = bandY(i);
            const bMid = by + MB_BAND_H / 2;
            return (
              <g key={i}>
                <line x1={0} y1={bMid} x2={MB_W} y2={bMid}
                  stroke={B(0.85)} strokeWidth={1.2} filter="url(#mb-glow)" />
                <circle cx={12} cy={bMid} r={3} fill={B(0.9)} />
                <text x={22} y={bMid + 3.5}
                  fontSize={7} fill={B(0.78)} fontFamily="monospace" letterSpacing={0.6}>
                  GF INTEGRATION
                </text>
                {/* Single pulse per band */}
                <motion.circle cy={bMid} r={3.5}
                  fill={B(0.9)} filter="url(#mb-glow)"
                  animate={{ cx: [-12, MB_W + 12], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 3.5, delay: i * 1.1, repeat: Infinity, ease: "linear", times: [0,0.05,0.95,1] }}
                />
              </g>
            );
          })}

          {/* Title */}
          <text x={MB_W - 8} y={MB_H - 6}
            textAnchor="end" fontSize={6}
            fill={W(0.15)} fontFamily="monospace" letterSpacing={0.4}>
            GREEN FIELD SOLUTIONS · INTEGRATED SYSTEMS
          </text>
        </svg>
      </motion.div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// ROOT EXPORT
// ═════════════════════════════════════════════════════════════════════════════

export function InfrastructureBlueprint() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <DesktopBlueprint inView={inView} />
      <MobileBlueprint  inView={inView} />
    </motion.div>
  );
}

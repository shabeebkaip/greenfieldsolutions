"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  SOLUTION_DOMAINS,
  DEFAULT_ACTIVE_DOMAIN,
  type SolutionDomain,
} from "@/content/solutions";

// Shared palette — all vizzes use dark-background, brand-blue, green LEDs
const VIZ_BG = "#07111E";
const B = (a: number) => `rgba(8,145,209,${a})`;
const G = "#22C55E";
const W = (a: number) => `rgba(255,255,255,${a})`;
const Y = (a: number) => `rgba(251,191,36,${a})`;

// ─────────────────────────────────────────────────────────────────────────────
// DATA CENTERS  ·  server racks, LEDs, utilization, cold aisle, cross-rack
// ─────────────────────────────────────────────────────────────────────────────
type RackUnit = { u: 1 | 2; on: boolean; util?: number; model?: string };

function renderRack(
  units: RackUnit[],
  tx: number,
  label: string,
  rackIdx: number
) {
  const RW = 148;
  const TRAY = 20;
  const U1 = 26;
  const U2 = 52;
  const PAD = 4;
  const GAP = 2;
  let uy = TRAY + 4;

  return (
    <g key={label} transform={`translate(${tx},28)`}>
      <rect x={0} y={0} width={RW} height={400} rx={4}
        fill={B(0.07)} stroke={B(0.28)} strokeWidth={1} />
      <rect x={0} y={0} width={RW} height={TRAY} rx={4}
        fill={B(0.18)} />
      <text x={RW / 2} y={14} textAnchor="middle" fontSize={7}
        fill={B(0.75)} fontFamily="monospace" letterSpacing={1}>
        {label}
      </text>

      {units.map((unit, ui) => {
        const uh = unit.u === 1 ? U1 : U2;
        const y = uy;
        uy += uh + GAP;
        const barW = RW - PAD * 2 - 38;

        return (
          <g key={ui}>
            <rect x={PAD} y={y} width={RW - PAD * 2} height={uh - 1} rx={2}
              fill={unit.on ? B(unit.u === 2 ? 0.13 : 0.08) : B(0.03)}
              stroke={B(unit.on ? 0.16 : 0.05)} strokeWidth={0.5} />

            {unit.on && unit.model && (
              <text x={PAD + 8} y={y + 9} fontSize={5.5}
                fill={B(0.35)} fontFamily="monospace">{unit.model}</text>
            )}

            {unit.on && unit.util !== undefined && (
              <>
                <rect x={PAD + 6} y={y + uh / 2 - 2} width={barW} height={4.5} rx={2}
                  fill={B(0.08)} />
                <motion.rect x={PAD + 6} y={y + uh / 2 - 2}
                  width={barW * unit.util} height={4.5} rx={2}
                  fill={unit.util > 0.78 ? Y(0.72) : B(0.55)}
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 3 + ui * 0.2, delay: rackIdx * 0.4 + ui * 0.15, repeat: Infinity }} />
                <text x={RW - PAD - 28} y={y + uh / 2 + 2.5} fontSize={5.5}
                  fill={B(0.38)} fontFamily="monospace">
                  {Math.round(unit.util * 100)}%
                </text>
              </>
            )}

            {unit.on && (
              <>
                {[0, 1, 2].map(p => (
                  <rect key={p} x={PAD + 4} y={y + 4 + p * 5} width={3.5} height={3.5} rx={0.5}
                    fill={B(0.38)} />
                ))}
                {[0, 1, 2].map(li => (
                  <motion.circle key={li}
                    cx={RW - PAD - 5 - (2 - li) * 9}
                    cy={y + uh / 2}
                    r={2.8}
                    fill={li === 1 && unit.util && unit.util > 0.78 ? Y(0.9) : G}
                    animate={{ opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 1.3 + li * 0.25, delay: ui * 0.07 + li * 0.05 + rackIdx * 0.2, repeat: Infinity }} />
                ))}
              </>
            )}
          </g>
        );
      })}

      <rect x={PAD} y={360} width={RW - PAD * 2} height={30} rx={2}
        fill={B(0.06)} stroke={B(0.18)} strokeWidth={0.6} />
      <text x={RW / 2} y={378} textAnchor="middle" fontSize={5.5}
        fill={B(0.38)} fontFamily="monospace">PDU-A</text>
    </g>
  );
}

function DataCenterFull() {
  const unitsA: RackUnit[] = [
    { u: 2, on: true, util: 0.72, model: "SRV-X240" },
    { u: 1, on: true },
    { u: 1, on: true },
    { u: 2, on: true, util: 0.44, model: "SRV-X240" },
    { u: 1, on: false },
    { u: 1, on: true },
    { u: 2, on: true, util: 0.91, model: "STG-U600" },
    { u: 1, on: true },
    { u: 1, on: false },
    { u: 1, on: true },
  ];
  const unitsB: RackUnit[] = [
    { u: 1, on: true },
    { u: 2, on: true, util: 0.58, model: "SRV-X480" },
    { u: 1, on: true },
    { u: 1, on: false },
    { u: 2, on: true, util: 0.33, model: "STG-U600" },
    { u: 1, on: true },
    { u: 1, on: true },
    { u: 2, on: true, util: 0.67, model: "SRV-X240" },
    { u: 1, on: false },
    { u: 1, on: true },
  ];

  const connY = [50, 58, 66];

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: VIZ_BG }}>
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(${B(0.035)} 1px, transparent 1px), linear-gradient(90deg, ${B(0.035)} 1px, transparent 1px)`,
        backgroundSize: "36px 36px",
      }} />
      <svg viewBox="0 0 420 470" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Cold aisle band */}
        <rect x={172} y={28} width={76} height={400} fill={B(0.04)} />
        <text x={210} y={232} textAnchor="middle" fontSize={6}
          fill={B(0.25)} fontFamily="monospace" transform="rotate(-90 210 232)" letterSpacing={0.8}>
          COLD AISLE
        </text>

        {renderRack(unitsA, 12, "RACK-A", 0)}
        {renderRack(unitsB, 248, "RACK-B", 1)}

        {/* Cross-rack fiber connections */}
        {connY.map((y, i) => (
          <g key={i}>
            <line x1={160} y1={y} x2={248} y2={y}
              stroke={B(0.22 - i * 0.04)} strokeWidth={0.7 - i * 0.1} />
            <motion.circle r={2.2} cy={y} fill={B(0.8)}
              animate={{ cx: [160, 248, 160] }}
              transition={{ duration: 2.0 + i * 0.55, delay: i * 0.65, repeat: Infinity, ease: "linear" }} />
          </g>
        ))}

        {/* Status */}
        <motion.circle cx={16} cy={460} r={3.2} fill={G}
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2.1, repeat: Infinity }} />
        <text x={25} y={463.5} fontSize={6} fill={W(0.32)} fontFamily="monospace" letterSpacing={0.4}>
          RACK SYSTEMS ONLINE · 18/22 UNITS ACTIVE
        </text>
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ENTERPRISE NETWORKS  ·  3-tier topology, typed nodes, fiber paths, signals
// ─────────────────────────────────────────────────────────────────────────────
function NetworkFull() {
  const nodes = [
    { id: "wan",  x: 210, y: 38,  r: 14, kind: "wan",  label: "INTERNET / WAN" },
    { id: "c1",   x: 130, y: 110, r: 12, kind: "core", label: "CORE-01" },
    { id: "c2",   x: 290, y: 110, r: 12, kind: "core", label: "CORE-02" },
    { id: "d1",   x: 60,  y: 200, r: 9,  kind: "dist", label: "DIST-01" },
    { id: "d2",   x: 180, y: 200, r: 9,  kind: "dist", label: "DIST-02" },
    { id: "d3",   x: 300, y: 200, r: 9,  kind: "dist", label: "DIST-03" },
    { id: "d4",   x: 360, y: 200, r: 9,  kind: "dist", label: "DIST-04" },
    { id: "a1",   x: 35,  y: 300, r: 7,  kind: "ap",   label: "AP-01" },
    { id: "a2",   x: 100, y: 300, r: 7,  kind: "ap",   label: "AP-02" },
    { id: "a3",   x: 165, y: 300, r: 7,  kind: "ap",   label: "AP-03" },
    { id: "a4",   x: 230, y: 300, r: 7,  kind: "ap",   label: "AP-04" },
    { id: "a5",   x: 295, y: 300, r: 7,  kind: "ap",   label: "AP-05" },
    { id: "a6",   x: 370, y: 300, r: 7,  kind: "ap",   label: "AP-06" },
  ];

  const edges = [
    ["wan","c1"],["wan","c2"],
    ["c1","d1"],["c1","d2"],["c1","d3"],
    ["c2","d2"],["c2","d3"],["c2","d4"],
    ["d1","a1"],["d1","a2"],
    ["d2","a2"],["d2","a3"],["d2","a4"],
    ["d3","a4"],["d3","a5"],
    ["d4","a5"],["d4","a6"],
  ];

  const pulseEdges = [["wan","c1"],["c1","d2"],["d3","a5"],["c2","d4"]];

  function nodeShape(n: typeof nodes[0]) {
    if (n.kind === "wan") return (
      <circle cx={n.x} cy={n.y} r={n.r} fill={B(0.25)} stroke={B(0.5)} strokeWidth={1.2} />
    );
    if (n.kind === "core") {
      const pts = [0,1,2,3,4,5].map(i => {
        const a = (i * 60 - 90) * Math.PI / 180;
        return `${n.x + n.r * Math.cos(a)},${n.y + n.r * Math.sin(a)}`;
      }).join(" ");
      return <polygon points={pts} fill={B(0.55)} stroke={B(0.7)} strokeWidth={1} />;
    }
    if (n.kind === "dist") return (
      <rect x={n.x - n.r} y={n.y - n.r * 0.75} width={n.r * 2} height={n.r * 1.5} rx={2}
        fill={B(0.35)} stroke={B(0.55)} strokeWidth={0.8} />
    );
    return (
      <>
        <circle cx={n.x} cy={n.y} r={n.r} fill={B(0.22)} stroke={B(0.40)} strokeWidth={0.7} />
        <motion.circle cx={n.x} cy={n.y} r={n.r + 4} fill="none" stroke={B(0.18)} strokeWidth={0.5}
          animate={{ r: [n.r, n.r + 10], opacity: [0.35, 0] }}
          transition={{ duration: 2.8, delay: parseInt(n.id.replace("a","")) * 0.35, repeat: Infinity }} />
      </>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: VIZ_BG }}>
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(${B(0.04)} 1px, transparent 1px), linear-gradient(90deg, ${B(0.04)} 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
      }} />
      <svg viewBox="0 0 420 390" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Tier labels */}
        {[{ y: 110, label: "CORE" }, { y: 200, label: "DISTRIBUTION" }, { y: 300, label: "ACCESS" }].map(t => (
          <text key={t.label} x={6} y={t.y + 3} fontSize={5.5}
            fill={B(0.3)} fontFamily="monospace" letterSpacing={0.5}>{t.label}</text>
        ))}
        {[110, 200, 300].map(ty => (
          <line key={ty} x1={50} y1={ty} x2={406} y2={ty}
            stroke={B(0.06)} strokeWidth={0.5} strokeDasharray="3 3" />
        ))}

        {/* Edges */}
        {edges.map(([aId, bId], i) => {
          const a = nodes.find(n => n.id === aId)!;
          const b = nodes.find(n => n.id === bId)!;
          return (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke={B(0.18)} strokeWidth={0.65} />
          );
        })}

        {/* Pulse dots */}
        {pulseEdges.map(([aId, bId], i) => {
          const a = nodes.find(n => n.id === aId)!;
          const b = nodes.find(n => n.id === bId)!;
          return (
            <motion.circle key={`p${i}`} r={2.5} fill={B(0.85)}
              animate={{ cx: [a.x, b.x, b.x, a.x], cy: [a.y, b.y, b.y, a.y], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.4, delay: i * 0.7 + 0.3, repeat: Infinity, ease: "linear", times: [0, 0.42, 0.58, 1] }} />
          );
        })}

        {/* Nodes */}
        {nodes.map(n => (
          <g key={n.id}>
            {nodeShape(n)}
            <text x={n.x} y={n.y + n.r + 10} textAnchor="middle" fontSize={5}
              fill={W(0.30)} fontFamily="monospace">{n.label}</text>
          </g>
        ))}

        <motion.circle cx={16} cy={384} r={3.2} fill={G}
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2, repeat: Infinity }} />
        <text x={25} y={387.5} fontSize={6} fill={W(0.30)} fontFamily="monospace" letterSpacing={0.4}>
          13 NODES ACTIVE · FIBER BACKBONE OPERATIONAL
        </text>
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECURITY SYSTEMS  ·  floor plan, camera FOV cones, access control, zones
// ─────────────────────────────────────────────────────────────────────────────
function SecurityFull() {
  // Floor plan: building at x=20,y=30, w=380, h=340
  const BX = 20, BY = 30, BW = 380, BH = 340;

  // Wall segments (room dividers) as [x1,y1,x2,y2]
  const walls: [number, number, number, number][] = [
    [BX + 160, BY, BX + 160, BY + 180],         // vertical center-left wall
    [BX + 280, BY, BX + 280, BY + 340],          // vertical right wall
    [BX, BY + 180, BX + 280, BY + 180],          // horizontal mid wall
    [BX + 160, BY + 180, BX + 160, BY + 340],    // vertical lower-left
    [BX + 100, BY + 180, BX + 100, BY + 340],    // narrow lower-left
  ];

  // Camera positions, angles, and FOV direction (degrees from north=up)
  const cameras = [
    { x: BX + 22, y: BY + 22, angle: 135, label: "C01" },
    { x: BX + 158, y: BY + 22, angle: 225, label: "C02" },
    { x: BX + 282, y: BY + 22, angle: 225, label: "C03" },
    { x: BX + 400, y: BY + 22, angle: 315, label: "C04" },
    { x: BX + 22, y: BY + 340, angle: 45, label: "C05" },
    { x: BX + 160, y: BY + 182, angle: 315, label: "C06" },
    { x: BX + 400, y: BY + 180, angle: 270, label: "C07" },
  ];

  // Access control readers (small rectangles at door positions)
  const readers = [
    { x: BX + 155, y: BY + 130 },
    { x: BX + 275, y: BY + 80 },
    { x: BX + 275, y: BY + 260 },
    { x: BX + 95, y: BY + 280 },
  ];

  // Zone fills
  const zones = [
    { x: BX + 1, y: BY + 1, w: 158, h: 178, color: B(0.05) },
    { x: BX + 161, y: BY + 1, w: 118, h: 178, color: B(0.04) },
    { x: BX + 281, y: BY + 1, w: 118, h: 338, color: "rgba(251,191,36,0.04)" },
    { x: BX + 1, y: BY + 181, w: 98, h: 158, color: B(0.03) },
    { x: BX + 101, y: BY + 181, w: 178, h: 158, color: B(0.05) },
  ];

  // Zone labels
  const zoneLabels = [
    { x: BX + 80, y: BY + 95, text: "LOBBY" },
    { x: BX + 220, y: BY + 95, text: "OFFICE" },
    { x: BX + 340, y: BY + 95, text: "SERVER\nROOM" },
    { x: BX + 50, y: BY + 268, text: "CORRIDOR" },
    { x: BX + 200, y: BY + 268, text: "CONF ROOM" },
  ];

  function fovCone(cx: number, cy: number, angleDeg: number, len: number = 80, spread: number = 50) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    const spreadR = (spread / 2) * Math.PI / 180;
    const x1 = cx + len * Math.cos(rad - spreadR);
    const y1 = cy + len * Math.sin(rad - spreadR);
    const x2 = cx + len * Math.cos(rad + spreadR);
    const y2 = cy + len * Math.sin(rad + spreadR);
    return `M${cx},${cy} L${x1},${y1} A${len},${len} 0 0,1 ${x2},${y2} Z`;
  }

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: VIZ_BG }}>
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(${B(0.04)} 1px, transparent 1px), linear-gradient(90deg, ${B(0.04)} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      }} />
      <svg viewBox="0 0 420 420" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Zone fills */}
        {zones.map((z, i) => (
          <rect key={i} x={z.x} y={z.y} width={z.w} height={z.h} fill={z.color} />
        ))}

        {/* Building outline */}
        <rect x={BX} y={BY} width={BW} height={BH} fill="none"
          stroke={B(0.45)} strokeWidth={1.2} rx={2} />

        {/* Wall dividers */}
        {walls.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={B(0.35)} strokeWidth={1} />
        ))}

        {/* Zone labels */}
        {zoneLabels.map((l, i) => (
          <text key={i} x={l.x} y={l.y} textAnchor="middle" fontSize={7}
            fill={W(0.20)} fontFamily="monospace" letterSpacing={0.6}>{l.text}</text>
        ))}

        {/* Camera FOV cones */}
        {cameras.map((cam, i) => (
          <motion.path key={`fov-${i}`} d={fovCone(cam.x, cam.y, cam.angle, 75, 52)}
            fill={B(0.09)} stroke={B(0.18)} strokeWidth={0.4}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3.5, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }} />
        ))}

        {/* Camera icons */}
        {cameras.map((cam, i) => (
          <g key={`cam-${i}`}>
            <circle cx={cam.x} cy={cam.y} r={6} fill={B(0.55)} stroke={B(0.75)} strokeWidth={0.8} />
            <motion.circle cx={cam.x} cy={cam.y} r={9} fill="none" stroke={B(0.3)} strokeWidth={0.5}
              animate={{ r: [6, 12], opacity: [0.4, 0] }}
              transition={{ duration: 2.8, delay: i * 0.38, repeat: Infinity, ease: "easeOut" }} />
            <text x={cam.x + 8} y={cam.y - 6} fontSize={5}
              fill={B(0.55)} fontFamily="monospace">{cam.label}</text>
          </g>
        ))}

        {/* Access control readers */}
        {readers.map((r, i) => (
          <g key={`reader-${i}`}>
            <rect x={r.x - 4} y={r.y - 6} width={8} height={12} rx={1.5}
              fill={B(0.3)} stroke={B(0.55)} strokeWidth={0.6} />
            <motion.circle cx={r.x} cy={r.y} r={2} fill={G}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, delay: i * 0.45, repeat: Infinity }} />
          </g>
        ))}

        {/* Legend */}
        <g transform="translate(20, 388)">
          <circle cx={5} cy={4} r={4} fill={B(0.55)} stroke={B(0.75)} strokeWidth={0.6} />
          <text x={14} y={7} fontSize={6} fill={W(0.3)} fontFamily="monospace">CAMERA</text>
          <rect x={80} y={0} width={8} height={8} rx={1.5} fill={B(0.3)} stroke={B(0.55)} strokeWidth={0.5} />
          <text x={93} y={7} fontSize={6} fill={W(0.3)} fontFamily="monospace">ACCESS</text>
          <rect x={160} y={1} width={14} height={6} rx={1} fill={B(0.09)} stroke={B(0.18)} strokeWidth={0.5} />
          <text x={179} y={7} fontSize={6} fill={W(0.3)} fontFamily="monospace">ZONE</text>
          <motion.circle cx={245} cy={4} r={3} fill={G}
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2, repeat: Infinity }} />
          <text x={253} y={7} fontSize={6} fill={W(0.3)} fontFamily="monospace">7 CAMERAS ONLINE</text>
        </g>
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SMART BUILDINGS  ·  cross-section, IoT sensors, BMS backbone, automation
// ─────────────────────────────────────────────────────────────────────────────
function BuildingFull() {
  const floors = [
    { label: "F5", rooms: 4, sensors: [0, 2],    temp: "22°C", occ: "Low",  sys: "HVAC" },
    { label: "F4", rooms: 5, sensors: [0, 1, 3], temp: "23°C", occ: "High", sys: "HVAC+LTG" },
    { label: "F3", rooms: 5, sensors: [2, 4],    temp: "21°C", occ: "Med",  sys: "LTG" },
    { label: "F2", rooms: 5, sensors: [0, 2, 4], temp: "22°C", occ: "High", sys: "HVAC+SEC" },
    { label: "F1", rooms: 6, sensors: [1, 3, 5], temp: "20°C", occ: "High", sys: "ALL" },
  ];

  const BLDG_X = 55;
  const BLDG_Y = 22;
  const BLDG_W = 270;
  const FLOOR_H = 66;
  const BMS_X = BLDG_X + BLDG_W + 18;

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: VIZ_BG }}>
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(${B(0.04)} 1px, transparent 1px), linear-gradient(90deg, ${B(0.04)} 1px, transparent 1px)`,
        backgroundSize: "36px 36px",
      }} />
      <svg viewBox="0 0 420 420" className="w-full h-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Building shell */}
        <rect x={BLDG_X} y={BLDG_Y} width={BLDG_W} height={floors.length * FLOOR_H} rx={3}
          fill="none" stroke={B(0.35)} strokeWidth={1.2} />

        {/* BMS backbone */}
        <line x1={BMS_X} y1={BLDG_Y} x2={BMS_X} y2={BLDG_Y + floors.length * FLOOR_H}
          stroke={B(0.5)} strokeWidth={1.5} />
        <text x={BMS_X + 6} y={BLDG_Y - 4} fontSize={6.5}
          fill={B(0.55)} fontFamily="monospace">BMS</text>

        {floors.map((floor, fi) => {
          const floorY = BLDG_Y + fi * FLOOR_H;
          const COLS = floor.rooms;
          const cellW = BLDG_W / COLS;

          return (
            <g key={floor.label}>
              {fi > 0 && (
                <line x1={BLDG_X} y1={floorY} x2={BLDG_X + BLDG_W} y2={floorY}
                  stroke={B(0.18)} strokeWidth={0.7} />
              )}

              {/* Floor label */}
              <text x={BLDG_X - 10} y={floorY + FLOOR_H / 2 + 3}
                textAnchor="middle" fontSize={7.5}
                fill={B(0.5)} fontFamily="monospace">{floor.label}</text>

              {/* Room cells */}
              {Array.from({ length: COLS }, (_, ci) => {
                const hasSensor = floor.sensors.includes(ci);
                const rx = BLDG_X + ci * cellW;
                const ry = floorY;
                const cx = rx + cellW / 2;
                const cy = ry + FLOOR_H / 2;

                return (
                  <g key={ci}>
                    <rect x={rx + 1} y={ry + 2} width={cellW - 2} height={FLOOR_H - 4} rx={1.5}
                      fill={hasSensor ? B(0.08) : B(0.03)}
                      stroke={B(0.10)} strokeWidth={0.4} />

                    {hasSensor && (
                      <>
                        <line x1={cx} y1={cy} x2={BMS_X} y2={cy}
                          stroke={B(0.14)} strokeWidth={0.5} strokeDasharray="3 2" />
                        <motion.circle cx={cx} cy={cy} r={5}
                          fill={B(0.6)} stroke={B(0.4)} strokeWidth={0.5}
                          animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1, 0.85] }}
                          transition={{ duration: 2.8, delay: (fi * COLS + ci) * 0.09, repeat: Infinity }} />
                        {/* BMS junction */}
                        <motion.circle cx={BMS_X} cy={cy} r={3}
                          fill={B(0.7)}
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2.8, delay: (fi * COLS + ci) * 0.09 + 0.4, repeat: Infinity }} />
                      </>
                    )}
                  </g>
                );
              })}

              {/* Status readout */}
              <text x={BMS_X + 10} y={floorY + FLOOR_H / 2 - 4} fontSize={6.5}
                fill={B(0.45)} fontFamily="monospace">{floor.temp}</text>
              <text x={BMS_X + 10} y={floorY + FLOOR_H / 2 + 7} fontSize={5.5}
                fill={W(0.25)} fontFamily="monospace">{floor.occ}</text>
              <text x={BMS_X + 10} y={floorY + FLOOR_H / 2 + 18} fontSize={4.5}
                fill={B(0.28)} fontFamily="monospace">{floor.sys}</text>
            </g>
          );
        })}

        {/* Automation flow pulses on BMS */}
        {[0, 1, 2].map(i => (
          <motion.circle key={`bms-${i}`} cx={BMS_X} r={3.5}
            fill={B(0.75)}
            animate={{ cy: [BLDG_Y, BLDG_Y + floors.length * FLOOR_H, BLDG_Y] }}
            transition={{ duration: 4, delay: i * 1.3, repeat: Infinity, ease: "easeInOut" }} />
        ))}

        <motion.circle cx={20} cy={410} r={3.2} fill={G}
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 2, repeat: Infinity }} />
        <text x={30} y={413.5} fontSize={6} fill={W(0.30)} fontFamily="monospace" letterSpacing={0.4}>
          BMS ACTIVE · 5 FLOORS · 14 SENSORS ONLINE
        </text>
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MICRO VISUALIZATIONS  (for domain selector)
// ─────────────────────────────────────────────────────────────────────────────
function DataCenterMicro() {
  return (
    <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
      {[0, 1].map(ri => (
        <g key={ri} transform={`translate(${2 + ri * 33}, 2)`}>
          <rect x={0} y={0} width={28} height={36} rx={2} fill={B(0.06)} stroke={B(0.3)} strokeWidth={0.6} />
          <rect x={0} y={0} width={28} height={6} rx={2} fill={B(0.18)} />
          {[0, 1, 2, 3].map(ui => (
            <g key={ui}>
              <rect x={2} y={8 + ui * 7} width={24} height={5.5} rx={1} fill={B(0.10)} />
              <motion.circle cx={23} cy={10.75 + ui * 7} r={1.6} fill={G}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.4, delay: ui * 0.1 + ri * 0.25, repeat: Infinity }} />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

function NetworkMicro() {
  const mn = [{ x: 32, y: 6 }, { x: 12, y: 20 }, { x: 52, y: 20 }, { x: 8, y: 34 }, { x: 32, y: 34 }, { x: 56, y: 34 }];
  return (
    <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
      {[[0,1],[0,2],[1,3],[1,4],[2,4],[2,5]].map(([a,b],i) => (
        <line key={i} x1={mn[a].x} y1={mn[a].y} x2={mn[b].x} y2={mn[b].y} stroke={B(0.25)} strokeWidth={0.7} />
      ))}
      {mn.map((n,i) => (
        <circle key={i} cx={n.x} cy={n.y} r={i === 0 ? 4.5 : 3} fill={B(i === 0 ? 0.65 : 0.3)} stroke={B(0.5)} strokeWidth={0.4} />
      ))}
    </svg>
  );
}

function SecurityMicro() {
  return (
    <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
      <rect x={2} y={2} width={60} height={36} rx={2} fill={B(0.06)} stroke={B(0.25)} strokeWidth={0.6} />
      {/* camera icon */}
      <circle cx={20} cy={10} r={5} fill={B(0.5)} stroke={B(0.7)} strokeWidth={0.6} />
      <path d={`M20,10 L32,16 L32,4 Z`} fill={B(0.12)} stroke={B(0.25)} strokeWidth={0.4} />
      <circle cx={44} cy={10} r={5} fill={B(0.5)} stroke={B(0.7)} strokeWidth={0.6} />
      {/* zone bars */}
      <rect x={5} y={22} width={54} height={5} rx={1} fill={B(0.08)} />
      <rect x={5} y={29} width={38} height={5} rx={1} fill={B(0.05)} />
      <motion.circle cx={58} cy={8} r={2.5} fill={G}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity }} />
    </svg>
  );
}

function BuildingMicro() {
  return (
    <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
      <rect x={6} y={2} width={46} height={36} rx={2} fill="none" stroke={B(0.30)} strokeWidth={0.7} />
      {[0, 1, 2].map(fi => (
        <g key={fi}>
          {fi > 0 && <line x1={6} y1={2 + fi * 12} x2={52} y2={2 + fi * 12} stroke={B(0.18)} strokeWidth={0.4} />}
          {[0, 1, 2, 3].map(ci => {
            const has = (fi + ci) % 3 === 0;
            return (
              <g key={ci}>
                <rect x={7 + ci * 11} y={3 + fi * 12} width={10} height={10} rx={1}
                  fill={has ? B(0.10) : B(0.04)} stroke={B(0.10)} strokeWidth={0.3} />
                {has && <motion.circle cx={12 + ci * 11} cy={8 + fi * 12} r={2.5} fill={B(0.65)}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2.4, delay: (fi * 4 + ci) * 0.1, repeat: Infinity }} />}
              </g>
            );
          })}
        </g>
      ))}
      <line x1={54} y1={2} x2={54} y2={38} stroke={B(0.45)} strokeWidth={1} />
    </svg>
  );
}

const FULL_VIZ: Record<string, React.ComponentType> = {
  "data-centers":        DataCenterFull,
  "enterprise-networks": NetworkFull,
  "security-systems":    SecurityFull,
  "smart-buildings":     BuildingFull,
};

const MICRO_VIZ: Record<string, React.ComponentType> = {
  "data-centers":        DataCenterMicro,
  "enterprise-networks": NetworkMicro,
  "security-systems":    SecurityMicro,
  "smart-buildings":     BuildingMicro,
};

// ─────────────────────────────────────────────────────────────────────────────
// FEATURED CONTENT  (right panel, top zone)
// ─────────────────────────────────────────────────────────────────────────────
function FeaturedContent({ domain, index }: { domain: SolutionDomain; index: number }) {
  return (
    <>
      <div className="flex items-center gap-2.5">
        <span className="font-mono text-[11px] tracking-[0.08em]" style={{ color: B(0.55) }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="section-label">{domain.tagline}</span>
      </div>
      <h3
        className="mt-3 font-heading font-semibold text-gf-text-primary"
        style={{ fontSize: "clamp(1.65rem, 2vw + 0.4rem, 2.4rem)", lineHeight: 1.1, letterSpacing: "-0.022em" }}
      >
        {domain.label}
      </h3>
      <p className="body-lg mt-4 max-w-[440px]">{domain.statement}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-2.5">
        {domain.capabilities.map(cap => (
          <li key={cap} className="flex items-center gap-2.5 text-[13px] font-medium text-gf-text-secondary">
            <div className="w-1.5 h-1.5 rounded-full bg-gf-primary flex-shrink-0" aria-hidden />
            {cap}
          </li>
        ))}
      </ul>
      <div className="mt-7">
        <Link href={domain.href}
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-gf-primary hover:underline hover:underline-offset-4 transition-all duration-150 focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4">
          Explore {domain.label}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="translate-y-[0.5px]">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DOMAIN SELECTOR  (right panel, bottom strip)
// ─────────────────────────────────────────────────────────────────────────────
function DomainSelector({ featuredId, onSelect }: {
  featuredId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Infrastructure domains"
      className="flex border-t"
      style={{ borderColor: B(0.09) }}
    >
      {SOLUTION_DOMAINS.map((domain, i) => {
        const isActive = domain.id === featuredId;
        const MicroViz = MICRO_VIZ[domain.id];
        return (
          <button
            key={domain.id}
            role="tab"
            aria-selected={isActive}
            id={`tab-${domain.id}`}
            onClick={() => onSelect(domain.id)}
            onMouseEnter={() => onSelect(domain.id)}
            className={cn(
              "relative flex-1 flex flex-col items-center gap-1.5 py-4 px-2 transition-colors duration-200",
              "focus-visible:outline-none focus-visible:bg-gf-bg-soft/60",
              i < SOLUTION_DOMAINS.length - 1 && "border-r",
              isActive ? "bg-gf-bg-soft/70" : "bg-white hover:bg-gf-bg-soft/40"
            )}
            style={{ borderColor: B(0.09) }}
          >
            {isActive && (
              <motion.div
                layoutId="sel-top-bar"
                className="absolute inset-x-0 top-0 h-[2px] bg-gf-primary"
                transition={{ type: "spring", stiffness: 500, damping: 42 }}
              />
            )}
            <div className="w-12 h-8 overflow-hidden">
              {MicroViz && <MicroViz />}
            </div>
            <span className={cn(
              "text-[11px] font-semibold text-center leading-tight transition-colors duration-200",
              isActive ? "text-gf-text-primary" : "text-gf-text-secondary"
            )}>
              {domain.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT
// ─────────────────────────────────────────────────────────────────────────────
const vizVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.40, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, transition: { duration: 0.20, ease: [0.4, 0, 1, 1] as const } },
};

const contentVariants = {
  enter: { opacity: 0, y: 12 },
  center: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18, ease: [0.4, 0, 1, 1] as const } },
};

export function IntegrationStack() {
  const [featuredId, setFeaturedId] = useState(DEFAULT_ACTIVE_DOMAIN);

  const featuredIndex = SOLUTION_DOMAINS.findIndex(d => d.id === featuredId);
  const featuredDomain = SOLUTION_DOMAINS[featuredIndex];
  const FeaturedViz = FULL_VIZ[featuredId];

  return (
    <div
      className="rounded-2xl overflow-hidden border"
      style={{ borderColor: B(0.10) }}
    >
      {/* ── DESKTOP ── */}
      <div className="hidden lg:grid grid-cols-2 items-stretch" style={{ minHeight: 560 }}>

        {/* Left: full-height visualization */}
        <div className="relative" style={{ borderRight: `1px solid ${B(0.10)}` }}>
          <AnimatePresence mode="wait">
            <motion.div key={`viz-${featuredId}`}
              variants={vizVariants} initial="enter" animate="center" exit="exit"
              className="absolute inset-0">
              {FeaturedViz && <FeaturedViz />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: featured content + domain selector */}
        <div className="flex flex-col bg-white">
          <div className="flex-1 p-9 xl:p-11">
            <AnimatePresence mode="wait">
              <motion.div key={`content-${featuredId}`}
                variants={contentVariants} initial="enter" animate="center" exit="exit">
                <FeaturedContent domain={featuredDomain} index={featuredIndex} />
              </motion.div>
            </AnimatePresence>
          </div>
          <DomainSelector featuredId={featuredId} onSelect={setFeaturedId} />
        </div>
      </div>

      {/* ── MOBILE ── */}
      <div className="lg:hidden flex flex-col bg-white">
        {/* Viz zone */}
        <div className="relative overflow-hidden" style={{ height: 260, borderBottom: `1px solid ${B(0.10)}` }}>
          <AnimatePresence mode="wait">
            <motion.div key={`m-viz-${featuredId}`}
              variants={vizVariants} initial="enter" animate="center" exit="exit"
              className="absolute inset-0">
              {FeaturedViz && <FeaturedViz />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div key={`m-content-${featuredId}`}
              variants={contentVariants} initial="enter" animate="center" exit="exit">
              <FeaturedContent domain={featuredDomain} index={featuredIndex} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Selector */}
        <DomainSelector featuredId={featuredId} onSelect={setFeaturedId} />
      </div>
    </div>
  );
}

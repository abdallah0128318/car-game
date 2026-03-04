// // import { useState, useEffect, useRef, useCallback } from "react";

// // // ─── Game Constants ────────────────────────────────────────────────────────────
// // const GAME_W = 800;          // Wide road for desktop
// // const GAME_H = 720;          // Tall for immersion
// // const PLAYER_W = 56;
// // const PLAYER_H = 96;
// // const ENEMY_W = 56;
// // const ENEMY_H = 96;
// // const LANE_COUNT = 6;
// // const LANE_W = GAME_W / LANE_COUNT;  // ~133px per lane
// // const ROAD_STRIPE_H = 80;
// // const ROAD_STRIPE_GAP = 50;
// // const SHOULDER_W = 30;       // Road shoulder width on each side

// // // Road stripe initial positions
// // const INITIAL_STRIPES = Array.from({ length: 10 }, (_, i) => ({
// //   id: i,
// //   y: i * (ROAD_STRIPE_H + ROAD_STRIPE_GAP),
// // }));

// // // ─── Player Car SVG ────────────────────────────────────────────────────────────
// // function PlayerCarSVG() {
// //   return (
// //     <svg width={PLAYER_W} height={PLAYER_H} viewBox="0 0 56 96">
// //       {/* Body shadow */}
// //       <rect x="6" y="14" width="44" height="68" rx="8" fill="#004d60" />
// //       {/* Main body */}
// //       <rect x="5" y="12" width="46" height="68" rx="8" fill="#00e5ff" />
// //       {/* Roof */}
// //       <rect x="11" y="5" width="34" height="34" rx="7" fill="#00b8d4" />
// //       {/* Windshield */}
// //       <rect x="14" y="7" width="28" height="20" rx="4" fill="#e0f7fa" opacity="0.9" />
// //       {/* Rear window */}
// //       <rect x="14" y="44" width="28" height="14" rx="3" fill="#e0f7fa" opacity="0.55" />
// //       {/* Hood detail */}
// //       <rect x="20" y="30" width="16" height="6" rx="2" fill="#00acc1" opacity="0.6" />
// //       {/* Left wheels */}
// //       <rect x="-1" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       <rect x="-1" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       {/* Wheel shine */}
// //       <rect x="1" y="20" width="4" height="4" rx="2" fill="#455a64" />
// //       <rect x="1" y="60" width="4" height="4" rx="2" fill="#455a64" />
// //       {/* Right wheels */}
// //       <rect x="46" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       <rect x="46" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       <rect x="51" y="20" width="4" height="4" rx="2" fill="#455a64" />
// //       <rect x="51" y="60" width="4" height="4" rx="2" fill="#455a64" />
// //       {/* Headlights (bottom = front) */}
// //       <rect x="9" y="78" width="14" height="9" rx="3" fill="#fffde7" />
// //       <rect x="33" y="78" width="14" height="9" rx="3" fill="#fffde7" />
// //       {/* Headlight glow */}
// //       <rect x="9" y="85" width="14" height="4" rx="2" fill="#fff9c4" opacity="0.7" />
// //       <rect x="33" y="85" width="14" height="4" rx="2" fill="#fff9c4" opacity="0.7" />
// //       {/* Taillights (top = back) */}
// //       <rect x="9" y="4" width="12" height="7" rx="2" fill="#ff1744" />
// //       <rect x="35" y="4" width="12" height="7" rx="2" fill="#ff1744" />
// //       {/* Center racing stripe */}
// //       <rect x="25" y="14" width="6" height="62" rx="3" fill="#00acc1" opacity="0.35" />
// //     </svg>
// //   );
// // }

// // // ─── Enemy Car Colors ──────────────────────────────────────────────────────────
// // const ENEMY_PALETTES = [
// //   { body: "#ff5252", roof: "#b71c1c", glass: "#ffcdd2", tail: "#ff8a80" },
// //   { body: "#ffab40", roof: "#e65100", glass: "#fff3e0", tail: "#ffd180" },
// //   { body: "#69f0ae", roof: "#2e7d32", glass: "#e8f5e9", tail: "#b9f6ca" },
// //   { body: "#ea80fc", roof: "#6a1b9a", glass: "#f3e5f5", tail: "#ce93d8" },
// //   { body: "#ff6d00", roof: "#bf360c", glass: "#fbe9e7", tail: "#ffccbc" },
// //   { body: "#40c4ff", roof: "#01579b", glass: "#e1f5fe", tail: "#b3e5fc" },
// //   { body: "#f9a825", roof: "#f57f17", glass: "#fffde7", tail: "#fff176" },
// //   { body: "#ec407a", roof: "#880e4f", glass: "#fce4ec", tail: "#f48fb1" },
// // ];

// // function EnemyCarSVG({ colorIdx = 0 }) {
// //   const p = ENEMY_PALETTES[colorIdx % ENEMY_PALETTES.length];
// //   return (
// //     <svg width={ENEMY_W} height={ENEMY_H} viewBox="0 0 56 96">
// //       <rect x="6" y="14" width="44" height="68" rx="8" fill={p.roof} opacity="0.5" />
// //       <rect x="5" y="12" width="46" height="68" rx="8" fill={p.body} />
// //       <rect x="11" y="5" width="34" height="34" rx="7" fill={p.roof} />
// //       <rect x="14" y="7" width="28" height="20" rx="4" fill={p.glass} opacity="0.75" />
// //       <rect x="14" y="44" width="28" height="14" rx="3" fill={p.glass} opacity="0.45" />
// //       <rect x="20" y="30" width="16" height="6" rx="2" fill={p.roof} opacity="0.5" />
// //       <rect x="-1" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       <rect x="-1" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       <rect x="1" y="20" width="4" height="4" rx="2" fill="#37474f" />
// //       <rect x="1" y="60" width="4" height="4" rx="2" fill="#37474f" />
// //       <rect x="46" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       <rect x="46" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
// //       <rect x="51" y="20" width="4" height="4" rx="2" fill="#37474f" />
// //       <rect x="51" y="60" width="4" height="4" rx="2" fill="#37474f" />
// //       {/* Headlights face downward (toward player) */}
// //       <rect x="9" y="4" width="14" height="9" rx="3" fill="#fffde7" />
// //       <rect x="33" y="4" width="14" height="9" rx="3" fill="#fffde7" />
// //       {/* Taillights face up */}
// //       <rect x="9" y="79" width="12" height="7" rx="2" fill="#ff1744" />
// //       <rect x="35" y="79" width="12" height="7" rx="2" fill="#ff1744" />
// //       <rect x="25" y="14" width="6" height="62" rx="3" fill={p.roof} opacity="0.25" />
// //     </svg>
// //   );
// // }

// // // ─── Speedometer ──────────────────────────────────────────────────────────────
// // function Speedometer({ speed, maxSpeed }) {
// //   const pct = Math.min(speed / maxSpeed, 1);
// //   const angle = -135 + pct * 270;
// //   const cx = 70, cy = 70, r = 54;
// //   const rad = (angle * Math.PI) / 180;
// //   const nx = cx + r * 0.72 * Math.cos(rad);
// //   const ny = cy + r * 0.72 * Math.sin(rad);

// //   const ticks = Array.from({ length: 13 }, (_, i) => {
// //     const a = ((-135 + i * (270 / 12)) * Math.PI) / 180;
// //     const inner = i % 3 === 0 ? 42 : 47;
// //     return {
// //       x1: cx + inner * Math.cos(a), y1: cy + inner * Math.sin(a),
// //       x2: cx + 54 * Math.cos(a),   y2: cy + 54 * Math.sin(a),
// //       major: i % 3 === 0,
// //     };
// //   });

// //   const arcColor = pct > 0.8 ? "#ff1744" : pct > 0.5 ? "#ffab40" : "#00e5ff";
// //   const circumference = 2 * Math.PI * r;
// //   const arcLen = pct * (270 / 360) * circumference;

// //   return (
// //     <svg width={140} height={140} viewBox="0 0 140 140">
// //       <circle cx={cx} cy={cy} r={64} fill="#0a0a18" stroke="#00e5ff22" strokeWidth="2" />
// //       <circle cx={cx} cy={cy} r={58} fill="none" stroke="#ffffff08" strokeWidth="1" />
// //       <circle cx={cx} cy={cy} r={r} fill="none"
// //         stroke={arcColor} strokeWidth="4"
// //         strokeDasharray={`${arcLen} ${circumference}`}
// //         style={{ transform: "rotate(-135deg)", transformOrigin: `${cx}px ${cy}px` }}
// //         opacity="0.85"
// //       />
// //       {ticks.map((t, i) => (
// //         <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
// //           stroke={t.major ? "#ffffff55" : "#ffffff1a"}
// //           strokeWidth={t.major ? 2 : 1}
// //         />
// //       ))}
// //       <line x1={cx} y1={cy} x2={nx} y2={ny}
// //         stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
// //       <circle cx={cx} cy={cy} r={6} fill="#00e5ff" />
// //       <circle cx={cx} cy={cy} r={3} fill="#fff" />
// //       <text x={cx} y={cy + 22} textAnchor="middle" fill="#ffffff88"
// //         fontSize="10" fontFamily="'Courier New', monospace">
// //         {Math.round(speed)} km/h
// //       </text>
// //       <text x={cx} y={cy - 20} textAnchor="middle" fill="#ffffff33"
// //         fontSize="8" fontFamily="'Courier New', monospace" letterSpacing="2">
// //         SPEED
// //       </text>
// //     </svg>
// //   );
// // }

// // // ─── Spawn enemy ───────────────────────────────────────────────────────────────
// // let _eid = 0;
// // function spawnEnemy(score) {
// //   const lane  = Math.floor(Math.random() * LANE_COUNT);
// //   const x     = SHOULDER_W + lane * LANE_W + (LANE_W - ENEMY_W) / 2;
// //   const base  = 200 + score * 0.35;
// //   const speed = base + Math.random() * 80;
// //   return {
// //     id: ++_eid, x, y: -ENEMY_H - Math.random() * 60,
// //     speed, colorIdx: Math.floor(Math.random() * ENEMY_PALETTES.length),
// //   };
// // }

// // // ─── AABB Collision ────────────────────────────────────────────────────────────
// // function collides(ax, ay, aw, ah, bx, by, bw, bh, m = 8) {
// //   return ax + m < bx + bw - m && ax + aw - m > bx + m &&
// //          ay + m < by + bh - m && ay + ah - m > by + m;
// // }

// // // ─── Crash particles ───────────────────────────────────────────────────────────
// // function spawnParticles(x, y) {
// //   return Array.from({ length: 22 }, (_, i) => ({
// //     id: i,
// //     x: x + Math.random() * PLAYER_W,
// //     y: y + Math.random() * PLAYER_H,
// //     vx: (Math.random() - 0.5) * 500,
// //     vy: (Math.random() - 0.5) * 500,
// //     life: 1,
// //     size: 4 + Math.random() * 10,
// //     color: ["#ff1744","#ffab40","#00e5ff","#ffffff","#ff6d00"][Math.floor(Math.random() * 5)],
// //   }));
// // }

// // // ─── Main App ──────────────────────────────────────────────────────────────────
// // export default function App() {
// //   const [gameState, setGameState]   = useState("idle");
// //   const [renderTick, setRenderTick] = useState(0);

// //   const rafRef          = useRef(null);
// //   const lastTimeRef     = useRef(null);
// //   const playerXRef      = useRef(GAME_W / 2 - PLAYER_W / 2);
// //   const enemiesRef      = useRef([]);
// //   const scoreRef        = useRef(0);
// //   const keysRef         = useRef({});
// //   const stripesRef      = useRef(INITIAL_STRIPES.map(s => ({ ...s })));
// //   const nextSpawnRef    = useRef(1.0);
// //   const particlesRef    = useRef([]);
// //   const speedRef        = useRef(80);
// //   const highScoreRef    = useRef(0);
// //   const dodgedRef       = useRef(0);

// //   // Key tracking
// //   useEffect(() => {
// //     const dn = (e) => { keysRef.current[e.key] = true; };
// //     const up = (e) => { keysRef.current[e.key] = false; };
// //     window.addEventListener("keydown", dn);
// //     window.addEventListener("keyup", up);
// //     return () => { window.removeEventListener("keydown", dn); window.removeEventListener("keyup", up); };
// //   }, []);

// //   // ── Game Loop ──────────────────────────────────────────────────────────────
// //   const gameLoop = useCallback((ts) => {
// //     if (lastTimeRef.current === null) lastTimeRef.current = ts;
// //     // Delta time: seconds since last frame, capped at 100ms to avoid jumps
// //     const dt = Math.min((ts - lastTimeRef.current) / 1000, 0.1);
// //     lastTimeRef.current = ts;

// //     const score = scoreRef.current;

// //     // Smooth continuous player movement via key-state tracking
// //     const PSPEED = 400;
// //     if (keysRef.current["ArrowLeft"])
// //       playerXRef.current = Math.max(SHOULDER_W, playerXRef.current - PSPEED * dt);
// //     if (keysRef.current["ArrowRight"])
// //       playerXRef.current = Math.min(GAME_W - SHOULDER_W - PLAYER_W, playerXRef.current + PSPEED * dt);

// //     // Speedometer value interpolates toward target speed
// //     const targetSpeed = 80 + score * 0.15 +
// //       ((keysRef.current["ArrowLeft"] || keysRef.current["ArrowRight"]) ? 40 : 0);
// //     speedRef.current += (targetSpeed - speedRef.current) * dt * 3;

// //     // Road stripe scroll speed increases with score
// //     const scrollSpeed = 420 + score * 0.4;
// //     stripesRef.current = stripesRef.current.map(s => {
// //       let y = s.y + scrollSpeed * dt;
// //       if (y > GAME_H) y -= (ROAD_STRIPE_H + ROAD_STRIPE_GAP) * stripesRef.current.length;
// //       return { ...s, y };
// //     });

// //     // Time-based enemy spawn — interval shrinks with score (harder over time)
// //     const spawnInterval = Math.max(0.35, 2.0 - score * 0.0025);
// //     nextSpawnRef.current -= dt;
// //     if (nextSpawnRef.current <= 0) {
// //       enemiesRef.current.push(spawnEnemy(score));
// //       nextSpawnRef.current = spawnInterval + Math.random() * 0.3;
// //     }

// //     // Move enemies downward; count + remove off-screen ones
// //     enemiesRef.current = enemiesRef.current
// //       .map(e => ({ ...e, y: e.y + e.speed * dt }))
// //       .filter(e => {
// //         if (e.y > GAME_H + ENEMY_H) { dodgedRef.current++; return false; }
// //         return true;
// //       });

// //     // Score grows over time, scaling with difficulty
// //     scoreRef.current += dt * (40 + score * 0.06);

// //     // AABB collision detection between player and each enemy
// //     const px = playerXRef.current;
// //     const py = GAME_H - PLAYER_H - 14;
// //     const hit = enemiesRef.current.find(e =>
// //       collides(px, py, PLAYER_W, PLAYER_H, e.x, e.y, ENEMY_W, ENEMY_H)
// //     );

// //     if (hit) {
// //       // Spawn crash particles, stop loop, show game over
// //       particlesRef.current = spawnParticles(px, py);
// //       cancelAnimationFrame(rafRef.current);
// //       rafRef.current = null;
// //       if (Math.floor(score) > highScoreRef.current) highScoreRef.current = Math.floor(score);
// //       setGameState("over");
// //       setRenderTick(t => t + 1);
// //       return;
// //     }

// //     // Age out crash particles by lifetime
// //     particlesRef.current = particlesRef.current
// //       .map(p => ({ ...p, x: p.x + p.vx * dt, y: p.y + p.vy * dt, life: p.life - dt * 2 }))
// //       .filter(p => p.life > 0);

// //     // Trigger React re-render for this frame
// //     setRenderTick(t => t + 1);
// //     rafRef.current = requestAnimationFrame(gameLoop);
// //   }, []);

// //   // ── Start / Restart ────────────────────────────────────────────────────────
// //   // Resets all game refs to initial state and kicks off a fresh RAF loop
// //   const startGame = useCallback(() => {
// //     playerXRef.current   = GAME_W / 2 - PLAYER_W / 2;
// //     enemiesRef.current   = [];
// //     scoreRef.current     = 0;
// //     lastTimeRef.current  = null;
// //     keysRef.current      = {};
// //     nextSpawnRef.current = 1.0;
// //     stripesRef.current   = INITIAL_STRIPES.map(s => ({ ...s }));
// //     particlesRef.current = [];
// //     speedRef.current     = 80;
// //     dodgedRef.current    = 0;

// //     if (rafRef.current) cancelAnimationFrame(rafRef.current);
// //     setGameState("playing");
// //     setTimeout(() => { rafRef.current = requestAnimationFrame(gameLoop); }, 0);
// //   }, [gameLoop]);

// //   useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

// //   // ── Render values (read from refs each frame) ──────────────────────────────
// //   const score     = Math.floor(scoreRef.current);
// //   const enemies   = enemiesRef.current;
// //   const stripes   = stripesRef.current;
// //   const playerX   = playerXRef.current;
// //   const playerY   = GAME_H - PLAYER_H - 14;
// //   const particles = particlesRef.current;
// //   const speed     = speedRef.current;
// //   const dodged    = dodgedRef.current;
// //   const highScore = highScoreRef.current;

// //   const level      = score < 500 ? "ROOKIE" : score < 1500 ? "RACER" : score < 3000 ? "PRO" : "LEGEND";
// //   const levelColor = score < 500 ? "#69f0ae" : score < 1500 ? "#ffab40" : score < 3000 ? "#ff7043" : "#ff1744";

// //   const CYAN = "#00e5ff";

// //   return (
// //     <div style={{
// //       width: "100vw", minHeight: "100vh",
// //       background: "#07070f",
// //       display: "flex", alignItems: "center", justifyContent: "center",
// //       fontFamily: "'Courier New', Courier, monospace",
// //       overflow: "hidden",
// //     }}>
// //       {/* Ambient background radial glow */}
// //       <div style={{
// //         position: "fixed", inset: 0, pointerEvents: "none",
// //         background: "radial-gradient(ellipse 70% 60% at 50% 50%, #00e5ff07 0%, transparent 70%)",
// //       }} />

// //       {/* ── Three-column layout: Dashboard | Road | Dashboard ── */}
// //       <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>

// //         {/* ─ LEFT PANEL ─ */}
// //         <div style={{ width: 220, display: "flex", flexDirection: "column", gap: 16, paddingTop: 4 }}>
// //           <div style={{
// //             color: CYAN, fontSize: 28, fontWeight: 900, letterSpacing: 7,
// //             textTransform: "uppercase", textShadow: `0 0 28px ${CYAN}88`,
// //             lineHeight: 1.1, marginBottom: 4,
// //           }}>
// //             TURBO<br />
// //             <span style={{ color: "#ffffff33", fontSize: 11, letterSpacing: 8, fontWeight: 400 }}>DASH v2</span>
// //           </div>

// //           <DashCard label="SCORE"   value={score.toLocaleString()} color={CYAN}      large />
// //           <DashCard label="BEST"    value={highScore.toLocaleString()} color="#ffab40" />
// //           <DashCard label="DODGED"  value={dodged} color="#69f0ae" />

// //           {/* Level badge */}
// //           <div style={{
// //             padding: "10px 14px", background: "#ffffff05",
// //             border: `1px solid ${levelColor}33`, borderRadius: 6,
// //           }}>
// //             <div style={{ color: "#ffffff33", fontSize: 9, letterSpacing: 3, marginBottom: 4 }}>RANK</div>
// //             <div style={{
// //               color: levelColor, fontSize: 20, fontWeight: 900, letterSpacing: 5,
// //               textShadow: `0 0 14px ${levelColor}88`,
// //             }}>{level}</div>
// //           </div>

// //           {/* Controls */}
// //           <div style={{
// //             padding: "12px 14px", background: "#ffffff04",
// //             border: "1px solid #ffffff0d", borderRadius: 6,
// //             color: "#ffffff33", fontSize: 11, lineHeight: 2, letterSpacing: 1,
// //           }}>
// //             <div style={{ color: "#ffffff44", marginBottom: 4, letterSpacing: 3, fontSize: 9 }}>CONTROLS</div>
// //             <div>← STEER LEFT</div>
// //             <div>→ STEER RIGHT</div>
// //             <div style={{ marginTop: 6, color: "#ffffff1a", fontSize: 10 }}>Avoid all enemy cars</div>
// //           </div>
// //         </div>

// //         {/* ─ GAME ROAD ─ */}
// //         <div style={{
// //           position: "relative",
// //           width: GAME_W + SHOULDER_W * 2,
// //           height: GAME_H,
// //           overflow: "hidden",
// //           borderRadius: 10,
// //           border: `1.5px solid ${CYAN}2a`,
// //           boxShadow: `0 0 70px ${CYAN}14, 0 0 140px #00000090, inset 0 0 80px #00000055`,
// //           flexShrink: 0,
// //         }}>
// //           {/* Asphalt texture */}
// //           <div style={{
// //             position: "absolute", inset: 0,
// //             background: "repeating-linear-gradient(180deg, #0f0f1e 0px, #121228 3px, #0f0f1e 6px)",
// //           }} />

// //           {/* Grass verges */}
// //           <div style={{
// //             position: "absolute", left: 0, top: 0, width: SHOULDER_W, height: "100%",
// //             background: "linear-gradient(90deg, #081208, #0c1c0c)",
// //             borderRight: "2px solid #ffffff14",
// //           }} />
// //           <div style={{
// //             position: "absolute", right: 0, top: 0, width: SHOULDER_W, height: "100%",
// //             background: "linear-gradient(270deg, #081208, #0c1c0c)",
// //             borderLeft: "2px solid #ffffff14",
// //           }} />

// //           {/* Curb left */}
// //           <div style={{
// //             position: "absolute", left: SHOULDER_W - 9, top: 0, width: 9, height: "100%",
// //             background: "repeating-linear-gradient(180deg,#c62828 0,#c62828 26px,#f5f5f5 26px,#f5f5f5 52px)",
// //             opacity: 0.85,
// //           }} />
// //           {/* Curb right */}
// //           <div style={{
// //             position: "absolute", right: SHOULDER_W - 9, top: 0, width: 9, height: "100%",
// //             background: "repeating-linear-gradient(180deg,#c62828 0,#c62828 26px,#f5f5f5 26px,#f5f5f5 52px)",
// //             opacity: 0.85,
// //           }} />

// //           {/* Lane dividers (animated dashes) */}
// //           {Array.from({ length: LANE_COUNT - 1 }, (_, lane) =>
// //             stripes.map(s => (
// //               <div key={`${lane}-${s.id}`} style={{
// //                 position: "absolute",
// //                 left: SHOULDER_W + (lane + 1) * LANE_W - 2,
// //                 top: s.y,
// //                 width: 3, height: ROAD_STRIPE_H,
// //                 background: "#ffffff12",
// //                 borderRadius: 2,
// //               }} />
// //             ))
// //           )}

// //           {/* Shoulder speed lines */}
// //           {stripes.map(s => (
// //             <div key={`shl-${s.id}`} style={{
// //               position: "absolute", left: SHOULDER_W / 2 - 1, top: s.y,
// //               width: 2, height: ROAD_STRIPE_H * 0.5,
// //               background: "#00ff001a", borderRadius: 1,
// //             }} />
// //           ))}
// //           {stripes.map(s => (
// //             <div key={`shr-${s.id}`} style={{
// //               position: "absolute", right: SHOULDER_W / 2 - 1, top: s.y,
// //               width: 2, height: ROAD_STRIPE_H * 0.5,
// //               background: "#00ff001a", borderRadius: 1,
// //             }} />
// //           ))}

// //           {/* Enemy cars */}
// //           {enemies.map(e => (
// //             <div key={e.id} style={{
// //               position: "absolute", left: e.x, top: e.y,
// //               width: ENEMY_W, height: ENEMY_H,
// //               filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.7))",
// //             }}>
// //               <EnemyCarSVG colorIdx={e.colorIdx} />
// //             </div>
// //           ))}

// //           {/* Player car */}
// //           {(gameState === "playing" || gameState === "over") && (
// //             <div style={{
// //               position: "absolute", left: playerX, top: playerY,
// //               width: PLAYER_W, height: PLAYER_H,
// //               filter: `drop-shadow(0 0 16px ${CYAN}cc) drop-shadow(0 8px 20px rgba(0,0,0,0.8))`,
// //             }}>
// //               <PlayerCarSVG />
// //               {/* Exhaust glow below car */}
// //               <div style={{
// //                 position: "absolute", left: PLAYER_W / 2 - 14, top: -10,
// //                 width: 28, height: 24,
// //                 background: `radial-gradient(circle, ${CYAN}50 0%, transparent 70%)`,
// //                 pointerEvents: "none",
// //               }} />
// //             </div>
// //           )}

// //           {/* Crash particles */}
// //           {particles.map(p => (
// //             <div key={p.id} style={{
// //               position: "absolute", left: p.x, top: p.y,
// //               width: p.size, height: p.size, borderRadius: "50%",
// //               background: p.color, opacity: p.life,
// //               boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
// //               pointerEvents: "none",
// //             }} />
// //           ))}

// //           {/* In-game score HUD */}
// //           {gameState === "playing" && (
// //             <div style={{
// //               position: "absolute", top: 16, left: "50%",
// //               transform: "translateX(-50%)",
// //               color: "#fff", fontSize: 24, fontWeight: 700,
// //               letterSpacing: 5, textShadow: `0 0 16px ${CYAN}`,
// //               background: "#00000075", padding: "6px 24px",
// //               borderRadius: 28, border: `1px solid ${CYAN}30`,
// //               whiteSpace: "nowrap", zIndex: 10,
// //             }}>
// //               {score.toLocaleString()}
// //             </div>
// //           )}

// //           {/* ─ IDLE OVERLAY ─ */}
// //           {gameState === "idle" && (
// //             <Overlay>
// //               <div style={{
// //                 fontSize: 72, fontWeight: 900, letterSpacing: 12,
// //                 color: CYAN, textShadow: `0 0 50px ${CYAN}, 0 0 100px ${CYAN}44`,
// //                 marginBottom: 6,
// //               }}>TURBO</div>
// //               <div style={{
// //                 fontSize: 18, letterSpacing: 18, color: "#ffffff44",
// //                 marginBottom: 52,
// //               }}>DASH</div>
// //               <BigButton onClick={startGame}>START ENGINE</BigButton>
// //               <div style={{ marginTop: 22, color: "#ffffff2a", fontSize: 12, letterSpacing: 4 }}>
// //                 ← → ARROW KEYS TO STEER
// //               </div>
// //             </Overlay>
// //           )}

// //           {/* ─ GAME OVER OVERLAY ─ */}
// //           {gameState === "over" && (
// //             <Overlay>
// //               <div style={{
// //                 fontSize: 58, fontWeight: 900, letterSpacing: 10,
// //                 color: "#ff1744", textShadow: "0 0 50px #ff174488, 0 0 100px #ff174422",
// //                 marginBottom: 8,
// //               }}>GAME OVER</div>
// //               <div style={{ color: "#ffffff44", fontSize: 12, letterSpacing: 5, marginBottom: 40 }}>
// //                 YOUR RACE HAS ENDED
// //               </div>
// //               <div style={{ display: "flex", gap: 52, marginBottom: 44 }}>
// //                 <StatBlock label="SCORE"  value={score.toLocaleString()} color={CYAN} />
// //                 <StatBlock label="BEST"   value={highScore.toLocaleString()} color="#ffab40" />
// //                 <StatBlock label="DODGED" value={dodged} color="#69f0ae" />
// //               </div>
// //               <BigButton onClick={startGame}>RESTART</BigButton>
// //             </Overlay>
// //           )}
// //         </div>

// //         {/* ─ RIGHT PANEL ─ */}
// //         <div style={{
// //           width: 200, display: "flex", flexDirection: "column",
// //           gap: 16, paddingTop: 4, alignItems: "center",
// //         }}>
// //           {/* Speedometer */}
// //           <div style={{
// //             background: "#ffffff05", border: "1px solid #ffffff10",
// //             borderRadius: 8, padding: "12px 10px 6px",
// //             display: "flex", flexDirection: "column", alignItems: "center",
// //             width: "100%",
// //           }}>
// //             <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 4 }}>SPEEDOMETER</div>
// //             <Speedometer speed={speed} maxSpeed={400} />
// //           </div>

// //           <DashCard label="ON ROAD" value={enemies.length} color="#ea80fc" />

// //           {/* Difficulty bar */}
// //           <div style={{
// //             width: "100%", background: "#ffffff05",
// //             border: "1px solid #ffffff0d", borderRadius: 6,
// //             padding: "12px 14px",
// //           }}>
// //             <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 8 }}>DIFFICULTY</div>
// //             <div style={{ width: "100%", height: 5, background: "#ffffff0c", borderRadius: 3, overflow: "hidden" }}>
// //               <div style={{
// //                 height: "100%",
// //                 width: `${Math.min((score / 3000) * 100, 100)}%`,
// //                 background: "linear-gradient(90deg, #69f0ae, #ffab40, #ff1744)",
// //                 borderRadius: 3, transition: "width 0.5s",
// //               }} />
// //             </div>
// //             <div style={{ color: levelColor, fontSize: 11, marginTop: 7, letterSpacing: 3, textAlign: "right" }}>
// //               {level}
// //             </div>
// //           </div>

// //           {/* Dynamic tip */}
// //           <div style={{
// //             width: "100%", background: "#ffffff03",
// //             border: "1px solid #ffffff08", borderRadius: 6,
// //             padding: "12px 14px",
// //             color: "#ffffff22", fontSize: 11, lineHeight: 1.9, letterSpacing: 1,
// //           }}>
// //             <div style={{ color: "#ffffff2a", marginBottom: 5, letterSpacing: 3, fontSize: 9 }}>RACE TIP</div>
// //             {score < 300
// //               ? "Stay centered and pick your openings early."
// //               : score < 1000
// //               ? "Enemies are speeding up — anticipate their path."
// //               : score < 2000
// //               ? "Weave between lanes; don't stay on edges."
// //               : "Pure instinct now. Trust your reflexes."}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Shared UI Components ──────────────────────────────────────────────────────

// // function DashCard({ label, value, color, large }) {
// //   return (
// //     <div style={{
// //       background: "#ffffff05", border: `1px solid ${color}1a`,
// //       borderRadius: 6, padding: "10px 14px", width: "100%",
// //     }}>
// //       <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 3 }}>{label}</div>
// //       <div style={{
// //         color, fontWeight: 800, letterSpacing: 2,
// //         fontSize: large ? 30 : 20,
// //         textShadow: `0 0 12px ${color}55`,
// //       }}>
// //         {typeof value === "number" ? value.toLocaleString() : value}
// //       </div>
// //     </div>
// //   );
// // }

// // function StatBlock({ label, value, color }) {
// //   return (
// //     <div style={{ textAlign: "center" }}>
// //       <div style={{ color: "#ffffff33", fontSize: 10, letterSpacing: 3, marginBottom: 5 }}>{label}</div>
// //       <div style={{ color, fontSize: 30, fontWeight: 800, textShadow: `0 0 14px ${color}88` }}>{value}</div>
// //     </div>
// //   );
// // }

// // function Overlay({ children }) {
// //   return (
// //     <div style={{
// //       position: "absolute", inset: 0,
// //       background: "rgba(4,4,16,0.9)",
// //       backdropFilter: "blur(6px)",
// //       display: "flex", flexDirection: "column",
// //       alignItems: "center", justifyContent: "center",
// //       zIndex: 20,
// //     }}>
// //       {children}
// //     </div>
// //   );
// // }

// // function BigButton({ onClick, children }) {
// //   const [hov, setHov] = useState(false);
// //   return (
// //     <button
// //       onClick={onClick}
// //       onMouseEnter={() => setHov(true)}
// //       onMouseLeave={() => setHov(false)}
// //       style={{
// //         padding: "15px 56px", fontSize: 15, fontWeight: 700,
// //         letterSpacing: 6, textTransform: "uppercase",
// //         background: hov ? "#00e5ff18" : "transparent",
// //         color: "#00e5ff", border: "2px solid #00e5ff",
// //         borderRadius: 4, cursor: "pointer",
// //         boxShadow: hov
// //           ? "0 0 40px #00e5ff66, inset 0 0 24px #00e5ff11"
// //           : "0 0 18px #00e5ff28",
// //         transition: "all 0.18s",
// //         fontFamily: "'Courier New', monospace",
// //       }}
// //     >
// //       {children}
// //     </button>
// //   );
// // }


// import { useState, useEffect, useRef, useCallback } from "react";

// // ─── Game Constants ────────────────────────────────────────────────────────────
// const GAME_W       = 800;
// const GAME_H       = 720;
// const PLAYER_W     = 56;
// const PLAYER_H     = 96;
// const ENEMY_W      = 56;
// const ENEMY_H      = 96;
// const LANE_COUNT   = 6;
// const LANE_W       = GAME_W / LANE_COUNT;
// const ROAD_STRIPE_H   = 80;
// const ROAD_STRIPE_GAP = 50;
// const SHOULDER_W   = 30;

// const INITIAL_STRIPES = Array.from({ length: 10 }, (_, i) => ({
//   id: i,
//   y: i * (ROAD_STRIPE_H + ROAD_STRIPE_GAP),
// }));

// // ─── Web Audio Engine ──────────────────────────────────────────────────────────
// // All sounds synthesised procedurally — no audio files needed.
// function createAudioEngine() {
//   const ctx = new (window.AudioContext || window.webkitAudioContext)();

//   // Master gain
//   const master = ctx.createGain();
//   master.gain.value = 0.7;
//   master.connect(ctx.destination);

//   // ── Engine hum: two detuned sawtooth oscillators through a lowpass filter ──
//   const engineGain = ctx.createGain();
//   engineGain.gain.value = 0;
//   engineGain.connect(master);

//   const lpf = ctx.createBiquadFilter();
//   lpf.type = "lowpass";
//   lpf.frequency.value = 400;
//   lpf.connect(engineGain);

//   const osc1 = ctx.createOscillator();
//   osc1.type = "sawtooth";
//   osc1.frequency.value = 55;
//   osc1.connect(lpf);
//   osc1.start();

//   const osc2 = ctx.createOscillator();
//   osc2.type = "sawtooth";
//   osc2.frequency.value = 58; // slight detune for growl
//   osc2.connect(lpf);
//   osc2.start();

//   // ── Boost sound: filtered noise burst ──────────────────────────────────────
//   function playBoost() {
//     const bufSize = ctx.sampleRate * 0.35;
//     const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
//     const data = buf.getChannelData(0);
//     for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);

//     const src = ctx.createBufferSource();
//     src.buffer = buf;

//     const hpf = ctx.createBiquadFilter();
//     hpf.type = "bandpass";
//     hpf.frequency.value = 800;
//     hpf.Q.value = 0.5;

//     const boostGain = ctx.createGain();
//     boostGain.gain.setValueAtTime(0.55, ctx.currentTime);
//     boostGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

//     src.connect(hpf);
//     hpf.connect(boostGain);
//     boostGain.connect(master);
//     src.start();
//     src.stop(ctx.currentTime + 0.35);
//   }

//   // ── Turbo whoosh: pitch-swept sine ─────────────────────────────────────────
//   function playTurboWhoosh() {
//     const whooshOsc = ctx.createOscillator();
//     whooshOsc.type = "sine";
//     whooshOsc.frequency.setValueAtTime(120, ctx.currentTime);
//     whooshOsc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.18);
//     whooshOsc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.45);

//     const whooshGain = ctx.createGain();
//     whooshGain.gain.setValueAtTime(0.4, ctx.currentTime);
//     whooshGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

//     whooshOsc.connect(whooshGain);
//     whooshGain.connect(master);
//     whooshOsc.start();
//     whooshOsc.stop(ctx.currentTime + 0.5);
//   }

//   // ── Crash explosion: layered noise + low thud ──────────────────────────────
//   function playCrash() {
//     // Low thud
//     const thudOsc = ctx.createOscillator();
//     thudOsc.type = "sine";
//     thudOsc.frequency.setValueAtTime(120, ctx.currentTime);
//     thudOsc.frequency.exponentialRampToValueAtTime(20, ctx.currentTime + 0.4);
//     const thudGain = ctx.createGain();
//     thudGain.gain.setValueAtTime(1.0, ctx.currentTime);
//     thudGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
//     thudOsc.connect(thudGain);
//     thudGain.connect(master);
//     thudOsc.start();
//     thudOsc.stop(ctx.currentTime + 0.4);

//     // Noise burst
//     const bufSize = ctx.sampleRate * 0.6;
//     const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
//     const data = buf.getChannelData(0);
//     for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
//     const noiseSrc = ctx.createBufferSource();
//     noiseSrc.buffer = buf;
//     const noiseLpf = ctx.createBiquadFilter();
//     noiseLpf.type = "lowpass";
//     noiseLpf.frequency.value = 1200;
//     const noiseGain = ctx.createGain();
//     noiseGain.gain.setValueAtTime(0.8, ctx.currentTime);
//     noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
//     noiseSrc.connect(noiseLpf);
//     noiseLpf.connect(noiseGain);
//     noiseGain.connect(master);
//     noiseSrc.start();
//     noiseSrc.stop(ctx.currentTime + 0.6);
//   }

//   // ── Near-miss whistle: quick pitch slide ───────────────────────────────────
//   function playNearMiss() {
//     const o = ctx.createOscillator();
//     o.type = "sine";
//     o.frequency.setValueAtTime(800, ctx.currentTime);
//     o.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.2);
//     const g = ctx.createGain();
//     g.gain.setValueAtTime(0.2, ctx.currentTime);
//     g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
//     o.connect(g); g.connect(master);
//     o.start(); o.stop(ctx.currentTime + 0.2);
//   }

//   // ── Score tick: short blip ─────────────────────────────────────────────────
//   function playTick() {
//     const o = ctx.createOscillator();
//     o.type = "square";
//     o.frequency.value = 1200;
//     const g = ctx.createGain();
//     g.gain.setValueAtTime(0.07, ctx.currentTime);
//     g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
//     o.connect(g); g.connect(master);
//     o.start(); o.stop(ctx.currentTime + 0.05);
//   }

//   // ── Fade engine in/out ─────────────────────────────────────────────────────
//   function engineStart() {
//     ctx.resume();
//     engineGain.gain.cancelScheduledValues(ctx.currentTime);
//     engineGain.gain.setValueAtTime(engineGain.gain.value, ctx.currentTime);
//     engineGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.6);
//   }

//   function engineStop() {
//     engineGain.gain.cancelScheduledValues(ctx.currentTime);
//     engineGain.gain.setValueAtTime(engineGain.gain.value, ctx.currentTime);
//     engineGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
//   }

//   // ── Update engine pitch based on game speed ────────────────────────────────
//   function setEngineSpeed(normalised) { // 0–1
//     const freq = 50 + normalised * 120;
//     osc1.frequency.setTargetAtTime(freq, ctx.currentTime, 0.15);
//     osc2.frequency.setTargetAtTime(freq * 1.055, ctx.currentTime, 0.15);
//     lpf.frequency.setTargetAtTime(300 + normalised * 600, ctx.currentTime, 0.15);
//   }

//   function resume() { ctx.resume(); }

//   return { engineStart, engineStop, setEngineSpeed, playBoost, playTurboWhoosh, playCrash, playNearMiss, playTick, resume };
// }

// // ─── Flame Particle ───────────────────────────────────────────────────────────
// let _fid = 0;
// function spawnFlameParticle(px) {
//   // Two exhaust pipes roughly at x+12 and x+36 of the car
//   const pipe = Math.random() < 0.5 ? px + 12 : px + 36;
//   return {
//     id: ++_fid,
//     x: pipe + (Math.random() - 0.5) * 10,
//     y: 0, // offset from playerY top — will be positioned above car
//     vx: (Math.random() - 0.5) * 60,
//     vy: -(80 + Math.random() * 140),  // shoots upward (behind car = above in SVG top)
//     life: 1,
//     maxLife: 0.35 + Math.random() * 0.3,
//     size: 8 + Math.random() * 14,
//   };
// }

// // Flame colour interpolation: white core → orange → red → transparent
// function flameColor(t) { // t = 0 (fresh) → 1 (dead)
//   if (t < 0.2)  return `rgba(255,255,220,${1 - t * 2})`;
//   if (t < 0.5)  return `rgba(255,160,20,${1 - t})`;
//   if (t < 0.8)  return `rgba(255,60,0,${(1 - t) * 1.5})`;
//   return `rgba(80,0,0,${(1 - t) * 0.8})`;
// }

// // ─── Player Car SVG ────────────────────────────────────────────────────────────
// function PlayerCarSVG({ boosting }) {
//   return (
//     <svg width={PLAYER_W} height={PLAYER_H} viewBox="0 0 56 96">
//       <rect x="6"  y="14" width="44" height="68" rx="8" fill="#004d60" />
//       <rect x="5"  y="12" width="46" height="68" rx="8" fill={boosting ? "#40ffff" : "#00e5ff"} />
//       <rect x="11" y="5"  width="34" height="34" rx="7" fill={boosting ? "#00ddf5" : "#00b8d4"} />
//       <rect x="14" y="7"  width="28" height="20" rx="4" fill="#e0f7fa" opacity="0.9" />
//       <rect x="14" y="44" width="28" height="14" rx="3" fill="#e0f7fa" opacity="0.55" />
//       <rect x="20" y="30" width="16" height="6"  rx="2" fill="#00acc1" opacity="0.6" />
//       <rect x="-1" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="-1" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="1"  y="20" width="4"  height="4"  rx="2" fill="#455a64" />
//       <rect x="1"  y="60" width="4"  height="4"  rx="2" fill="#455a64" />
//       <rect x="46" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="46" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="51" y="20" width="4"  height="4"  rx="2" fill="#455a64" />
//       <rect x="51" y="60" width="4"  height="4"  rx="2" fill="#455a64" />
//       <rect x="9"  y="78" width="14" height="9"  rx="3" fill={boosting ? "#fffaaa" : "#fffde7"} />
//       <rect x="33" y="78" width="14" height="9"  rx="3" fill={boosting ? "#fffaaa" : "#fffde7"} />
//       <rect x="9"  y="85" width="14" height="4"  rx="2" fill="#fff9c4" opacity="0.7" />
//       <rect x="33" y="85" width="14" height="4"  rx="2" fill="#fff9c4" opacity="0.7" />
//       <rect x="9"  y="4"  width="12" height="7"  rx="2" fill={boosting ? "#ff6090" : "#ff1744"} />
//       <rect x="35" y="4"  width="12" height="7"  rx="2" fill={boosting ? "#ff6090" : "#ff1744"} />
//       <rect x="25" y="14" width="6"  height="62" rx="3" fill="#00acc1" opacity="0.35" />
//     </svg>
//   );
// }

// // ─── Enemy Car ─────────────────────────────────────────────────────────────────
// const ENEMY_PALETTES = [
//   { body:"#ff5252", roof:"#b71c1c", glass:"#ffcdd2" },
//   { body:"#ffab40", roof:"#e65100", glass:"#fff3e0" },
//   { body:"#69f0ae", roof:"#2e7d32", glass:"#e8f5e9" },
//   { body:"#ea80fc", roof:"#6a1b9a", glass:"#f3e5f5" },
//   { body:"#ff6d00", roof:"#bf360c", glass:"#fbe9e7" },
//   { body:"#40c4ff", roof:"#01579b", glass:"#e1f5fe" },
//   { body:"#f9a825", roof:"#f57f17", glass:"#fffde7" },
//   { body:"#ec407a", roof:"#880e4f", glass:"#fce4ec" },
// ];

// function EnemyCarSVG({ colorIdx = 0 }) {
//   const p = ENEMY_PALETTES[colorIdx % ENEMY_PALETTES.length];
//   return (
//     <svg width={ENEMY_W} height={ENEMY_H} viewBox="0 0 56 96">
//       <rect x="6"  y="14" width="44" height="68" rx="8" fill={p.roof} opacity="0.5" />
//       <rect x="5"  y="12" width="46" height="68" rx="8" fill={p.body} />
//       <rect x="11" y="5"  width="34" height="34" rx="7" fill={p.roof} />
//       <rect x="14" y="7"  width="28" height="20" rx="4" fill={p.glass} opacity="0.75" />
//       <rect x="14" y="44" width="28" height="14" rx="3" fill={p.glass} opacity="0.45" />
//       <rect x="20" y="30" width="16" height="6"  rx="2" fill={p.roof}  opacity="0.5" />
//       <rect x="-1" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="-1" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="1"  y="20" width="4"  height="4"  rx="2" fill="#37474f" />
//       <rect x="1"  y="60" width="4"  height="4"  rx="2" fill="#37474f" />
//       <rect x="46" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="46" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
//       <rect x="51" y="20" width="4"  height="4"  rx="2" fill="#37474f" />
//       <rect x="51" y="60" width="4"  height="4"  rx="2" fill="#37474f" />
//       <rect x="9"  y="4"  width="14" height="9"  rx="3" fill="#fffde7" />
//       <rect x="33" y="4"  width="14" height="9"  rx="3" fill="#fffde7" />
//       <rect x="9"  y="79" width="12" height="7"  rx="2" fill="#ff1744" />
//       <rect x="35" y="79" width="12" height="7"  rx="2" fill="#ff1744" />
//       <rect x="25" y="14" width="6"  height="62" rx="3" fill={p.roof}  opacity="0.25" />
//     </svg>
//   );
// }

// // ─── Speedometer SVG ──────────────────────────────────────────────────────────
// function Speedometer({ speed, maxSpeed }) {
//   const pct = Math.min(speed / maxSpeed, 1);
//   const angle = -135 + pct * 270;
//   const cx = 70, cy = 70, r = 54;
//   const rad = (angle * Math.PI) / 180;
//   const nx = cx + r * 0.72 * Math.cos(rad);
//   const ny = cy + r * 0.72 * Math.sin(rad);
//   const ticks = Array.from({ length: 13 }, (_, i) => {
//     const a = ((-135 + i * (270 / 12)) * Math.PI) / 180;
//     const inner = i % 3 === 0 ? 42 : 47;
//     return { x1: cx + inner * Math.cos(a), y1: cy + inner * Math.sin(a),
//              x2: cx + 54 * Math.cos(a),   y2: cy + 54 * Math.sin(a), major: i % 3 === 0 };
//   });
//   const arcColor = pct > 0.8 ? "#ff1744" : pct > 0.5 ? "#ffab40" : "#00e5ff";
//   const circumference = 2 * Math.PI * r;
//   const arcLen = pct * (270 / 360) * circumference;
//   return (
//     <svg width={140} height={140} viewBox="0 0 140 140">
//       <circle cx={cx} cy={cy} r={64} fill="#0a0a18" stroke="#00e5ff22" strokeWidth="2" />
//       <circle cx={cx} cy={cy} r={58} fill="none" stroke="#ffffff08" strokeWidth="1" />
//       <circle cx={cx} cy={cy} r={r}  fill="none"
//         stroke={arcColor} strokeWidth="4"
//         strokeDasharray={`${arcLen} ${circumference}`}
//         style={{ transform: "rotate(-135deg)", transformOrigin: `${cx}px ${cy}px` }}
//         opacity="0.85"
//       />
//       {ticks.map((t, i) => (
//         <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
//           stroke={t.major ? "#ffffff55" : "#ffffff1a"}
//           strokeWidth={t.major ? 2 : 1}
//         />
//       ))}
//       <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
//       <circle cx={cx} cy={cy} r={6} fill="#00e5ff" />
//       <circle cx={cx} cy={cy} r={3} fill="#fff" />
//       <text x={cx} y={cy + 22} textAnchor="middle" fill="#ffffff88" fontSize="10" fontFamily="'Courier New', monospace">
//         {Math.round(speed)} km/h
//       </text>
//       <text x={cx} y={cy - 20} textAnchor="middle" fill="#ffffff33" fontSize="8" fontFamily="'Courier New', monospace" letterSpacing="2">
//         SPEED
//       </text>
//     </svg>
//   );
// }

// // ─── Helpers ───────────────────────────────────────────────────────────────────
// let _eid = 0;
// function spawnEnemy(score) {
//   const lane  = Math.floor(Math.random() * LANE_COUNT);
//   const x     = SHOULDER_W + lane * LANE_W + (LANE_W - ENEMY_W) / 2;
//   const base  = 200 + score * 0.35;
//   const speed = base + Math.random() * 80;
//   return { id: ++_eid, x, y: -ENEMY_H - Math.random() * 60, speed, colorIdx: Math.floor(Math.random() * ENEMY_PALETTES.length) };
// }

// function collides(ax, ay, aw, ah, bx, by, bw, bh, m = 8) {
//   return ax + m < bx + bw - m && ax + aw - m > bx + m &&
//          ay + m < by + bh - m && ay + ah - m > by + m;
// }

// function spawnCrashParticles(x, y) {
//   return Array.from({ length: 24 }, (_, i) => ({
//     id: i, x: x + Math.random() * PLAYER_W, y: y + Math.random() * PLAYER_H,
//     vx: (Math.random() - 0.5) * 520, vy: (Math.random() - 0.5) * 520,
//     life: 1, size: 4 + Math.random() * 10,
//     color: ["#ff1744","#ffab40","#00e5ff","#ffffff","#ff6d00"][Math.floor(Math.random() * 5)],
//   }));
// }

// // ─── Main App ──────────────────────────────────────────────────────────────────
// export default function App() {
//   const [gameState, setGameState]   = useState("idle");
//   const [renderTick, setRenderTick] = useState(0);

//   // Game data refs
//   const rafRef          = useRef(null);
//   const lastTimeRef     = useRef(null);
//   const playerXRef      = useRef(GAME_W / 2 - PLAYER_W / 2);
//   const enemiesRef      = useRef([]);
//   const scoreRef        = useRef(0);
//   const keysRef         = useRef({});
//   const stripesRef      = useRef(INITIAL_STRIPES.map(s => ({ ...s })));
//   const nextSpawnRef    = useRef(1.0);
//   const crashPartsRef   = useRef([]);
//   const speedRef        = useRef(80);
//   const highScoreRef    = useRef(0);
//   const dodgedRef       = useRef(0);

//   // Boost / flame refs
//   const boostingRef     = useRef(false);   // is Space currently held?
//   const flamePartsRef   = useRef([]);      // active flame particles
//   const flameTimerRef   = useRef(0);       // time until next flame particle spawn
//   const boostSoundCdRef = useRef(0);       // cooldown so boost sound doesn't spam

//   // Tick counter for milestone sounds (every 500 pts)
//   const lastTickRef     = useRef(0);

//   // Audio engine (created lazily on first interaction)
//   const audioRef = useRef(null);
//   function getAudio() {
//     if (!audioRef.current) audioRef.current = createAudioEngine();
//     return audioRef.current;
//   }

//   // ── Key tracking ────────────────────────────────────────────────────────────
//   useEffect(() => {
//     const dn = (e) => {
//       if (keysRef.current[e.key]) return; // already down
//       keysRef.current[e.key] = true;

//       // Space pressed → trigger boost sound + whoosh
//       if (e.key === " " && boostSoundCdRef.current <= 0) {
//         try {
//           const au = getAudio();
//           au.resume();
//           au.playBoost();
//           au.playTurboWhoosh();
//           boostSoundCdRef.current = 0.5; // 500ms cooldown
//         } catch (_) {}
//       }
//     };
//     const up = (e) => { keysRef.current[e.key] = false; };
//     window.addEventListener("keydown", dn);
//     window.addEventListener("keyup", up);
//     return () => { window.removeEventListener("keydown", dn); window.removeEventListener("keyup", up); };
//   }, []);

//   // ── Game Loop ────────────────────────────────────────────────────────────────
//   const gameLoop = useCallback((ts) => {
//     if (lastTimeRef.current === null) lastTimeRef.current = ts;
//     // Delta time: seconds since last frame, capped to avoid spiral-of-death
//     const dt = Math.min((ts - lastTimeRef.current) / 1000, 0.1);
//     lastTimeRef.current = ts;

//     const score = scoreRef.current;
//     const audio = audioRef.current;

//     // ── Boost: Space key ──────────────────────────────────────────────────────
//     const isBoosting = !!keysRef.current[" "];
//     boostingRef.current = isBoosting;
//     if (boostSoundCdRef.current > 0) boostSoundCdRef.current -= dt;

//     // ── Player movement ───────────────────────────────────────────────────────
//     // Boost adds +60% speed when Space is held
//     const PSPEED = isBoosting ? 640 : 400;
//     if (keysRef.current["ArrowLeft"])
//       playerXRef.current = Math.max(SHOULDER_W, playerXRef.current - PSPEED * dt);
//     if (keysRef.current["ArrowRight"])
//       playerXRef.current = Math.min(GAME_W - SHOULDER_W - PLAYER_W, playerXRef.current + PSPEED * dt);

//     // ── Speedometer ───────────────────────────────────────────────────────────
//     const targetSpeed = (isBoosting ? 320 : 80) + score * 0.15;
//     speedRef.current += (targetSpeed - speedRef.current) * dt * 3;
//     if (audio) audio.setEngineSpeed(Math.min(speedRef.current / 350, 1));

//     // ── Road stripes ──────────────────────────────────────────────────────────
//     // When boosting, road scrolls faster to sell the speed sensation
//     const scrollSpeed = (isBoosting ? 900 : 420) + score * 0.4;
//     stripesRef.current = stripesRef.current.map(s => {
//       let y = s.y + scrollSpeed * dt;
//       if (y > GAME_H) y -= (ROAD_STRIPE_H + ROAD_STRIPE_GAP) * stripesRef.current.length;
//       return { ...s, y };
//     });

//     // ── Enemy spawning (time-based, not setInterval) ───────────────────────
//     const spawnInterval = Math.max(0.35, 2.0 - score * 0.0025);
//     nextSpawnRef.current -= dt;
//     if (nextSpawnRef.current <= 0) {
//       enemiesRef.current.push(spawnEnemy(score));
//       nextSpawnRef.current = spawnInterval + Math.random() * 0.3;
//     }

//     // ── Move enemies + cull off-screen ────────────────────────────────────────
//     // When boosting, enemies appear to move slower (relative motion illusion)
//     const enemySpeedMult = isBoosting ? 0.5 : 1.0;
//     enemiesRef.current = enemiesRef.current
//       .map(e => ({ ...e, y: e.y + e.speed * enemySpeedMult * dt }))
//       .filter(e => {
//         if (e.y > GAME_H + ENEMY_H) { dodgedRef.current++; return false; }
//         return true;
//       });

//     // ── Score ─────────────────────────────────────────────────────────────────
//     const scoreMult = isBoosting ? 2.5 : 1.0; // bonus score while boosting
//     scoreRef.current += dt * (40 + score * 0.06) * scoreMult;

//     // Milestone tick sound every 500 pts
//     const milestone = Math.floor(scoreRef.current / 500);
//     if (milestone > lastTickRef.current && audio) {
//       audio.playTick();
//       lastTickRef.current = milestone;
//     }

//     // ── Collision detection (AABB) ────────────────────────────────────────────
//     const px = playerXRef.current;
//     const py = GAME_H - PLAYER_H - 14;
//     const hit = enemiesRef.current.find(e =>
//       collides(px, py, PLAYER_W, PLAYER_H, e.x, e.y, ENEMY_W, ENEMY_H)
//     );

//     if (hit) {
//       if (audio) { audio.engineStop(); audio.playCrash(); }
//       crashPartsRef.current = spawnCrashParticles(px, py);
//       flamePartsRef.current = [];
//       cancelAnimationFrame(rafRef.current);
//       rafRef.current = null;
//       if (Math.floor(scoreRef.current) > highScoreRef.current)
//         highScoreRef.current = Math.floor(scoreRef.current);
//       setGameState("over");
//       setRenderTick(t => t + 1);
//       return;
//     }

//     // ── Flame particles (Space boost) ─────────────────────────────────────────
//     if (isBoosting) {
//       flameTimerRef.current -= dt;
//       // Spawn ~30 flame particles per second while boosting
//       if (flameTimerRef.current <= 0) {
//         flamePartsRef.current.push(spawnFlameParticle(px));
//         flamePartsRef.current.push(spawnFlameParticle(px)); // double burst
//         flameTimerRef.current = 0.033;
//       }
//     }

//     // Animate flame particles upward (they appear above the car's rear)
//     flamePartsRef.current = flamePartsRef.current
//       .map(p => {
//         const elapsed = 1 - (p.life / 1); // not right — track age instead
//         return {
//           ...p,
//           x: p.x + p.vx * dt,
//           y: p.y + p.vy * dt,
//           life: p.life - dt / p.maxLife,
//           size: p.size * (0.95),
//         };
//       })
//       .filter(p => p.life > 0);

//     // ── Crash particle physics ────────────────────────────────────────────────
//     crashPartsRef.current = crashPartsRef.current
//       .map(p => ({ ...p, x: p.x + p.vx * dt, y: p.y + p.vy * dt, life: p.life - dt * 1.8 }))
//       .filter(p => p.life > 0);

//     // Trigger React re-render for this frame
//     setRenderTick(t => t + 1);
//     rafRef.current = requestAnimationFrame(gameLoop);
//   }, []);

//   // ── Start / Restart ──────────────────────────────────────────────────────────
//   const startGame = useCallback(() => {
//     playerXRef.current   = GAME_W / 2 - PLAYER_W / 2;
//     enemiesRef.current   = [];
//     scoreRef.current     = 0;
//     lastTimeRef.current  = null;
//     keysRef.current      = {};
//     nextSpawnRef.current = 1.0;
//     stripesRef.current   = INITIAL_STRIPES.map(s => ({ ...s }));
//     crashPartsRef.current = [];
//     flamePartsRef.current = [];
//     flameTimerRef.current = 0;
//     boostingRef.current  = false;
//     speedRef.current     = 80;
//     dodgedRef.current    = 0;
//     lastTickRef.current  = 0;

//     if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     try { getAudio().engineStart(); } catch (_) {}
//     setGameState("playing");
//     setTimeout(() => { rafRef.current = requestAnimationFrame(gameLoop); }, 0);
//   }, [gameLoop]);

//   useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

//   // ── Render ───────────────────────────────────────────────────────────────────
//   const score      = Math.floor(scoreRef.current);
//   const enemies    = enemiesRef.current;
//   const stripes    = stripesRef.current;
//   const playerX    = playerXRef.current;
//   const playerY    = GAME_H - PLAYER_H - 14;
//   const crashParts = crashPartsRef.current;
//   const flameParts = flamePartsRef.current;
//   const speed      = speedRef.current;
//   const dodged     = dodgedRef.current;
//   const highScore  = highScoreRef.current;
//   const boosting   = boostingRef.current;

//   const level      = score < 500 ? "ROOKIE" : score < 1500 ? "RACER" : score < 3000 ? "PRO" : "LEGEND";
//   const levelColor = score < 500 ? "#69f0ae" : score < 1500 ? "#ffab40" : score < 3000 ? "#ff7043" : "#ff1744";
//   const CYAN = "#00e5ff";

//   return (
//     <div style={{
//       width: "100vw", minHeight: "100vh",
//       background: "#07070f",
//       display: "flex", alignItems: "center", justifyContent: "center",
//       fontFamily: "'Courier New', Courier, monospace",
//       overflow: "hidden",
//     }}>
//       {/* Ambient glow — intensifies when boosting */}
//       <div style={{
//         position: "fixed", inset: 0, pointerEvents: "none",
//         transition: "background 0.15s",
//         background: boosting
//           ? "radial-gradient(ellipse 70% 60% at 50% 50%, #ff660018 0%, transparent 70%)"
//           : "radial-gradient(ellipse 70% 60% at 50% 50%, #00e5ff07 0%, transparent 70%)",
//       }} />

//       <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>

//         {/* ─ LEFT PANEL ─ */}
//         <div style={{ width: 220, display: "flex", flexDirection: "column", gap: 16, paddingTop: 4 }}>
//           <div style={{
//             color: CYAN, fontSize: 28, fontWeight: 900, letterSpacing: 7,
//             textTransform: "uppercase", textShadow: `0 0 28px ${CYAN}88`,
//             lineHeight: 1.1, marginBottom: 4,
//           }}>
//             TURBO<br />
//             <span style={{ color: "#ffffff33", fontSize: 11, letterSpacing: 8, fontWeight: 400 }}>DASH v2</span>
//           </div>

//           <DashCard label="SCORE"  value={score.toLocaleString()}      color={CYAN}      large />
//           <DashCard label="BEST"   value={highScore.toLocaleString()}   color="#ffab40" />
//           <DashCard label="DODGED" value={dodged}                       color="#69f0ae" />

//           <div style={{
//             padding: "10px 14px", background: "#ffffff05",
//             border: `1px solid ${levelColor}33`, borderRadius: 6,
//           }}>
//             <div style={{ color: "#ffffff33", fontSize: 9, letterSpacing: 3, marginBottom: 4 }}>RANK</div>
//             <div style={{ color: levelColor, fontSize: 20, fontWeight: 900, letterSpacing: 5,
//               textShadow: `0 0 14px ${levelColor}88` }}>{level}</div>
//           </div>

//           {/* Controls card — now includes SPACE */}
//           <div style={{
//             padding: "12px 14px", background: "#ffffff04",
//             border: "1px solid #ffffff0d", borderRadius: 6,
//             color: "#ffffff33", fontSize: 11, lineHeight: 2.1, letterSpacing: 1,
//           }}>
//             <div style={{ color: "#ffffff44", marginBottom: 4, letterSpacing: 3, fontSize: 9 }}>CONTROLS</div>
//             <div>← / → &nbsp; STEER</div>
//             <div style={{ color: boosting ? "#ff9900cc" : "#ff990066" }}>
//               SPACE &nbsp; 🔥 BOOST
//             </div>
//             <div style={{ marginTop: 4, color: "#ffffff1a", fontSize: 10 }}>Avoid all enemy cars</div>
//           </div>
//         </div>

//         {/* ─ ROAD ─ */}
//         <div style={{
//           position: "relative",
//           width: GAME_W + SHOULDER_W * 2,
//           height: GAME_H,
//           overflow: "hidden",
//           borderRadius: 10,
//           border: `1.5px solid ${boosting ? "#ff660055" : CYAN + "2a"}`,
//           boxShadow: boosting
//             ? "0 0 80px #ff660022, 0 0 160px #00000090, inset 0 0 80px #00000055"
//             : `0 0 70px ${CYAN}14, 0 0 140px #00000090, inset 0 0 80px #00000055`,
//           flexShrink: 0,
//           transition: "border-color 0.15s, box-shadow 0.15s",
//         }}>
//           {/* Asphalt */}
//           <div style={{
//             position: "absolute", inset: 0,
//             background: "repeating-linear-gradient(180deg, #0f0f1e 0px, #121228 3px, #0f0f1e 6px)",
//           }} />

//           {/* Grass verges */}
//           <div style={{ position: "absolute", left: 0, top: 0, width: SHOULDER_W, height: "100%",
//             background: "linear-gradient(90deg, #081208, #0c1c0c)", borderRight: "2px solid #ffffff14" }} />
//           <div style={{ position: "absolute", right: 0, top: 0, width: SHOULDER_W, height: "100%",
//             background: "linear-gradient(270deg, #081208, #0c1c0c)", borderLeft: "2px solid #ffffff14" }} />

//           {/* Curbs */}
//           <div style={{ position: "absolute", left: SHOULDER_W - 9, top: 0, width: 9, height: "100%",
//             background: "repeating-linear-gradient(180deg,#c62828 0,#c62828 26px,#f5f5f5 26px,#f5f5f5 52px)", opacity: 0.85 }} />
//           <div style={{ position: "absolute", right: SHOULDER_W - 9, top: 0, width: 9, height: "100%",
//             background: "repeating-linear-gradient(180deg,#c62828 0,#c62828 26px,#f5f5f5 26px,#f5f5f5 52px)", opacity: 0.85 }} />

//           {/* Lane dashes */}
//           {Array.from({ length: LANE_COUNT - 1 }, (_, lane) =>
//             stripes.map(s => (
//               <div key={`${lane}-${s.id}`} style={{
//                 position: "absolute",
//                 left: SHOULDER_W + (lane + 1) * LANE_W - 2,
//                 top: s.y, width: 3, height: ROAD_STRIPE_H,
//                 background: "#ffffff12", borderRadius: 2,
//               }} />
//             ))
//           )}

//           {/* Shoulder speed lines */}
//           {stripes.map(s => (
//             <div key={`sl-${s.id}`} style={{
//               position: "absolute", left: SHOULDER_W / 2 - 1, top: s.y,
//               width: 2, height: ROAD_STRIPE_H * 0.5, background: "#00ff001a", borderRadius: 1 }} />
//           ))}
//           {stripes.map(s => (
//             <div key={`sr-${s.id}`} style={{
//               position: "absolute", right: SHOULDER_W / 2 - 1, top: s.y,
//               width: 2, height: ROAD_STRIPE_H * 0.5, background: "#00ff001a", borderRadius: 1 }} />
//           ))}

//           {/* Enemy cars */}
//           {enemies.map(e => (
//             <div key={e.id} style={{
//               position: "absolute", left: e.x, top: e.y,
//               width: ENEMY_W, height: ENEMY_H,
//               filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.7))",
//             }}>
//               <EnemyCarSVG colorIdx={e.colorIdx} />
//             </div>
//           ))}

//           {/* ── FLAME PARTICLES (rendered behind car) ── */}
//           {flameParts.map(p => {
//             const t = 1 - p.life; // 0=fresh, 1=dead
//             return (
//               <div key={p.id} style={{
//                 position: "absolute",
//                 // Flames shoot upward from top of car (rear exhaust)
//                 left: playerX + p.x - playerX, // absolute x stored in p.x already
//                 top: playerY + p.y,             // p.y starts at 0, goes negative (up)
//                 width: p.size * (1 - t * 0.5),
//                 height: p.size * (1 - t * 0.5),
//                 borderRadius: "50% 50% 30% 30%",
//                 background: flameColor(t),
//                 filter: `blur(${2 + t * 4}px)`,
//                 opacity: Math.max(0, p.life),
//                 pointerEvents: "none",
//                 transform: "translateX(-50%)",
//                 mixBlendMode: "screen",
//               }} />
//             );
//           })}

//           {/* Player car */}
//           {(gameState === "playing" || gameState === "over") && (
//             <div style={{
//               position: "absolute", left: playerX, top: playerY,
//               width: PLAYER_W, height: PLAYER_H,
//               filter: boosting
//                 ? `drop-shadow(0 0 22px #ff8800ee) drop-shadow(0 0 40px #ff440099)`
//                 : `drop-shadow(0 0 16px ${CYAN}cc) drop-shadow(0 8px 20px rgba(0,0,0,0.8))`,
//               transition: "filter 0.1s",
//             }}>
//               <PlayerCarSVG boosting={boosting} />
//               {/* Exhaust glow below car (behind = top in road view) */}
//               <div style={{
//                 position: "absolute", left: PLAYER_W / 2 - 16, top: -14,
//                 width: 32, height: 28,
//                 background: boosting
//                   ? "radial-gradient(circle, #ff660088 0%, transparent 70%)"
//                   : `radial-gradient(circle, ${CYAN}44 0%, transparent 70%)`,
//                 pointerEvents: "none",
//                 transition: "background 0.1s",
//               }} />
//             </div>
//           )}

//           {/* Crash particles */}
//           {crashParts.map(p => (
//             <div key={p.id} style={{
//               position: "absolute", left: p.x, top: p.y,
//               width: p.size, height: p.size, borderRadius: "50%",
//               background: p.color, opacity: p.life,
//               boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
//               pointerEvents: "none",
//             }} />
//           ))}

//           {/* Boost speed lines overlay */}
//           {boosting && (
//             <div style={{
//               position: "absolute", inset: 0, pointerEvents: "none",
//               background: "repeating-linear-gradient(180deg, transparent 0px, transparent 18px, rgba(255,120,0,0.03) 18px, rgba(255,120,0,0.03) 20px)",
//               animation: "none",
//             }} />
//           )}

//           {/* Score HUD */}
//           {gameState === "playing" && (
//             <div style={{
//               position: "absolute", top: 16, left: "50%",
//               transform: "translateX(-50%)",
//               color: boosting ? "#ffcc44" : "#fff",
//               fontSize: 24, fontWeight: 700,
//               letterSpacing: 5,
//               textShadow: boosting ? "0 0 16px #ff8800" : `0 0 16px ${CYAN}`,
//               background: "#00000075", padding: "6px 24px",
//               borderRadius: 28, border: `1px solid ${boosting ? "#ff880044" : CYAN + "30"}`,
//               whiteSpace: "nowrap", zIndex: 10,
//               transition: "color 0.1s, border-color 0.1s",
//             }}>
//               {boosting ? "⚡ " : ""}{score.toLocaleString()}{boosting ? " ×2.5" : ""}
//             </div>
//           )}

//           {/* Boost indicator bar */}
//           {gameState === "playing" && (
//             <div style={{
//               position: "absolute", bottom: 14, left: "50%",
//               transform: "translateX(-50%)",
//               display: "flex", alignItems: "center", gap: 10,
//               background: "#00000070", padding: "5px 16px",
//               borderRadius: 20, border: "1px solid #ffffff15", zIndex: 10,
//             }}>
//               <span style={{ color: "#ffffff44", fontSize: 10, letterSpacing: 3 }}>BOOST</span>
//               <div style={{ width: 80, height: 4, background: "#ffffff15", borderRadius: 2, overflow: "hidden" }}>
//                 <div style={{
//                   height: "100%", borderRadius: 2,
//                   width: boosting ? "100%" : "0%",
//                   background: "linear-gradient(90deg, #ff6600, #ffcc00)",
//                   transition: boosting ? "none" : "width 0.3s",
//                   boxShadow: boosting ? "0 0 8px #ff660088" : "none",
//                 }} />
//               </div>
//               <span style={{ fontSize: 14 }}>{boosting ? "🔥" : "·"}</span>
//             </div>
//           )}

//           {/* ─ IDLE OVERLAY ─ */}
//           {gameState === "idle" && (
//             <Overlay>
//               <div style={{
//                 fontSize: 72, fontWeight: 900, letterSpacing: 12,
//                 color: CYAN, textShadow: `0 0 50px ${CYAN}, 0 0 100px ${CYAN}44`,
//                 marginBottom: 6,
//               }}>TURBO</div>
//               <div style={{ fontSize: 18, letterSpacing: 18, color: "#ffffff44", marginBottom: 12 }}>DASH</div>
//               <div style={{ color: "#ff9900aa", fontSize: 12, letterSpacing: 4, marginBottom: 44 }}>
//                 HOLD SPACE FOR 🔥 BOOST
//               </div>
//               <BigButton onClick={startGame}>START ENGINE</BigButton>
//               <div style={{ marginTop: 22, color: "#ffffff2a", fontSize: 11, letterSpacing: 4 }}>
//                 ← → STEER &nbsp;|&nbsp; SPACE BOOST
//               </div>
//             </Overlay>
//           )}

//           {/* ─ GAME OVER OVERLAY ─ */}
//           {gameState === "over" && (
//             <Overlay>
//               <div style={{
//                 fontSize: 58, fontWeight: 900, letterSpacing: 10,
//                 color: "#ff1744", textShadow: "0 0 50px #ff174488, 0 0 100px #ff174422",
//                 marginBottom: 8,
//               }}>GAME OVER</div>
//               <div style={{ color: "#ffffff44", fontSize: 12, letterSpacing: 5, marginBottom: 40 }}>
//                 YOUR RACE HAS ENDED
//               </div>
//               <div style={{ display: "flex", gap: 52, marginBottom: 44 }}>
//                 <StatBlock label="SCORE"  value={score.toLocaleString()} color={CYAN} />
//                 <StatBlock label="BEST"   value={highScore.toLocaleString()} color="#ffab40" />
//                 <StatBlock label="DODGED" value={dodged} color="#69f0ae" />
//               </div>
//               <BigButton onClick={startGame}>RESTART</BigButton>
//             </Overlay>
//           )}
//         </div>

//         {/* ─ RIGHT PANEL ─ */}
//         <div style={{
//           width: 200, display: "flex", flexDirection: "column",
//           gap: 16, paddingTop: 4, alignItems: "center",
//         }}>
//           <div style={{
//             background: "#ffffff05", border: "1px solid #ffffff10",
//             borderRadius: 8, padding: "12px 10px 6px",
//             display: "flex", flexDirection: "column", alignItems: "center",
//             width: "100%",
//           }}>
//             <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 4 }}>SPEEDOMETER</div>
//             <Speedometer speed={speed} maxSpeed={400} />
//           </div>

//           <DashCard label="ON ROAD" value={enemies.length} color="#ea80fc" />

//           <div style={{
//             width: "100%", background: "#ffffff05",
//             border: "1px solid #ffffff0d", borderRadius: 6, padding: "12px 14px",
//           }}>
//             <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 8 }}>DIFFICULTY</div>
//             <div style={{ width: "100%", height: 5, background: "#ffffff0c", borderRadius: 3, overflow: "hidden" }}>
//               <div style={{
//                 height: "100%", width: `${Math.min((score / 3000) * 100, 100)}%`,
//                 background: "linear-gradient(90deg, #69f0ae, #ffab40, #ff1744)",
//                 borderRadius: 3, transition: "width 0.5s",
//               }} />
//             </div>
//             <div style={{ color: levelColor, fontSize: 11, marginTop: 7, letterSpacing: 3, textAlign: "right" }}>
//               {level}
//             </div>
//           </div>

//           <div style={{
//             width: "100%", background: "#ffffff03",
//             border: "1px solid #ffffff08", borderRadius: 6,
//             padding: "12px 14px", color: "#ffffff22",
//             fontSize: 11, lineHeight: 1.9, letterSpacing: 1,
//           }}>
//             <div style={{ color: "#ffffff2a", marginBottom: 5, letterSpacing: 3, fontSize: 9 }}>RACE TIP</div>
//             {score < 300
//               ? "Hold SPACE to boost past tight gaps."
//               : score < 1000
//               ? "Boost gives 2.5× score — use it wisely."
//               : score < 2000
//               ? "Boosting slows enemies relative to you."
//               : "Max throttle. Survive or burn."}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Shared UI Components ──────────────────────────────────────────────────────

// function DashCard({ label, value, color, large }) {
//   return (
//     <div style={{
//       background: "#ffffff05", border: `1px solid ${color}1a`,
//       borderRadius: 6, padding: "10px 14px", width: "100%",
//     }}>
//       <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 3 }}>{label}</div>
//       <div style={{
//         color, fontWeight: 800, letterSpacing: 2,
//         fontSize: large ? 30 : 20,
//         textShadow: `0 0 12px ${color}55`,
//       }}>
//         {typeof value === "number" ? value.toLocaleString() : value}
//       </div>
//     </div>
//   );
// }

// function StatBlock({ label, value, color }) {
//   return (
//     <div style={{ textAlign: "center" }}>
//       <div style={{ color: "#ffffff33", fontSize: 10, letterSpacing: 3, marginBottom: 5 }}>{label}</div>
//       <div style={{ color, fontSize: 30, fontWeight: 800, textShadow: `0 0 14px ${color}88` }}>{value}</div>
//     </div>
//   );
// }

// function Overlay({ children }) {
//   return (
//     <div style={{
//       position: "absolute", inset: 0,
//       background: "rgba(4,4,16,0.9)", backdropFilter: "blur(6px)",
//       display: "flex", flexDirection: "column",
//       alignItems: "center", justifyContent: "center", zIndex: 20,
//     }}>
//       {children}
//     </div>
//   );
// }

// function BigButton({ onClick, children }) {
//   const [hov, setHov] = useState(false);
//   return (
//     <button
//       onClick={onClick}
//       onMouseEnter={() => setHov(true)}
//       onMouseLeave={() => setHov(false)}
//       style={{
//         padding: "15px 56px", fontSize: 15, fontWeight: 700,
//         letterSpacing: 6, textTransform: "uppercase",
//         background: hov ? "#00e5ff18" : "transparent",
//         color: "#00e5ff", border: "2px solid #00e5ff",
//         borderRadius: 4, cursor: "pointer",
//         boxShadow: hov ? "0 0 40px #00e5ff66, inset 0 0 24px #00e5ff11" : "0 0 18px #00e5ff28",
//         transition: "all 0.18s",
//         fontFamily: "'Courier New', monospace",
//       }}
//     >
//       {children}
//     </button>
//   );
// }

import { useState, useEffect, useRef, useCallback } from "react";

// ─── Game Constants ────────────────────────────────────────────────────────────
const GAME_W       = 800;
const GAME_H       = 720;
const PLAYER_W     = 56;
const PLAYER_H     = 96;
const ENEMY_W      = 56;
const ENEMY_H      = 96;
const LANE_COUNT   = 6;
const LANE_W       = GAME_W / LANE_COUNT;
const ROAD_STRIPE_H   = 80;
const ROAD_STRIPE_GAP = 50;
const SHOULDER_W   = 30;

const INITIAL_STRIPES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  y: i * (ROAD_STRIPE_H + ROAD_STRIPE_GAP),
}));

// ─── Web Audio Engine ──────────────────────────────────────────────────────────
// All sounds synthesised procedurally — no audio files needed.
function createAudioEngine() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();

  // Master gain
  const master = ctx.createGain();
  master.gain.value = 0.7;
  master.connect(ctx.destination);

  // ── Engine hum: two detuned sawtooth oscillators through a lowpass filter ──
  const engineGain = ctx.createGain();
  engineGain.gain.value = 0;
  engineGain.connect(master);

  const lpf = ctx.createBiquadFilter();
  lpf.type = "lowpass";
  lpf.frequency.value = 400;
  lpf.connect(engineGain);

  const osc1 = ctx.createOscillator();
  osc1.type = "sawtooth";
  osc1.frequency.value = 55;
  osc1.connect(lpf);
  osc1.start();

  const osc2 = ctx.createOscillator();
  osc2.type = "sawtooth";
  osc2.frequency.value = 58; // slight detune for growl
  osc2.connect(lpf);
  osc2.start();

  // ── Boost sound: filtered noise burst ──────────────────────────────────────
  function playBoost() {
    const bufSize = ctx.sampleRate * 0.35;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hpf = ctx.createBiquadFilter();
    hpf.type = "bandpass";
    hpf.frequency.value = 800;
    hpf.Q.value = 0.5;

    const boostGain = ctx.createGain();
    boostGain.gain.setValueAtTime(0.55, ctx.currentTime);
    boostGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

    src.connect(hpf);
    hpf.connect(boostGain);
    boostGain.connect(master);
    src.start();
    src.stop(ctx.currentTime + 0.35);
  }

  // ── Turbo whoosh: pitch-swept sine ─────────────────────────────────────────
  function playTurboWhoosh() {
    const whooshOsc = ctx.createOscillator();
    whooshOsc.type = "sine";
    whooshOsc.frequency.setValueAtTime(120, ctx.currentTime);
    whooshOsc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.18);
    whooshOsc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.45);

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0.4, ctx.currentTime);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

    whooshOsc.connect(whooshGain);
    whooshGain.connect(master);
    whooshOsc.start();
    whooshOsc.stop(ctx.currentTime + 0.5);
  }

  // ── Crash explosion: layered noise + low thud ──────────────────────────────
  function playCrash() {
    // Low thud
    const thudOsc = ctx.createOscillator();
    thudOsc.type = "sine";
    thudOsc.frequency.setValueAtTime(120, ctx.currentTime);
    thudOsc.frequency.exponentialRampToValueAtTime(20, ctx.currentTime + 0.4);
    const thudGain = ctx.createGain();
    thudGain.gain.setValueAtTime(1.0, ctx.currentTime);
    thudGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    thudOsc.connect(thudGain);
    thudGain.connect(master);
    thudOsc.start();
    thudOsc.stop(ctx.currentTime + 0.4);

    // Noise burst
    const bufSize = ctx.sampleRate * 0.6;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1);
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = buf;
    const noiseLpf = ctx.createBiquadFilter();
    noiseLpf.type = "lowpass";
    noiseLpf.frequency.value = 1200;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.8, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    noiseSrc.connect(noiseLpf);
    noiseLpf.connect(noiseGain);
    noiseGain.connect(master);
    noiseSrc.start();
    noiseSrc.stop(ctx.currentTime + 0.6);
  }

  // ── Near-miss whistle: quick pitch slide ───────────────────────────────────
  function playNearMiss() {
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(800, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.2);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
    o.connect(g); g.connect(master);
    o.start(); o.stop(ctx.currentTime + 0.2);
  }

  // ── Score tick: short blip ─────────────────────────────────────────────────
  function playTick() {
    const o = ctx.createOscillator();
    o.type = "square";
    o.frequency.value = 1200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.07, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    o.connect(g); g.connect(master);
    o.start(); o.stop(ctx.currentTime + 0.05);
  }

  // ── Fade engine in/out ─────────────────────────────────────────────────────
  function engineStart() {
    ctx.resume();
    engineGain.gain.cancelScheduledValues(ctx.currentTime);
    engineGain.gain.setValueAtTime(engineGain.gain.value, ctx.currentTime);
    engineGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.6);
  }

  function engineStop() {
    engineGain.gain.cancelScheduledValues(ctx.currentTime);
    engineGain.gain.setValueAtTime(engineGain.gain.value, ctx.currentTime);
    engineGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
  }

  // ── Update engine pitch based on game speed ────────────────────────────────
  function setEngineSpeed(normalised) { // 0–1
    const freq = 50 + normalised * 120;
    osc1.frequency.setTargetAtTime(freq, ctx.currentTime, 0.15);
    osc2.frequency.setTargetAtTime(freq * 1.055, ctx.currentTime, 0.15);
    lpf.frequency.setTargetAtTime(300 + normalised * 600, ctx.currentTime, 0.15);
  }

  function resume() { ctx.resume(); }

  return { engineStart, engineStop, setEngineSpeed, playBoost, playTurboWhoosh, playCrash, playNearMiss, playTick, resume };
}

// ─── Flame Particle ───────────────────────────────────────────────────────────
// The player car faces DOWN the road — front is at the bottom, boot (exhaust)
// is at the TOP of the car's screen rect. So flames shoot UPWARD from playerY.
// Each flame's x is absolute (road-space), y is an offset from the boot tip.
let _fid = 0;
function spawnFlameParticle(px, py) {
  // Two exhaust pipes inside the car body: left pipe ~x+13, right pipe ~x+37
  const pipeLocalX = Math.random() < 0.5 ? 13 : 37;
  return {
    id: ++_fid,
    // Absolute road-space X, centred on the pipe with a tiny wobble
    x: px + pipeLocalX + (Math.random() - 0.5) * 7,
    // Start right at the boot tip (top edge of car = playerY)
    y: py,
    vx: (Math.random() - 0.5) * 50,
    // Shoots UPWARD (negative y = toward top of screen = behind the car)
    vy: -(120 + Math.random() * 180),
    life: 1,
    maxLife: 0.28 + Math.random() * 0.22,
    size: 10 + Math.random() * 14,
  };
}

// Flame colour interpolation: white core → orange → red → transparent
function flameColor(t) { // t = 0 (fresh) → 1 (dead)
  if (t < 0.2)  return `rgba(255,255,220,${1 - t * 2})`;
  if (t < 0.5)  return `rgba(255,160,20,${1 - t})`;
  if (t < 0.8)  return `rgba(255,60,0,${(1 - t) * 1.5})`;
  return `rgba(80,0,0,${(1 - t) * 0.8})`;
}

// ─── Player Car SVG ────────────────────────────────────────────────────────────
function PlayerCarSVG({ boosting }) {
  return (
    <svg width={PLAYER_W} height={PLAYER_H} viewBox="0 0 56 96">
      <rect x="6"  y="14" width="44" height="68" rx="8" fill="#004d60" />
      <rect x="5"  y="12" width="46" height="68" rx="8" fill={boosting ? "#40ffff" : "#00e5ff"} />
      <rect x="11" y="5"  width="34" height="34" rx="7" fill={boosting ? "#00ddf5" : "#00b8d4"} />
      <rect x="14" y="7"  width="28" height="20" rx="4" fill="#e0f7fa" opacity="0.9" />
      <rect x="14" y="44" width="28" height="14" rx="3" fill="#e0f7fa" opacity="0.55" />
      <rect x="20" y="30" width="16" height="6"  rx="2" fill="#00acc1" opacity="0.6" />
      <rect x="-1" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="-1" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="1"  y="20" width="4"  height="4"  rx="2" fill="#455a64" />
      <rect x="1"  y="60" width="4"  height="4"  rx="2" fill="#455a64" />
      <rect x="46" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="46" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="51" y="20" width="4"  height="4"  rx="2" fill="#455a64" />
      <rect x="51" y="60" width="4"  height="4"  rx="2" fill="#455a64" />
      <rect x="9"  y="78" width="14" height="9"  rx="3" fill={boosting ? "#fffaaa" : "#fffde7"} />
      <rect x="33" y="78" width="14" height="9"  rx="3" fill={boosting ? "#fffaaa" : "#fffde7"} />
      <rect x="9"  y="85" width="14" height="4"  rx="2" fill="#fff9c4" opacity="0.7" />
      <rect x="33" y="85" width="14" height="4"  rx="2" fill="#fff9c4" opacity="0.7" />
      <rect x="9"  y="4"  width="12" height="7"  rx="2" fill={boosting ? "#ff6090" : "#ff1744"} />
      <rect x="35" y="4"  width="12" height="7"  rx="2" fill={boosting ? "#ff6090" : "#ff1744"} />
      <rect x="25" y="14" width="6"  height="62" rx="3" fill="#00acc1" opacity="0.35" />
    </svg>
  );
}

// ─── Enemy Car ─────────────────────────────────────────────────────────────────
const ENEMY_PALETTES = [
  { body:"#ff5252", roof:"#b71c1c", glass:"#ffcdd2" },
  { body:"#ffab40", roof:"#e65100", glass:"#fff3e0" },
  { body:"#69f0ae", roof:"#2e7d32", glass:"#e8f5e9" },
  { body:"#ea80fc", roof:"#6a1b9a", glass:"#f3e5f5" },
  { body:"#ff6d00", roof:"#bf360c", glass:"#fbe9e7" },
  { body:"#40c4ff", roof:"#01579b", glass:"#e1f5fe" },
  { body:"#f9a825", roof:"#f57f17", glass:"#fffde7" },
  { body:"#ec407a", roof:"#880e4f", glass:"#fce4ec" },
];

function EnemyCarSVG({ colorIdx = 0 }) {
  const p = ENEMY_PALETTES[colorIdx % ENEMY_PALETTES.length];
  return (
    <svg width={ENEMY_W} height={ENEMY_H} viewBox="0 0 56 96">
      <rect x="6"  y="14" width="44" height="68" rx="8" fill={p.roof} opacity="0.5" />
      <rect x="5"  y="12" width="46" height="68" rx="8" fill={p.body} />
      <rect x="11" y="5"  width="34" height="34" rx="7" fill={p.roof} />
      <rect x="14" y="7"  width="28" height="20" rx="4" fill={p.glass} opacity="0.75" />
      <rect x="14" y="44" width="28" height="14" rx="3" fill={p.glass} opacity="0.45" />
      <rect x="20" y="30" width="16" height="6"  rx="2" fill={p.roof}  opacity="0.5" />
      <rect x="-1" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="-1" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="1"  y="20" width="4"  height="4"  rx="2" fill="#37474f" />
      <rect x="1"  y="60" width="4"  height="4"  rx="2" fill="#37474f" />
      <rect x="46" y="18" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="46" y="58" width="11" height="20" rx="4" fill="#1a1a2e" />
      <rect x="51" y="20" width="4"  height="4"  rx="2" fill="#37474f" />
      <rect x="51" y="60" width="4"  height="4"  rx="2" fill="#37474f" />
      <rect x="9"  y="4"  width="14" height="9"  rx="3" fill="#fffde7" />
      <rect x="33" y="4"  width="14" height="9"  rx="3" fill="#fffde7" />
      <rect x="9"  y="79" width="12" height="7"  rx="2" fill="#ff1744" />
      <rect x="35" y="79" width="12" height="7"  rx="2" fill="#ff1744" />
      <rect x="25" y="14" width="6"  height="62" rx="3" fill={p.roof}  opacity="0.25" />
    </svg>
  );
}

// ─── Speedometer SVG ──────────────────────────────────────────────────────────
function Speedometer({ speed, maxSpeed }) {
  const pct = Math.min(speed / maxSpeed, 1);
  const angle = -135 + pct * 270;
  const cx = 70, cy = 70, r = 54;
  const rad = (angle * Math.PI) / 180;
  const nx = cx + r * 0.72 * Math.cos(rad);
  const ny = cy + r * 0.72 * Math.sin(rad);
  const ticks = Array.from({ length: 13 }, (_, i) => {
    const a = ((-135 + i * (270 / 12)) * Math.PI) / 180;
    const inner = i % 3 === 0 ? 42 : 47;
    return { x1: cx + inner * Math.cos(a), y1: cy + inner * Math.sin(a),
             x2: cx + 54 * Math.cos(a),   y2: cy + 54 * Math.sin(a), major: i % 3 === 0 };
  });
  const arcColor = pct > 0.8 ? "#ff1744" : pct > 0.5 ? "#ffab40" : "#00e5ff";
  const circumference = 2 * Math.PI * r;
  const arcLen = pct * (270 / 360) * circumference;
  return (
    <svg width={140} height={140} viewBox="0 0 140 140">
      <circle cx={cx} cy={cy} r={64} fill="#0a0a18" stroke="#00e5ff22" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={58} fill="none" stroke="#ffffff08" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={r}  fill="none"
        stroke={arcColor} strokeWidth="4"
        strokeDasharray={`${arcLen} ${circumference}`}
        style={{ transform: "rotate(-135deg)", transformOrigin: `${cx}px ${cy}px` }}
        opacity="0.85"
      />
      {ticks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
          stroke={t.major ? "#ffffff55" : "#ffffff1a"}
          strokeWidth={t.major ? 2 : 1}
        />
      ))}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill="#00e5ff" />
      <circle cx={cx} cy={cy} r={3} fill="#fff" />
      <text x={cx} y={cy + 22} textAnchor="middle" fill="#ffffff88" fontSize="10" fontFamily="'Courier New', monospace">
        {Math.round(speed)} km/h
      </text>
      <text x={cx} y={cy - 20} textAnchor="middle" fill="#ffffff33" fontSize="8" fontFamily="'Courier New', monospace" letterSpacing="2">
        SPEED
      </text>
    </svg>
  );
}

// ─── Helpers ───────────────────────────────────────────────────────────────────
let _eid = 0;
function spawnEnemy(score) {
  const lane  = Math.floor(Math.random() * LANE_COUNT);
  const x     = SHOULDER_W + lane * LANE_W + (LANE_W - ENEMY_W) / 2;
  const base  = 200 + score * 0.35;
  const speed = base + Math.random() * 80;
  return { id: ++_eid, x, y: -ENEMY_H - Math.random() * 60, speed, colorIdx: Math.floor(Math.random() * ENEMY_PALETTES.length) };
}

function collides(ax, ay, aw, ah, bx, by, bw, bh, m = 8) {
  return ax + m < bx + bw - m && ax + aw - m > bx + m &&
         ay + m < by + bh - m && ay + ah - m > by + m;
}

function spawnCrashParticles(x, y) {
  return Array.from({ length: 24 }, (_, i) => ({
    id: i, x: x + Math.random() * PLAYER_W, y: y + Math.random() * PLAYER_H,
    vx: (Math.random() - 0.5) * 520, vy: (Math.random() - 0.5) * 520,
    life: 1, size: 4 + Math.random() * 10,
    color: ["#ff1744","#ffab40","#00e5ff","#ffffff","#ff6d00"][Math.floor(Math.random() * 5)],
  }));
}

// ─── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [gameState, setGameState]   = useState("idle");
  const [renderTick, setRenderTick] = useState(0);

  // Game data refs
  const rafRef          = useRef(null);
  const lastTimeRef     = useRef(null);
  const playerXRef      = useRef(GAME_W / 2 - PLAYER_W / 2);
  const enemiesRef      = useRef([]);
  const scoreRef        = useRef(0);
  const keysRef         = useRef({});
  const stripesRef      = useRef(INITIAL_STRIPES.map(s => ({ ...s })));
  const nextSpawnRef    = useRef(1.0);
  const crashPartsRef   = useRef([]);
  const speedRef        = useRef(80);
  const highScoreRef    = useRef(0);
  const dodgedRef       = useRef(0);

  // Boost / flame refs
  const boostingRef     = useRef(false);   // is Space currently held?
  const flamePartsRef   = useRef([]);      // active flame particles
  const flameTimerRef   = useRef(0);       // time until next flame particle spawn
  const boostSoundCdRef = useRef(0);       // cooldown so boost sound doesn't spam

  // Tick counter for milestone sounds (every 500 pts)
  const lastTickRef     = useRef(0);

  // Audio engine (created lazily on first interaction)
  const audioRef = useRef(null);
  function getAudio() {
    if (!audioRef.current) audioRef.current = createAudioEngine();
    return audioRef.current;
  }

  // ── Key tracking ────────────────────────────────────────────────────────────
  useEffect(() => {
    const dn = (e) => {
      if (keysRef.current[e.key]) return; // already down
      keysRef.current[e.key] = true;

      // Space pressed → trigger boost sound + whoosh
      if (e.key === " " && boostSoundCdRef.current <= 0) {
        try {
          const au = getAudio();
          au.resume();
          au.playBoost();
          au.playTurboWhoosh();
          boostSoundCdRef.current = 0.5; // 500ms cooldown
        } catch (_) {}
      }
    };
    const up = (e) => { keysRef.current[e.key] = false; };
    window.addEventListener("keydown", dn);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", dn); window.removeEventListener("keyup", up); };
  }, []);

  // ── Game Loop ────────────────────────────────────────────────────────────────
  const gameLoop = useCallback((ts) => {
    if (lastTimeRef.current === null) lastTimeRef.current = ts;
    // Delta time: seconds since last frame, capped to avoid spiral-of-death
    const dt = Math.min((ts - lastTimeRef.current) / 1000, 0.1);
    lastTimeRef.current = ts;

    const score = scoreRef.current;
    const audio = audioRef.current;

    // ── Boost: Space key ──────────────────────────────────────────────────────
    const isBoosting = !!keysRef.current[" "];
    boostingRef.current = isBoosting;
    if (boostSoundCdRef.current > 0) boostSoundCdRef.current -= dt;

    // ── Player movement ───────────────────────────────────────────────────────
    // Boost adds +60% speed when Space is held
    const PSPEED = isBoosting ? 640 : 400;
    if (keysRef.current["ArrowLeft"])
      playerXRef.current = Math.max(SHOULDER_W, playerXRef.current - PSPEED * dt);
    if (keysRef.current["ArrowRight"])
      playerXRef.current = Math.min(GAME_W - SHOULDER_W - PLAYER_W, playerXRef.current + PSPEED * dt);

    // ── Speedometer ───────────────────────────────────────────────────────────
    const targetSpeed = (isBoosting ? 320 : 80) + score * 0.15;
    speedRef.current += (targetSpeed - speedRef.current) * dt * 3;
    if (audio) audio.setEngineSpeed(Math.min(speedRef.current / 350, 1));

    // ── Road stripes ──────────────────────────────────────────────────────────
    // When boosting, road scrolls faster to sell the speed sensation
    const scrollSpeed = (isBoosting ? 900 : 420) + score * 0.4;
    stripesRef.current = stripesRef.current.map(s => {
      let y = s.y + scrollSpeed * dt;
      if (y > GAME_H) y -= (ROAD_STRIPE_H + ROAD_STRIPE_GAP) * stripesRef.current.length;
      return { ...s, y };
    });

    // ── Enemy spawning (time-based, not setInterval) ───────────────────────
    const spawnInterval = Math.max(0.35, 2.0 - score * 0.0025);
    nextSpawnRef.current -= dt;
    if (nextSpawnRef.current <= 0) {
      enemiesRef.current.push(spawnEnemy(score));
      nextSpawnRef.current = spawnInterval + Math.random() * 0.3;
    }

    // ── Move enemies + cull off-screen ────────────────────────────────────────
    // When boosting, enemies appear to move slower (relative motion illusion)
    const enemySpeedMult = isBoosting ? 0.5 : 1.0;
    enemiesRef.current = enemiesRef.current
      .map(e => ({ ...e, y: e.y + e.speed * enemySpeedMult * dt }))
      .filter(e => {
        if (e.y > GAME_H + ENEMY_H) { dodgedRef.current++; return false; }
        return true;
      });

    // ── Score ─────────────────────────────────────────────────────────────────
    const scoreMult = isBoosting ? 2.5 : 1.0; // bonus score while boosting
    scoreRef.current += dt * (40 + score * 0.06) * scoreMult;

    // Milestone tick sound every 500 pts
    const milestone = Math.floor(scoreRef.current / 500);
    if (milestone > lastTickRef.current && audio) {
      audio.playTick();
      lastTickRef.current = milestone;
    }

    // ── Collision detection (AABB) ────────────────────────────────────────────
    const px = playerXRef.current;
    const py = GAME_H - PLAYER_H - 14;
    const hit = enemiesRef.current.find(e =>
      collides(px, py, PLAYER_W, PLAYER_H, e.x, e.y, ENEMY_W, ENEMY_H)
    );

    if (hit) {
      if (audio) { audio.engineStop(); audio.playCrash(); }
      crashPartsRef.current = spawnCrashParticles(px, py);
      flamePartsRef.current = [];
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      if (Math.floor(scoreRef.current) > highScoreRef.current)
        highScoreRef.current = Math.floor(scoreRef.current);
      setGameState("over");
      setRenderTick(t => t + 1);
      return;
    }

    // ── Flame particles (Space boost) ─────────────────────────────────────────
    // Boot = top edge of the car on screen = playerY (car drives downward)
    const bootY = GAME_H - PLAYER_H - 14; // same as playerY
    if (isBoosting) {
      flameTimerRef.current -= dt;
      // ~40 particles/sec — two pipes, double burst each tick
      if (flameTimerRef.current <= 0) {
        for (let i = 0; i < 3; i++) flamePartsRef.current.push(spawnFlameParticle(px, bootY));
        flameTimerRef.current = 0.025;
      }
    }

    // Animate flame particles — absolute positions, velocity in px/sec
    flamePartsRef.current = flamePartsRef.current
      .map(p => ({
        ...p,
        x: p.x + p.vx * dt,
        y: p.y + p.vy * dt,       // vy is negative → moves upward (behind car)
        life: p.life - dt / p.maxLife,
        size: p.size * 0.97,
      }))
      .filter(p => p.life > 0);

    // ── Crash particle physics ────────────────────────────────────────────────
    crashPartsRef.current = crashPartsRef.current
      .map(p => ({ ...p, x: p.x + p.vx * dt, y: p.y + p.vy * dt, life: p.life - dt * 1.8 }))
      .filter(p => p.life > 0);

    // Trigger React re-render for this frame
    setRenderTick(t => t + 1);
    rafRef.current = requestAnimationFrame(gameLoop);
  }, []);

  // ── Start / Restart ──────────────────────────────────────────────────────────
  const startGame = useCallback(() => {
    playerXRef.current   = GAME_W / 2 - PLAYER_W / 2;
    enemiesRef.current   = [];
    scoreRef.current     = 0;
    lastTimeRef.current  = null;
    keysRef.current      = {};
    nextSpawnRef.current = 1.0;
    stripesRef.current   = INITIAL_STRIPES.map(s => ({ ...s }));
    crashPartsRef.current = [];
    flamePartsRef.current = [];
    flameTimerRef.current = 0;
    boostingRef.current  = false;
    speedRef.current     = 80;
    dodgedRef.current    = 0;
    lastTickRef.current  = 0;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    try { getAudio().engineStart(); } catch (_) {}
    setGameState("playing");
    setTimeout(() => { rafRef.current = requestAnimationFrame(gameLoop); }, 0);
  }, [gameLoop]);

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  // ── Render ───────────────────────────────────────────────────────────────────
  const score      = Math.floor(scoreRef.current);
  const enemies    = enemiesRef.current;
  const stripes    = stripesRef.current;
  const playerX    = playerXRef.current;
  const playerY    = GAME_H - PLAYER_H - 14;
  const crashParts = crashPartsRef.current;
  const flameParts = flamePartsRef.current;
  const speed      = speedRef.current;
  const dodged     = dodgedRef.current;
  const highScore  = highScoreRef.current;
  const boosting   = boostingRef.current;

  const level      = score < 500 ? "ROOKIE" : score < 1500 ? "RACER" : score < 3000 ? "PRO" : "LEGEND";
  const levelColor = score < 500 ? "#69f0ae" : score < 1500 ? "#ffab40" : score < 3000 ? "#ff7043" : "#ff1744";
  const CYAN = "#00e5ff";

  return (
    <div style={{
      width: "100vw", minHeight: "100vh",
      background: "#07070f",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Courier New', Courier, monospace",
      overflow: "hidden",
    }}>
      {/* Ambient glow — intensifies when boosting */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        transition: "background 0.15s",
        background: boosting
          ? "radial-gradient(ellipse 70% 60% at 50% 50%, #ff660018 0%, transparent 70%)"
          : "radial-gradient(ellipse 70% 60% at 50% 50%, #00e5ff07 0%, transparent 70%)",
      }} />

      <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>

        {/* ─ LEFT PANEL ─ */}
        <div style={{ width: 220, display: "flex", flexDirection: "column", gap: 16, paddingTop: 4 }}>
          <div style={{
            color: CYAN, fontSize: 28, fontWeight: 900, letterSpacing: 7,
            textTransform: "uppercase", textShadow: `0 0 28px ${CYAN}88`,
            lineHeight: 1.1, marginBottom: 4,
          }}>
            TURBO<br />
            <span style={{ color: "#ffffff33", fontSize: 11, letterSpacing: 8, fontWeight: 400 }}>DASH v2</span>
          </div>

          <DashCard label="SCORE"  value={score.toLocaleString()}      color={CYAN}      large />
          <DashCard label="BEST"   value={highScore.toLocaleString()}   color="#ffab40" />
          <DashCard label="DODGED" value={dodged}                       color="#69f0ae" />

          <div style={{
            padding: "10px 14px", background: "#ffffff05",
            border: `1px solid ${levelColor}33`, borderRadius: 6,
          }}>
            <div style={{ color: "#ffffff33", fontSize: 9, letterSpacing: 3, marginBottom: 4 }}>RANK</div>
            <div style={{ color: levelColor, fontSize: 20, fontWeight: 900, letterSpacing: 5,
              textShadow: `0 0 14px ${levelColor}88` }}>{level}</div>
          </div>

          {/* Controls card — now includes SPACE */}
          <div style={{
            padding: "12px 14px", background: "#ffffff04",
            border: "1px solid #ffffff0d", borderRadius: 6,
            color: "#ffffff33", fontSize: 11, lineHeight: 2.1, letterSpacing: 1,
          }}>
            <div style={{ color: "#ffffff44", marginBottom: 4, letterSpacing: 3, fontSize: 9 }}>CONTROLS</div>
            <div>← / → &nbsp; STEER</div>
            <div style={{ color: boosting ? "#ff9900cc" : "#ff990066" }}>
              SPACE &nbsp; 🔥 BOOST
            </div>
            <div style={{ marginTop: 4, color: "#ffffff1a", fontSize: 10 }}>Avoid all enemy cars</div>
          </div>
        </div>

        {/* ─ ROAD ─ */}
        <div style={{
          position: "relative",
          width: GAME_W + SHOULDER_W * 2,
          height: GAME_H,
          overflow: "hidden",
          borderRadius: 10,
          border: `1.5px solid ${boosting ? "#ff660055" : CYAN + "2a"}`,
          boxShadow: boosting
            ? "0 0 80px #ff660022, 0 0 160px #00000090, inset 0 0 80px #00000055"
            : `0 0 70px ${CYAN}14, 0 0 140px #00000090, inset 0 0 80px #00000055`,
          flexShrink: 0,
          transition: "border-color 0.15s, box-shadow 0.15s",
        }}>
          {/* Asphalt */}
          <div style={{
            position: "absolute", inset: 0,
            background: "repeating-linear-gradient(180deg, #0f0f1e 0px, #121228 3px, #0f0f1e 6px)",
          }} />

          {/* Grass verges */}
          <div style={{ position: "absolute", left: 0, top: 0, width: SHOULDER_W, height: "100%",
            background: "linear-gradient(90deg, #081208, #0c1c0c)", borderRight: "2px solid #ffffff14" }} />
          <div style={{ position: "absolute", right: 0, top: 0, width: SHOULDER_W, height: "100%",
            background: "linear-gradient(270deg, #081208, #0c1c0c)", borderLeft: "2px solid #ffffff14" }} />

          {/* Curbs */}
          <div style={{ position: "absolute", left: SHOULDER_W - 9, top: 0, width: 9, height: "100%",
            background: "repeating-linear-gradient(180deg,#c62828 0,#c62828 26px,#f5f5f5 26px,#f5f5f5 52px)", opacity: 0.85 }} />
          <div style={{ position: "absolute", right: SHOULDER_W - 9, top: 0, width: 9, height: "100%",
            background: "repeating-linear-gradient(180deg,#c62828 0,#c62828 26px,#f5f5f5 26px,#f5f5f5 52px)", opacity: 0.85 }} />

          {/* Lane dashes */}
          {Array.from({ length: LANE_COUNT - 1 }, (_, lane) =>
            stripes.map(s => (
              <div key={`${lane}-${s.id}`} style={{
                position: "absolute",
                left: SHOULDER_W + (lane + 1) * LANE_W - 2,
                top: s.y, width: 3, height: ROAD_STRIPE_H,
                background: "#ffffff12", borderRadius: 2,
              }} />
            ))
          )}

          {/* Shoulder speed lines */}
          {stripes.map(s => (
            <div key={`sl-${s.id}`} style={{
              position: "absolute", left: SHOULDER_W / 2 - 1, top: s.y,
              width: 2, height: ROAD_STRIPE_H * 0.5, background: "#00ff001a", borderRadius: 1 }} />
          ))}
          {stripes.map(s => (
            <div key={`sr-${s.id}`} style={{
              position: "absolute", right: SHOULDER_W / 2 - 1, top: s.y,
              width: 2, height: ROAD_STRIPE_H * 0.5, background: "#00ff001a", borderRadius: 1 }} />
          ))}

          {/* Enemy cars */}
          {enemies.map(e => (
            <div key={e.id} style={{
              position: "absolute", left: e.x, top: e.y,
              width: ENEMY_W, height: ENEMY_H,
              filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.7))",
            }}>
              <EnemyCarSVG colorIdx={e.colorIdx} />
            </div>
          ))}

          {/* ── FLAME PARTICLES — shoot upward from boot (top edge of car) ── */}
          {flameParts.map(p => {
            const t = 1 - p.life; // 0 = freshly spawned, 1 = about to die
            const sz = p.size * (1 - t * 0.6);
            return (
              <div key={p.id} style={{
                position: "absolute",
                // p.x and p.y are already in absolute road-space coords
                left: p.x - sz / 2,
                top:  p.y - sz / 2,
                width:  sz,
                height: sz * 1.4, // taller than wide — teardrop flame shape
                borderRadius: "50% 50% 40% 40%",
                background: flameColor(t),
                filter: `blur(${1.5 + t * 5}px)`,
                opacity: Math.max(0, p.life * 1.2),
                pointerEvents: "none",
                mixBlendMode: "screen",
              }} />
            );
          })}

          {/* Player car */}
          {(gameState === "playing" || gameState === "over") && (
            <div style={{
              position: "absolute", left: playerX, top: playerY,
              width: PLAYER_W, height: PLAYER_H,
              filter: boosting
                ? `drop-shadow(0 0 22px #ff8800ee) drop-shadow(0 0 40px #ff440099)`
                : `drop-shadow(0 0 16px ${CYAN}cc) drop-shadow(0 8px 20px rgba(0,0,0,0.8))`,
              transition: "filter 0.1s",
            }}>
              <PlayerCarSVG boosting={boosting} />
            </div>
          )}

          {/* Crash particles */}
          {crashParts.map(p => (
            <div key={p.id} style={{
              position: "absolute", left: p.x, top: p.y,
              width: p.size, height: p.size, borderRadius: "50%",
              background: p.color, opacity: p.life,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              pointerEvents: "none",
            }} />
          ))}

          {/* Boost speed lines overlay */}
          {boosting && (
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: "repeating-linear-gradient(180deg, transparent 0px, transparent 18px, rgba(255,120,0,0.03) 18px, rgba(255,120,0,0.03) 20px)",
              animation: "none",
            }} />
          )}

          {/* Score HUD */}
          {gameState === "playing" && (
            <div style={{
              position: "absolute", top: 16, left: "50%",
              transform: "translateX(-50%)",
              color: boosting ? "#ffcc44" : "#fff",
              fontSize: 24, fontWeight: 700,
              letterSpacing: 5,
              textShadow: boosting ? "0 0 16px #ff8800" : `0 0 16px ${CYAN}`,
              background: "#00000075", padding: "6px 24px",
              borderRadius: 28, border: `1px solid ${boosting ? "#ff880044" : CYAN + "30"}`,
              whiteSpace: "nowrap", zIndex: 10,
              transition: "color 0.1s, border-color 0.1s",
            }}>
              {boosting ? "⚡ " : ""}{score.toLocaleString()}{boosting ? " ×2.5" : ""}
            </div>
          )}

          {/* Boost indicator bar */}
          {gameState === "playing" && (
            <div style={{
              position: "absolute", bottom: 14, left: "50%",
              transform: "translateX(-50%)",
              display: "flex", alignItems: "center", gap: 10,
              background: "#00000070", padding: "5px 16px",
              borderRadius: 20, border: "1px solid #ffffff15", zIndex: 10,
            }}>
              <span style={{ color: "#ffffff44", fontSize: 10, letterSpacing: 3 }}>BOOST</span>
              <div style={{ width: 80, height: 4, background: "#ffffff15", borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 2,
                  width: boosting ? "100%" : "0%",
                  background: "linear-gradient(90deg, #ff6600, #ffcc00)",
                  transition: boosting ? "none" : "width 0.3s",
                  boxShadow: boosting ? "0 0 8px #ff660088" : "none",
                }} />
              </div>
              <span style={{ fontSize: 14 }}>{boosting ? "🔥" : "·"}</span>
            </div>
          )}

          {/* ─ IDLE OVERLAY ─ */}
          {gameState === "idle" && (
            <Overlay>
              <div style={{
                fontSize: 72, fontWeight: 900, letterSpacing: 12,
                color: CYAN, textShadow: `0 0 50px ${CYAN}, 0 0 100px ${CYAN}44`,
                marginBottom: 6,
              }}>TURBO</div>
              <div style={{ fontSize: 18, letterSpacing: 18, color: "#ffffff44", marginBottom: 12 }}>DASH</div>
              <div style={{ color: "#ff9900aa", fontSize: 12, letterSpacing: 4, marginBottom: 44 }}>
                HOLD SPACE FOR 🔥 BOOST
              </div>
              <BigButton onClick={startGame}>START ENGINE</BigButton>
              <div style={{ marginTop: 22, color: "#ffffff2a", fontSize: 11, letterSpacing: 4 }}>
                ← → STEER &nbsp;|&nbsp; SPACE BOOST
              </div>
            </Overlay>
          )}

          {/* ─ GAME OVER OVERLAY ─ */}
          {gameState === "over" && (
            <Overlay>
              <div style={{
                fontSize: 58, fontWeight: 900, letterSpacing: 10,
                color: "#ff1744", textShadow: "0 0 50px #ff174488, 0 0 100px #ff174422",
                marginBottom: 8,
              }}>GAME OVER</div>
              <div style={{ color: "#ffffff44", fontSize: 12, letterSpacing: 5, marginBottom: 40 }}>
                YOUR RACE HAS ENDED
              </div>
              <div style={{ display: "flex", gap: 52, marginBottom: 44 }}>
                <StatBlock label="SCORE"  value={score.toLocaleString()} color={CYAN} />
                <StatBlock label="BEST"   value={highScore.toLocaleString()} color="#ffab40" />
                <StatBlock label="DODGED" value={dodged} color="#69f0ae" />
              </div>
              <BigButton onClick={startGame}>RESTART</BigButton>
            </Overlay>
          )}
        </div>

        {/* ─ RIGHT PANEL ─ */}
        <div style={{
          width: 200, display: "flex", flexDirection: "column",
          gap: 16, paddingTop: 4, alignItems: "center",
        }}>
          <div style={{
            background: "#ffffff05", border: "1px solid #ffffff10",
            borderRadius: 8, padding: "12px 10px 6px",
            display: "flex", flexDirection: "column", alignItems: "center",
            width: "100%",
          }}>
            <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 4 }}>SPEEDOMETER</div>
            <Speedometer speed={speed} maxSpeed={400} />
          </div>

          <DashCard label="ON ROAD" value={enemies.length} color="#ea80fc" />

          <div style={{
            width: "100%", background: "#ffffff05",
            border: "1px solid #ffffff0d", borderRadius: 6, padding: "12px 14px",
          }}>
            <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 8 }}>DIFFICULTY</div>
            <div style={{ width: "100%", height: 5, background: "#ffffff0c", borderRadius: 3, overflow: "hidden" }}>
              <div style={{
                height: "100%", width: `${Math.min((score / 3000) * 100, 100)}%`,
                background: "linear-gradient(90deg, #69f0ae, #ffab40, #ff1744)",
                borderRadius: 3, transition: "width 0.5s",
              }} />
            </div>
            <div style={{ color: levelColor, fontSize: 11, marginTop: 7, letterSpacing: 3, textAlign: "right" }}>
              {level}
            </div>
          </div>

          <div style={{
            width: "100%", background: "#ffffff03",
            border: "1px solid #ffffff08", borderRadius: 6,
            padding: "12px 14px", color: "#ffffff22",
            fontSize: 11, lineHeight: 1.9, letterSpacing: 1,
          }}>
            <div style={{ color: "#ffffff2a", marginBottom: 5, letterSpacing: 3, fontSize: 9 }}>RACE TIP</div>
            {score < 300
              ? "Hold SPACE to boost past tight gaps."
              : score < 1000
              ? "Boost gives 2.5× score — use it wisely."
              : score < 2000
              ? "Boosting slows enemies relative to you."
              : "Max throttle. Survive or burn."}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Shared UI Components ──────────────────────────────────────────────────────

function DashCard({ label, value, color, large }) {
  return (
    <div style={{
      background: "#ffffff05", border: `1px solid ${color}1a`,
      borderRadius: 6, padding: "10px 14px", width: "100%",
    }}>
      <div style={{ color: "#ffffff2a", fontSize: 9, letterSpacing: 3, marginBottom: 3 }}>{label}</div>
      <div style={{
        color, fontWeight: 800, letterSpacing: 2,
        fontSize: large ? 30 : 20,
        textShadow: `0 0 12px ${color}55`,
      }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>
    </div>
  );
}

function StatBlock({ label, value, color }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ color: "#ffffff33", fontSize: 10, letterSpacing: 3, marginBottom: 5 }}>{label}</div>
      <div style={{ color, fontSize: 30, fontWeight: 800, textShadow: `0 0 14px ${color}88` }}>{value}</div>
    </div>
  );
}

function Overlay({ children }) {
  return (
    <div style={{
      position: "absolute", inset: 0,
      background: "rgba(4,4,16,0.9)", backdropFilter: "blur(6px)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", zIndex: 20,
    }}>
      {children}
    </div>
  );
}

function BigButton({ onClick, children }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "15px 56px", fontSize: 15, fontWeight: 700,
        letterSpacing: 6, textTransform: "uppercase",
        background: hov ? "#00e5ff18" : "transparent",
        color: "#00e5ff", border: "2px solid #00e5ff",
        borderRadius: 4, cursor: "pointer",
        boxShadow: hov ? "0 0 40px #00e5ff66, inset 0 0 24px #00e5ff11" : "0 0 18px #00e5ff28",
        transition: "all 0.18s",
        fontFamily: "'Courier New', monospace",
      }}
    >
      {children}
    </button>
  );
}














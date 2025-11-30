"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";

/* ───────── Utils ───────── */
const rnd = (min, max) => Math.random() * (max - min) + min;
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/* ───────── Bloques “code typing” (web + bot) ───────── */
const FRONTEND_BLOCKS = [
  [
    "<!doctype html>",
    "<html lang=\"es\">",
    "  <head>",
    "    <meta charset=\"UTF-8\" />",
    "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />",
    "    <title>Landing + Asistente Virtual</title>",
    "    <link rel=\"stylesheet\" href=\"/styles.css\" />",
    "  </head>",
    "  <body>",
    "    <div id=\"app\"></div>",
    "    <script type=\"module\" src=\"/main.jsx\"></script>",
    "  </body>",
    "</html>",
  ],
  [
    "// main.jsx",
    "import React from 'react'",
    "import { createRoot } from 'react-dom/client'",
    "import App from './App.jsx'",
    "createRoot(document.getElementById('app')).render(<App />)",
  ],
  [
    "// App.jsx",
    "import React from 'react'",
    "import ChatWidget from './components/ChatWidget.jsx'",
    "export default function App(){",
    "  return (",
    "    <main>",
    "      <header className=\"hero\">",
    "        <h1>Methodica Technology</h1>",
    "        <p>Plataformas en AWS + Asistentes Virtuales</p>",
    "      </header>",
    "      <ChatWidget />",
    "    </main>",
    "  )",
    "}",
  ],
  [
    "// components/ChatWidget.jsx",
    "export default function ChatWidget(){",
    "  // ...",
    "  return <div className=\"widget\">💬</div>",
    "}",
  ],
  ["::out:: build: ✓ compiled successfully", "::out:: widget: mounted on #app"],
];

const BACKEND_BLOCKS = [
  [
    "// server.js",
    "import express from 'express'",
    "import { WebSocketServer } from 'ws'",
    "const app = express()",
    "app.use(express.json())",
    "",
    "app.post('/api/chat', async (req,res)=>{",
    "  const { message, meta } = req.body || {}",
    "  broadcast({ type:'bot-start' })",
    "  streamBotReply(generateReply(message, meta))",
    "  res.json({ ok:true })",
    "})",
  ],
  [
    "const server = app.listen(process.env.PORT||3000, ()=>",
    "  console.log('> http on :3000')",
    ")",
    "const wss = new WebSocketServer({ server, path:'/ws' })",
    "function broadcast(obj){",
    "  const msg = JSON.stringify(obj)",
    "  wss.clients.forEach(c=> c.readyState===1 && c.send(msg))",
    "}",
  ],
  [
    "function* generateReply(userText){",
    "  if(/precio|plan/.test(userText)) {",
    "    yield 'Planes Starter/Pro/Enterprise.'; return;",
    "  }",
    "  yield 'Integro bot con búsqueda y handoff a humano.'",
    "}",
  ],
  [
    "async function streamBotReply(gen){",
    "  for (const token of gen){",
    "    await new Promise(r=>setTimeout(r, 45 + Math.random()*45))",
    "    broadcast({ type:'bot-token', value: token })",
    "  }",
    "}",
  ],
  ["::out:: [ws] clients: 1 broadcast: bot-start", "::out:: [ws] stream: 64 tokens"],
];

/* ───────── Circuitos animados (igual) ───────── */
const MiniCircuitOverlay = () => {
  const nodes = useMemo(
    () => [
      [120, 140],
      [380, 140],
      [380, 250],
      [700, 250],
      [700, 360],
      [260, 360],
      [260, 470],
      [860, 470],
      [860, 590],
      [420, 590],
      [420, 710],
      [1080, 710],
    ],
    []
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
      <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <defs>
          <linearGradient id="miniCircuitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C4FF85" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#A8FF66" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#C4FF85" stopOpacity="0.9" />
          </linearGradient>

          <filter id="miniGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M120 140 H380 V250 H700 V360 H260 V470 H860 V590 H420 V710 H1080"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="2.2"
        />

        <path
          className="mini-circuit-flow"
          d="M120 140 H380 V250 H700 V360 H260 V470 H860 V590 H420 V710 H1080"
          fill="none"
          stroke="url(#miniCircuitGrad)"
          strokeWidth="3"
          strokeDasharray="10 18"
          strokeLinecap="round"
          filter="url(#miniGlow)"
        />

        <path
          className="mini-circuit-flow slow"
          d="M380 140 H210 V70 H520"
          fill="none"
          stroke="url(#miniCircuitGrad)"
          strokeWidth="2.2"
          strokeDasharray="8 14"
          strokeLinecap="round"
          filter="url(#miniGlow)"
        />
        <path
          className="mini-circuit-flow slow"
          d="M700 250 H930 V160"
          fill="none"
          stroke="url(#miniCircuitGrad)"
          strokeWidth="2.2"
          strokeDasharray="8 14"
          strokeLinecap="round"
          filter="url(#miniGlow)"
        />
        <path
          className="mini-circuit-flow slow"
          d="M260 470 V620 H120"
          fill="none"
          stroke="url(#miniCircuitGrad)"
          strokeWidth="2.2"
          strokeDasharray="8 14"
          strokeLinecap="round"
          filter="url(#miniGlow)"
        />

        {nodes.map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="6.5" fill="rgba(196,255,133,0.10)" />
            <circle className="mini-node" cx={cx} cy={cy} r="3" fill="#C4FF85" />
          </g>
        ))}

        {Array.from({ length: 18 }).map((_, i) => (
          <circle
            key={`p-${i}`}
            className="mini-particle"
            cx={rnd(0, 1200)}
            cy={rnd(0, 800)}
            r={rnd(0.8, 1.8)}
            fill="#C4FF85"
          />
        ))}
      </svg>
    </div>
  );
};

/* ───────── Terminal minimal (SIN highlighter / SIN HTML) ───────── */
function CodeTerminal({
  blocks,
  maxLines = 13,
  baseSpeed = 14,
  jitter = 10,
  linePause = 260,
  blockPause = 800,
  tint = "#C4FF85",
  outputTint = "rgba(255,255,255,0.55)",
  fontSize = 13,
}) {
  const [lines, setLines] = useState([]); // { text, out }
  const [cursorOn, setCursorOn] = useState(true);
  const pos = useRef({ b: 0, l: 0, c: 0 });
  const timers = useRef([]);

  const clearAll = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    const t = setInterval(() => setCursorOn((v) => !v), 520);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    clearAll();

    const step = () => {
      const block = blocks[pos.current.b % blocks.length] || [];
      const fullLine = block[pos.current.l] ?? "";

      // output line
      if (fullLine.startsWith("::out::")) {
        const out = fullLine.replace("::out::", "").trim();
        setLines((prev) => {
          const buf = [...prev, { text: out, out: true }];
          if (buf.length > maxLines) buf.splice(0, buf.length - maxLines);
          return buf;
        });
        pos.current.l += 1;
        timers.current.push(setTimeout(step, Math.max(90, linePause * 0.65)));
        return;
      }

      // start of a new line
      if (pos.current.c === 0) {
        setLines((prev) => {
          const buf = [...prev, { text: "", out: false }];
          if (buf.length > maxLines) buf.splice(0, buf.length - maxLines);
          return buf;
        });
      }

      // type 1 char
      const ch = fullLine[pos.current.c] ?? "";
      setLines((prev) => {
        const buf = [...prev];
        if (buf.length === 0) buf.push({ text: "", out: false });
        buf[buf.length - 1] = {
          ...buf[buf.length - 1],
          text: buf[buf.length - 1].text + ch,
        };
        return buf;
      });
      pos.current.c += 1;

      // end of line
      if (pos.current.c >= fullLine.length) {
        pos.current.l += 1;
        pos.current.c = 0;

        // end of block
        if (pos.current.l >= block.length) {
          pos.current.b += 1;
          pos.current.l = 0;
          timers.current.push(setTimeout(step, blockPause));
          return;
        }

        timers.current.push(setTimeout(step, linePause));
        return;
      }

      const nextDelay = Math.max(6, baseSpeed + (Math.random() * jitter - jitter / 2));
      timers.current.push(setTimeout(step, nextDelay));
    };

    step();
    return () => clearAll();
  }, [blocks, maxLines, baseSpeed, jitter, linePause, blockPause]);

  return (
    <div className="relative h-full w-full">
      <div
        className="h-full w-full px-4 py-4 overflow-x-auto overflow-y-hidden"
        style={{
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace',
          fontSize,
          lineHeight: 1.55,
          whiteSpace: "pre",
          fontVariantLigatures: "none",
          WebkitFontSmoothing: "antialiased",
          color: tint,
          userSelect: "none",
        }}
      >
        {lines.map((ln, i) => (
          <div key={i} style={{ color: ln.out ? outputTint : tint, opacity: ln.out ? 0.9 : 1 }}>
            {ln.text}
          </div>
        ))}

        <span
          className="inline-block ml-1"
          style={{
            opacity: cursorOn ? 0.95 : 0,
            color: tint,
          }}
        >
          ▍
        </span>
      </div>
    </div>
  );
}

/* ───────── Bot interactivo ───────── */
function EmbeddedAssistant({
  title = "Asistente Virtual",
  brand = "Methodica",
  placeholder = "Escribe tu mensaje…",
  color = "#C4FF85",
}) {
  const [msgs, setMsgs] = useState([
    { role: "assistant", content: `¡Hola! Soy tu asistente de ${brand}. ¿En qué te ayudo?` },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const feedRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [msgs, typing]);

  const streamBot = async (text, speed = [36, 64]) => {
    setTyping(true);
    setMsgs((prev) => [...prev, { role: "assistant", content: "" }]);
    const tokens = text.split(" ");
    for (let i = 0; i < tokens.length; i++) {
      await new Promise((r) => setTimeout(r, randInt(speed[0], speed[1])));
      setMsgs((prev) => {
        const next = [...prev];
        next[next.length - 1].content = (next[next.length - 1].content + " " + tokens[i]).trim();
        return next;
      });
    }
    setTyping(false);
  };

  const intent = (t) => {
    const s = t.toLowerCase();
    if (/(precio|costo|plan|licencia|tarifa)/.test(s)) return "pricing";
    if (/(instalar|integrar|insertar|widget|snippet|embed)/.test(s)) return "embed";
    if (/(whatsapp|wa|meta)/.test(s)) return "whatsapp";
    if (/(soporte|ayuda|24\/7|tiempos|sla)/.test(s)) return "support";
    if (/(api|endpoint|webhook|token|key)/.test(s)) return "api";
    return "generic";
  };

  const replies = {
    pricing: "Tenemos planes Starter, Pro y Enterprise. Ajustamos dominios y volumen. ¿Prefieres mensual o anual?",
    embed: "Instala el widget con un snippet antes de </body> o usa nuestro componente React. ¿Tu sitio es WordPress, Shopify, Wix, Webflow o React?",
    whatsapp: "Conectamos con WhatsApp Business Platform. Requiere número verificado, plantillas y Webhook HTTPS. ¿Te paso la checklist?",
    support: "Soporte 24/7 con respuesta 5–15 min en incidentes críticos. ¿Definimos tu flujo de atención?",
    api: "Tenemos /api/chat y /ws para streaming. API Key/JWT y filtro por dominio. ¿Quieres un ejemplo?",
    generic: "Te ayudo a integrar el chat, entrenarlo con FAQs y conectarlo a WhatsApp/Instagram. ¿Dónde lo quieres usar primero?",
  };

  const handleSend = async (text) => {
    const content = (text ?? input).trim();
    if (!content) return;
    setMsgs((prev) => [...prev, { role: "user", content }]);
    setInput("");
    await new Promise((r) => setTimeout(r, 160));

    const i = intent(content);
    await streamBot(replies[i]);

    if (i === "embed") {
      await streamBot(
        "Snippet:\n<script>(function(){var s=document.createElement('script');s.src='https://cdn.example.com/assistant/widget.js';s.defer=true;document.head.appendChild(s);s.onload=function(){window.AssistantWidget.init({baseUrl:location.origin,title:'Asistente Virtual',brand:'" +
          brand +
          "'})}})();</script>",
        [16, 28]
      );
    }
  };

  const chips = [
    { label: "Planes y precios", text: "¿Cuánto cuesta el bot y qué planes hay?" },
    { label: "Instalar en mi web", text: "Quiero integrar el widget en mi sitio" },
    { label: "Conectar WhatsApp", text: "¿Cómo lo conecto con WhatsApp Business?" },
    { label: "API/Streaming", text: "¿Tienen /api/chat y /ws para streaming?" },
  ];

  return (
    <div className="h-full flex flex-col bg-black/35 backdrop-blur-md">
      <div className="px-5 py-3 text-[13px] text-white/85 border-b border-white/10 flex items-center gap-2 bg-white/[0.03]">
        <span className="inline-block w-2 h-2 rounded-full bg-red-400/80" />
        <span className="inline-block w-2 h-2 rounded-full bg-yellow-400/80" />
        <span className="inline-block w-2 h-2 rounded-full bg-green-400/80" />
        <span className="ml-2 font-medium tracking-wide">{title}</span>
      </div>

      <div ref={feedRef} className="px-5 py-5 space-y-3 overflow-auto" style={{ flex: 1 }}>
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`rounded-2xl px-4 py-2.5 text-[14px] whitespace-pre-wrap max-w-[90%] ${
                m.role === "user"
                  ? "bg-zinc-800 text-zinc-100 border border-white/5"
                  : "bg-[#C4FF85]/10 text-[#dcffd0] border border-[#C4FF85]/20"
              }`}
              style={m.role !== "user" ? { boxShadow: "0 0 12px rgba(196,255,133,0.12)" } : undefined}
            >
              {m.content}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-2.5 text-[14px] bg-[#C4FF85]/10 text-[#dcffd0] border border-[#C4FF85]/20">
              <TypingDots color={color} />
            </div>
          </div>
        )}
      </div>

      <div className="px-4 pb-4 flex flex-wrap gap-2.5 border-t border-white/10 bg-white/[0.02]">
        {chips.map((c, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(c.text)}
            className="text-[12px] px-3 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 text-white/90 hover:text-white hover:border-[#C4FF85]/40 transition-all"
            title={c.text}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-white/10 flex gap-3 bg-white/[0.02]">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={placeholder}
          className="flex-1 rounded-xl bg-zinc-900 border border-white/10 px-4 py-3 text-[14px] text-white outline-none focus:border-[#C4FF85]/60 focus:ring-1 focus:ring-[#C4FF85]/30 transition-all"
        />
        <button
          onClick={() => handleSend()}
          className="rounded-xl px-4 py-3 text-[14px] font-semibold hover:brightness-110 transition-all"
          style={{
            background: "linear-gradient(90deg,#C4FF85,#A8FF66)",
            color: "#0A0B14",
            boxShadow: "0 0 18px rgba(196,255,133,0.35)",
          }}
        >
          Enviar
        </button>
      </div>
    </div>
  );
}

function TypingDots({ color = "#C4FF85" }) {
  return (
    <span className="inline-flex gap-1 align-middle">
      <i className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: color, animation: "bounce 1s infinite" }} />
      <i className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: color, animation: "bounce 1s infinite 0.12s" }} />
      <i className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: color, animation: "bounce 1s infinite 0.24s" }} />
    </span>
  );
}

/* ───────── Fondo ───────── */
const MethodicaBackdrop = () => (
  <>
    <div className="absolute inset-0 bg-gradient-to-br from-[#0A0B14] via-[#14183a] to-[#04050b]" />
    <div
      className="absolute inset-0 opacity-[0.09] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(196,255,133,0.10) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(196,255,133,0.10) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, black 45%, transparent 70%)",
      }}
    />
    <div className="absolute top-[-10%] left-[-10%] w-[45rem] h-[45rem] bg-[#C4FF85]/10 rounded-full blur-3xl opacity-30" />
    <div className="absolute bottom-[-15%] right-[-10%] w-[55rem] h-[55rem] bg-[#28306C]/30 rounded-full blur-3xl opacity-35" />
    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />
  </>
);

/* ───────── Full-bleed ───────── */
export default function MiniMacbookLiveFull({ className = "" }) {
  const accent = "#C4FF85";

  return (
    <section className={`relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden ${className}`}>
      <MethodicaBackdrop />
      <MiniCircuitOverlay />

      <style>{`
        @keyframes miniFlow { from { stroke-dashoffset: 1200; } to { stroke-dashoffset: 0; } }
        .mini-circuit-flow { animation: miniFlow 7.5s linear infinite; }
        .mini-circuit-flow.slow { animation-duration: 10.5s; opacity: 0.6; }

        @keyframes nodePulse { 0%,100% { transform: scale(1); opacity: .8; } 50% { transform: scale(1.5); opacity: 1; } }
        .mini-node { transform-origin: center; animation: nodePulse 2.8s ease-in-out infinite; filter: drop-shadow(0 0 8px rgba(196,255,133,0.8)); }

        @keyframes particleFloat { 0%,100% { opacity: .25; transform: translateY(0); } 50% { opacity: .8; transform: translateY(-18px); } }
        .mini-particle { animation: particleFloat 4.5s ease-in-out infinite; filter: drop-shadow(0 0 6px rgba(196,255,133,0.8)); }
      `}</style>

      <div className="relative mx-auto px-4 sm:px-6 lg:px-12 py-14 max-w-[1600px]">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-tight">
            Pregúntame lo que quieras.
            <br />
            <span className="text-[#C4FF85]">Soy tu asistente inteligente.</span>
          </h2>
          <p className="text-white/65 mt-3 text-base md:text-lg max-w-3xl mx-auto">
            Explora planes, integraciones, WhatsApp, APIs y automatización en tiempo real.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-white/5 border border-white/10 text-white/80 text-xs tracking-widest uppercase">
            IA · AWS · Automatización
          </div>
        </div>

        <div
          className="relative rounded-[26px] bg-zinc-950/70 border border-white/10 shadow-2xl overflow-hidden"
          style={{
            boxShadow: "0 40px 120px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(255,255,255,0.03)",
          }}
        >
          <div className="relative rounded-t-[26px] bg-black/90">
            <div className="h-7 rounded-t-[26px] bg-gradient-to-b from-zinc-900 to-black/80" />
            <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-20 h-6 bg-black/90 rounded-b-2xl border-x border-b border-white/10" />
          </div>

          <div className="relative overflow-hidden rounded-b-[26px] border-t border-white/10 bg-black/40">
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/60 pointer-events-none" />

            <div className="relative p-6">
              <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_1.6fr] gap-6">
                {/* Izquierda: código (minimal y estable) */}
                <div className="h-[420px] xl:h-[520px] rounded-2xl ring-1 ring-white/10 overflow-hidden bg-black/45 backdrop-blur-md">
                  <div className="px-4 py-2 text-[12px] text-white/80 border-b border-white/10 flex items-center gap-2 bg-white/[0.03]">
                    <span className="inline-block w-2 h-2 rounded-full bg-red-400/80" />
                    <span className="inline-block w-2 h-2 rounded-full bg-yellow-400/80" />
                    <span className="inline-block w-2 h-2 rounded-full bg-green-400/80" />
                    <span className="ml-2 font-medium tracking-wide">/src/web & /srv/bot</span>
                  </div>

                  <div className="h-full grid grid-rows-2">
                    <CodeTerminal
                      blocks={FRONTEND_BLOCKS}
                      tint={accent}
                      outputTint="rgba(255,255,255,0.55)"
                      baseSpeed={13}
                      jitter={9}
                      linePause={250}
                      blockPause={780}
                      fontSize={13}
                      maxLines={13}
                    />

                    <div className="border-t border-white/10">
                      <CodeTerminal
                        blocks={BACKEND_BLOCKS}
                        tint="#67e8f9"
                        outputTint="rgba(255,255,255,0.50)"
                        baseSpeed={14}
                        jitter={10}
                        linePause={260}
                        blockPause={820}
                        fontSize={13}
                        maxLines={13}
                      />
                    </div>
                  </div>
                </div>

                {/* Derecha: BOT */}
                <div className="h-[520px] xl:h-[640px] rounded-2xl ring-1 ring-white/10 overflow-hidden bg-black/45 backdrop-blur-md">
                  <EmbeddedAssistant />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mx-auto h-6 w-[95%] rounded-b-2xl bg-gradient-to-b from-zinc-800/80 to-zinc-950 border-x border-b border-white/10 shadow-xl"
          style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.7)" }}
        />
        <div
          className="mx-auto mt-2 h-3 w-[70%] rounded-full bg-black/60 blur-md"
          style={{ boxShadow: "0 0 20px rgba(0,0,0,0.9)" }}
        />
      </div>
    </section>
  );
}

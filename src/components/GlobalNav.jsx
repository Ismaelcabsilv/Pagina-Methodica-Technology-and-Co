import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Cloud,
  Bot,
  Database,
  LayoutDashboard,
  Eye,
  PlayCircle,
  Rocket,
  Users,
  Briefcase,
  Building2,
  CalendarClock,
  X,
} from "lucide-react";

import MethodicaLogo from "../assets/Methodicalogo.png";
import DemoVideo from "../assets/videoplayback.mp4";
import PanelOperaciones from "../assets/Paneldeoperacionesactivas.jpg";
import ReunionAWS from "../assets/Reuniondeaws.jpeg";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const DEMO_URL = (import.meta?.env?.VITE_DEMO_URL || "").trim(); // opcional

export default function HeroSection() {
  const sectionRef = useRef(null);
  const logoRef = useRef(null);

  const t1Ref = useRef(null);
  const t2Ref = useRef(null);
  const t3Ref = useRef(null);

  const [anchor, setAnchor] = useState({ x: 60, y: 120 });
  const [size, setSize] = useState({ w: 1200, h: 800 });
  const [textAnchors, setTextAnchors] = useState([]);
  const [tryDemoOpen, setTryDemoOpen] = useState(false);

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.location.hash = `#${id}`;
  }, []);

  const recalcPositions = () => {
    if (!sectionRef.current) return;

    const sRect = sectionRef.current.getBoundingClientRect();
    const w = sectionRef.current.clientWidth;
    const h = sectionRef.current.clientHeight;

    if (logoRef.current) {
      const lRect = logoRef.current.getBoundingClientRect();
      const x = lRect.right - sRect.left + 20;
      const y = lRect.top - sRect.top + lRect.height * 0.5;
      setAnchor({ x: clamp(x, 0, w), y: clamp(y, 0, h) });
    }

    setSize({ w, h });

    const refs = [t1Ref, t2Ref, t3Ref];
    const anchors = refs
      .map((r) => {
        if (!r.current) return null;
        const tRect = r.current.getBoundingClientRect();
        return {
          x: clamp(tRect.left - sRect.left, 0, w),
          y: clamp(tRect.top - sRect.top + tRect.height * 0.6, 0, h),
        };
      })
      .filter(Boolean);

    setTextAnchors(anchors);
  };

  useEffect(() => {
    recalcPositions();
    window.addEventListener("resize", recalcPositions);
    return () => window.removeEventListener("resize", recalcPositions);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setTryDemoOpen(false);
    };
    if (tryDemoOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tryDemoOpen]);

  const circuitPath = useMemo(() => {
    const { w, h } = size;
    const { x, y } = anchor;

    const safeX = (v) => clamp(v, 0, w);
    const safeY = (v) => clamp(v, 0, h);

    const p0 = { x: safeX(x), y: safeY(y) };
    const p1 = { x: safeX(x + w * 0.22), y: safeY(y) };
    const p2 = { x: safeX(p1.x), y: safeY(y - h * 0.16) };
    const p3 = { x: safeX(x + w * 0.58), y: safeY(p2.y) };
    const p4 = { x: safeX(p3.x), y: safeY(h * 0.42) };
    const p5 = { x: safeX(w * 0.9), y: safeY(p4.y) };
    const p6 = { x: safeX(p5.x), y: safeY(h * 0.62) };
    const p7 = { x: safeX(w * 0.68), y: safeY(p6.y) };
    const p8 = { x: safeX(p7.x), y: safeY(h * 0.8) };
    const p9 = { x: safeX(w - 90), y: safeY(p8.y) };

    return `
      M ${p0.x} ${p0.y}
      H ${p1.x}
      V ${p2.y}
      H ${p3.x}
      V ${p4.y}
      H ${p5.x}
      V ${p6.y}
      H ${p7.x}
      V ${p8.y}
      H ${p9.x}
    `;
  }, [anchor, size]);

  const nodes = useMemo(() => {
    const { w, h } = size;
    const { x, y } = anchor;

    const safeX = (v) => clamp(v, 0, w);
    const safeY = (v) => clamp(v, 0, h);

    const p0 = [safeX(x), safeY(y)];
    const p1 = [safeX(x + w * 0.22), safeY(y)];
    const p2 = [p1[0], safeY(y - h * 0.16)];
    const p3 = [safeX(x + w * 0.58), p2[1]];
    const p4 = [p3[0], safeY(h * 0.42)];
    const p5 = [safeX(w * 0.9), p4[1]];
    const p6 = [p5[0], safeY(h * 0.62)];
    const p7 = [safeX(w * 0.68), p6[1]];
    const p8 = [p7[0], safeY(h * 0.8)];
    const p9 = [safeX(w - 90), p8[1]];

    return [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9];
  }, [anchor, size]);

  const branchPaths = useMemo(() => {
    const { w } = size;
    const tapX = clamp(anchor.x + w * 0.12, 0, w);

    return textAnchors.map((t) => {
      const endX = clamp(t.x - 14, 0, w);
      const endY = t.y;
      return `M ${tapX} ${endY} H ${endX}`;
    });
  }, [textAnchors, anchor, size]);

  const circuitFlow = {
    initial: { strokeDashoffset: 1400 },
    animate: {
      strokeDashoffset: 0,
      transition: { duration: 6, ease: "linear", repeat: Infinity },
    },
  };

  const nodePulse = {
    animate: {
      scale: [1, 1.35, 1],
      opacity: [0.5, 1, 0.5],
      transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const dashboardItems = useMemo(
    () => [
      { label: "Ver servicio", desc: "Explora lo que hacemos", icon: Eye, onClick: () => scrollToId("services") },
      { label: "Ver demo", desc: "Mira el producto", icon: PlayCircle, onClick: () => scrollToId("demo") },
      { label: "Probar demo", desc: "Interactúa en vivo", icon: Rocket, onClick: () => setTryDemoOpen(true) },
      { label: "Clientes", desc: "Casos y referencias", icon: Users, onClick: () => scrollToId("clients") },
      { label: "Futuros Proyectos", desc: "Roadmap & visión", icon: Briefcase, onClick: () => scrollToId("roadmap") },
      { label: "Conoce nuestro team", desc: "Quiénes somos", icon: LayoutDashboard, onClick: () => scrollToId("team") },
      { label: "Ver oficinas", desc: "Dónde operamos", icon: Building2, onClick: () => scrollToId("offices") },
      { label: "Agendar una cita", desc: "Agenda una llamada", icon: CalendarClock, onClick: () => scrollToId("booking") },
    ],
    [scrollToId]
  );

  // ✅ SOLO 2 con imágenes (Nube y Sistemas). IA + DevOps quedan sin imágenes.
  const servicesGrid = useMemo(
    () => [
      { icon: Cloud, title: "Nube", desc: "Infraestructura AWS", image: PanelOperaciones },
      { icon: Database, title: "Sistemas", desc: "Soluciones empresariales", image: ReunionAWS },
      { icon: Bot, title: "IA", desc: "Automatización inteligente" }, // sin image
      { icon: Cpu, title: "DevOps", desc: "CI/CD y monitoreo" }, // sin image
    ],
    []
  );

  return (
    <section ref={sectionRef} className="min-h-screen relative overflow-hidden bg-[#0A0B14]">
      <div className="absolute inset-0 bg-[#0A0B14]" />

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, #C4FF85 1px, transparent 1px),
            linear-gradient(to bottom, #C4FF85 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C4FF85]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#28306C]/10 rounded-full blur-3xl" />

      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
        viewBox={`0 0 ${size.w} ${size.h}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C4FF85" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#C4FF85" stopOpacity="0.85" />
          </linearGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path d={circuitPath} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />

        <motion.path
          d={circuitPath}
          fill="none"
          stroke="url(#circuitGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 18"
          variants={circuitFlow}
          initial="initial"
          animate="animate"
          filter="url(#softGlow)"
        />

        {branchPaths.map((bp, i) => (
          <g key={`branch-${i}`}>
            <path d={bp} fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="2" />
            <motion.path
              d={bp}
              fill="none"
              stroke="url(#circuitGradient)"
              strokeWidth="2"
              strokeDasharray="6 14"
              variants={circuitFlow}
              initial="initial"
              animate="animate"
              filter="url(#softGlow)"
            />
          </g>
        ))}

        {nodes.map(([cx, cy], i) => (
          <motion.circle key={`node-${i}`} cx={cx} cy={cy} r="3.2" fill="#C4FF85" variants={nodePulse} animate="animate" />
        ))}

        {textAnchors.map((t, i) => (
          <motion.circle
            key={`text-node-${i}`}
            cx={t.x - 14}
            cy={t.y}
            r="3"
            fill="#C4FF85"
            variants={nodePulse}
            animate="animate"
          />
        ))}
      </svg>

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-16"
          >
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-12">
              <div className="flex items-center gap-6">
                <motion.img
                  ref={logoRef}
                  src={MethodicaLogo}
                  alt="Methodica"
                  className="h-16 object-contain opacity-90"
                  onLoad={recalcPositions}
                />
                <div className="h-8 w-px bg-[#C4FF85]/30" />
                <div className="text-[#BBBBBF] text-sm font-light tracking-wider">
                  PARTNER AWS · SOLUCIONES EMPRESARIALES
                </div>
              </div>

              <div className="space-y-8">
                <motion.h1
                  className="text-6xl lg:text-7xl font-light leading-tight text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <span ref={t1Ref} className="inline-block">Innovación</span>
                  <br />
                  <span ref={t2Ref} className="inline-block text-[#C4FF85] font-normal">con</span>
                  <br />
                  <span ref={t3Ref} className="inline-block">Resultados</span>
                </motion.h1>

                <motion.div
                  className="h-px w-16 bg-[#C4FF85]/50"
                  initial={{ width: 0 }}
                  animate={{ width: 64 }}
                  transition={{ delay: 0.8, duration: 1 }}
                />

                <motion.p
                  className="text-lg text-[#BBBBBF] leading-relaxed font-light max-w-md"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  Methodica Technology & Co. es una firma tecnológica dominicana enfocada en construir productos y arquitecturas cloud
                  con mentalidad de producción real: estables, medibles y escalables.
                </motion.p>

                <motion.p
                  className="text-base text-[#BBBBBF]/90 leading-relaxed font-light max-w-md"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.05 }}
                >
                  Implementamos Contact Centers en la nube con Amazon Connect, automatización e IA con Bedrock/Lex/Polly, y sistemas
                  empresariales como facturación electrónica, APIs y plataformas a medida.
                </motion.p>

                <motion.p
                  className="text-sm text-[#BBBBBF]/80 leading-relaxed font-light max-w-md"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  Liderado por Albert Sanfle, Victor Cabrera y Jose Armando: ingenieros cloud orientados a resultados.
                </motion.p>

                <motion.div className="flex flex-wrap gap-2 pt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35 }}>
                  {["Amazon Connect", "IA & Chatbots", "Cloud & DevOps", "APIs escalables"].map((chip, i) => (
                    <span
                      key={i}
                      className="text-xs text-white/90 border border-[#BBBBBF]/20 px-3 py-1 rounded-full hover:border-[#C4FF85]/50 hover:text-[#C4FF85] transition"
                    >
                      {chip}
                    </span>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            <motion.div className="space-y-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  className="relative px-12 py-4 bg-[#C4FF85] text-[#0A0B14] font-medium text-lg transition-all duration-300 flex items-center justify-center space-x-3 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToId("booking")}
                >
                  <span>Agenda una demo</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => scrollToId("services")}
                  className="px-12 py-4 border border-[#BBBBBF]/30 text-[#BBBBBF] font-medium text-lg transition-all duration-300 flex items-center justify-center hover:border-[#C4FF85]/50 hover:text-[#C4FF85]"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Ver servicios
                </motion.button>
              </div>

              <motion.div
                className="flex gap-12 pt-12 border-t border-[#BBBBBF]/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                {[
                  { value: "99.99%", label: "Disponibilidad" },
                  { value: "<2ms", label: "Latencia" },
                  { value: "24/7", label: "Soporte" },
                ].map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="text-[#C4FF85] text-2xl font-light mb-2">{metric.value}</div>
                    <div className="text-[#BBBBBF] text-xs font-light tracking-wider">{metric.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <motion.div
              id="demo"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="relative group"
            >
              <div className="relative overflow-hidden bg-[#0A0B14] border border-[#BBBBBF]/10">
                <video src={DemoVideo} autoPlay loop muted playsInline className="w-full h-80 object-cover opacity-90" />
                <div className="absolute bottom-4 right-4">
                  <div className="w-2 h-2 bg-[#C4FF85] rounded-full animate-pulse" />
                </div>

                <div className="absolute top-4 left-4 flex items-center gap-2 border border-[#BBBBBF]/15 bg-[#0A0B14]/70 backdrop-blur px-3 py-1">
                  <PlayCircle className="w-4 h-4 text-[#C4FF85]" />
                  <span className="text-xs text-[#BBBBBF] font-light tracking-wider">DEMO EN VIVO</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              {servicesGrid.map((item, index) => (
                <motion.div
                  key={index}
                  className="group relative overflow-hidden border border-[#BBBBBF]/10 hover:border-[#C4FF85]/30 transition-all duration-500 bg-[#0A0B14]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-32 object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <div className="w-full h-32 flex items-center justify-center">
                      <div className="text-center space-y-3">
                        <item.icon className="w-8 h-8 text-[#C4FF85] mx-auto" />
                        <div className="text-white text-sm font-light">{item.title}</div>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B14] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-3 left-3">
                      <div className="text-white text-sm font-light">{item.title}</div>
                      <div className="text-[#BBBBBF] text-xs">{item.desc}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex justify-center">
              <div className="flex items-center gap-3 text-[#BBBBBF] text-sm font-light">
                <div className="w-1.5 h-1.5 bg-[#C4FF85] rounded-full" />
                <span>Partner AWS · Tecnología validada en producción</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* DASHBOARD */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.7 }}
          className="mt-16"
        >
          <div className="relative overflow-hidden border border-[#BBBBBF]/10 bg-[#0A0B14]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4FF85]/30 to-transparent" />

            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between gap-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-[#C4FF85]" />
                    <div className="text-white text-sm tracking-wider font-light">DASHBOARD</div>
                  </div>
                  <div className="text-[#BBBBBF] text-xs font-light">
                    Accesos rápidos para explorar y contactar en segundos.
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-[#BBBBBF] text-xs font-light">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C4FF85]" />
                    LIVE
                  </div>
                  <div className="h-4 w-px bg-[#BBBBBF]/15" />
                  <button
                    type="button"
                    onClick={() => scrollToId("booking")}
                    className="text-xs font-light text-[#BBBBBF] hover:text-[#C4FF85] transition"
                  >
                    Agendar ahora →
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                {dashboardItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      onClick={item.onClick}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="group text-left border border-[#BBBBBF]/10 hover:border-[#C4FF85]/30 bg-[#0A0B14] p-4 transition"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2">
                          <div className="text-white text-sm font-light group-hover:text-[#C4FF85] transition">
                            {item.label}
                          </div>
                          <div className="text-[#BBBBBF] text-xs font-light leading-snug">{item.desc}</div>
                        </div>

                        <div className="shrink-0">
                          <div className="w-9 h-9 flex items-center justify-center border border-[#BBBBBF]/10 group-hover:border-[#C4FF85]/30 transition">
                            <Icon className="w-4 h-4 text-[#C4FF85]" />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 h-px w-10 bg-[#BBBBBF]/15 group-hover:bg-[#C4FF85]/40 transition" />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal Probar demo */}
      <AnimatePresence>
        {tryDemoOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-modal="true"
            role="dialog"
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/70"
              onClick={() => setTryDemoOpen(false)}
              aria-label="Cerrar modal"
            />
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-xl border border-[#BBBBBF]/15 bg-[#0A0B14] overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4FF85]/35 to-transparent" />

              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Rocket className="w-5 h-5 text-[#C4FF85]" />
                      <h3 className="text-white text-base font-light tracking-wide">Probar demo</h3>
                    </div>
                    <p className="text-sm text-[#BBBBBF] font-light leading-relaxed">
                      Puedes ver la demo aquí mismo (video) o abrir un entorno de prueba en vivo si está configurado.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTryDemoOpen(false)}
                    className="p-2 border border-[#BBBBBF]/10 hover:border-[#C4FF85]/30 transition"
                    aria-label="Cerrar"
                  >
                    <X className="w-4 h-4 text-[#BBBBBF]" />
                  </button>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTryDemoOpen(false);
                      scrollToId("demo");
                    }}
                    className="px-4 py-3 border border-[#BBBBBF]/15 text-[#BBBBBF] hover:border-[#C4FF85]/40 hover:text-[#C4FF85] transition text-sm font-light flex items-center justify-center gap-2"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Ver demo (video)
                  </button>

                  <button
                    type="button"
                    disabled={!DEMO_URL}
                    onClick={() => {
                      if (!DEMO_URL) return;
                      window.open(DEMO_URL, "_blank", "noopener,noreferrer");
                      setTryDemoOpen(false);
                    }}
                    className={`px-4 py-3 text-sm font-light flex items-center justify-center gap-2 transition ${
                      DEMO_URL
                        ? "bg-[#C4FF85] text-[#0A0B14] hover:opacity-95"
                        : "bg-[#0A0B14] text-[#BBBBBF]/40 border border-[#BBBBBF]/10 cursor-not-allowed"
                    }`}
                  >
                    <Rocket className="w-4 h-4" />
                    Abrir demo en vivo
                  </button>
                </div>

                {!DEMO_URL && (
                  <div className="mt-4 text-xs text-[#BBBBBF]/70 font-light">
                    Tip: define <span className="text-[#C4FF85]">VITE_DEMO_URL</span> en tu <span className="text-[#BBBBBF]">.env</span> para habilitar “Abrir demo en vivo”.
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-[#BBBBBF]/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <div className="text-xs text-[#BBBBBF]/70 font-light">¿Quieres una demo guiada y adaptada a tu negocio?</div>
                  <button
                    type="button"
                    onClick={() => {
                      setTryDemoOpen(false);
                      scrollToId("booking");
                    }}
                    className="px-4 py-2.5 border border-[#BBBBBF]/15 text-[#BBBBBF] hover:border-[#C4FF85]/40 hover:text-[#C4FF85] transition text-sm font-light"
                  >
                    Agendar una cita →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="flex flex-col items-center space-y-2">
          <motion.div
            className="w-px h-8 bg-[#C4FF85]/30"
            animate={{ height: [8, 16, 8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

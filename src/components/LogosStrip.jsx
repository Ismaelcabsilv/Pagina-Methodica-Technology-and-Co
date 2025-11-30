"use client";

import React, { useMemo, useState, useRef, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, animate, useAnimation } from "framer-motion";
import { Users, Bot, TrendingUp, Sparkles, Phone, MessageSquare, CalendarCheck, Clock, CheckCircle2, Zap, ArrowRight, BarChart3 } from "lucide-react";

// --- Design System & Utilities ---

const COLORS = {
  primary: "#00F0FF", // Cian Eléctrico (AI)
  secondary: "#C4FF85", // Verde Lima (Éxito)
  text: "#FFFFFF",
  muted: "rgba(255,255,255,0.5)",
  border: "rgba(255,255,255,0.08)",
  cardBg: "rgba(10, 10, 10, 0.6)"
};

// Fondo técnico con patrón de puntos sutil
const TechnicalBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {/* Patrón de Grilla */}
    <div 
      className="absolute inset-0 opacity-[0.03]" 
      style={{ 
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: '24px 24px' 
      }} 
    />
    {/* Vignette para profundidad */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)]" />
  </div>
);

// Tarjeta con efecto de "Cristal" y borde interactivo
const PremiumCard = ({ children, className = "", delay = 0 }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      onMouseMove={handleMouseMove}
      className={`relative group bg-[#080808] border border-white/[0.08] overflow-hidden rounded-[24px] ${className}`}
    >
      {/* Efecto Spotlight al mover el mouse */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[24px] opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.08),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Ruido sutil para textura */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none" />
      
      <div className="relative h-full p-6 md:p-8 flex flex-col z-10">
        {children}
      </div>
    </motion.div>
  );
};

const Badge = ({ children, active = false }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
    active 
      ? "bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/20 shadow-[0_0_10px_rgba(0,240,255,0.15)]" 
      : "bg-white/5 text-white/50 border-white/10"
  }`}>
    {active && <span className="relative flex h-1.5 w-1.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00F0FF]"></span>
    </span>}
    {children}
  </span>
);

// --- Advanced Visualizations ---

// Gráfico de Línea con Escáner
const ScannerChart = ({ data, color = "#00F0FF", height = 120 }) => {
  const width = 400;
  const maxVal = Math.max(...data.map(d => d.y));
  
  // Create Path
  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - (d.y / maxVal) * (height * 0.7) - 10
  }));

  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const cp1x = p1.x + (p2.x - points[i === 0 ? 0 : i - 1].x) / 6;
    const cp1y = p1.y + (p2.y - points[i === 0 ? 0 : i - 1].y) / 6;
    const cp2x = p2.x - (points[i + 2] || p2).x / 6; // simplified logic
    const cp2y = p2.y; // Simplified bezier for smoother look
    d += ` L ${p2.x},${p2.y}`; // Using Linear for sharper "tech" look or Curve
  }

  // Smooth Curve Logic override
  d = `M ${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
     const p0 = points[i === 0 ? 0 : i - 1];
     const p1 = points[i];
     const p2 = points[i + 1];
     const p3 = points[i + 2] || p2;
     const cp1x = p1.x + (p2.x - p0.x) / 6;
     const cp1y = p1.y + (p2.y - p0.y) / 6;
     const cp2x = p2.x - (p3.x - p1.x) / 6;
     const cp2y = p2.y - (p3.y - p1.y) / 6;
     d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
  }

  return (
    <div className="relative w-full overflow-hidden select-none" style={{ height }}>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Area Fill */}
        <motion.path
          d={`${d} L ${width},${height} L 0,${height} Z`}
          fill={`url(#grad-${color})`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
        
        {/* Stroke */}
        <motion.path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </svg>
      
      {/* Scanner Line Effect */}
      <motion.div 
        className="absolute top-0 bottom-0 w-[1px] bg-white/50 shadow-[0_0_10px_white] z-10"
        animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        style={{ background: `linear-gradient(to bottom, transparent, ${color}, transparent)` }}
      />
    </div>
  );
};

// Barra de Progreso Comparativa de Alto Contraste
const HighContrastBar = ({ label, valueStr, percentage, isAi = false }) => (
  <div className="group">
    <div className="flex justify-between text-[11px] mb-2 font-medium tracking-wide">
      <span className={isAi ? "text-white" : "text-white/40"}>{label}</span>
      <span className={isAi ? "text-[#00F0FF]" : "text-white/40"}>{valueStr}</span>
    </div>
    <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden relative">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        transition={{ duration: 1.2, delay: 0.2, type: "spring" }}
        className={`absolute h-full rounded-full ${isAi ? "bg-[#00F0FF] shadow-[0_0_12px_rgba(0,240,255,0.6)]" : "bg-white/20"}`}
      />
    </div>
  </div>
);

// Contador Animado
const Counter = ({ from = 0, to }) => {
  const ref = useRef();
  useEffect(() => {
    const controls = animate(from, to, { duration: 2, ease: "circOut", onUpdate: (v) => ref.current.textContent = Math.round(v).toLocaleString() });
    return () => controls.stop();
  }, [from, to]);
  return <span ref={ref} />;
};

// --- Main Section ---

export default function IndustriesSection() {
  
  // Data Mockups
  const cmData = useMemo(() => [{ y: 20 }, { y: 40 }, { y: 120 }, { y: 80 }, { y: 40 }, { y: 10 }], []);
  const kpiData = useMemo(() => [{ y: 30 }, { y: 45 }, { y: 60 }, { y: 50 }, { y: 80 }, { y: 110 }, { y: 140 }], []);

  return (
    <section className="relative py-24 bg-[#020202] text-white overflow-hidden selection:bg-[#00F0FF] selection:text-black">
      <TechnicalBackground />
      
      <div className="relative max-w-7xl mx-auto px-6 z-10">
        
        {/* --- Header: Clean & Modern --- */}
        <div className="mb-20 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-white/60 uppercase tracking-widest">
              Business Intelligence
            </span>
            <div className="h-px w-8 bg-white/20" />
          </motion.div>
          
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-6"
          >
            Automatización <br />
            <span className="text-white/40">como ventaja competitiva.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-white/60 font-light leading-relaxed border-l-2 border-white/10 pl-6"
          >
            No se trata de reemplazar, sino de evolucionar. Integramos agentes inteligentes que operan 24/7, permitiendo a tu equipo humano enfocarse en decisiones de alto valor.
          </motion.p>
        </div>

        {/* --- Bento Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* 1. CALL CENTER (4 cols) */}
          <div className="lg:col-span-4">
            <PremiumCard className="h-full flex flex-col justify-between" delay={0.1}>
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                    <Phone size={20} className="text-white/80" />
                  </div>
                  <Badge active>Live</Badge>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">Call Center AI</h3>
                <p className="text-sm text-white/40 mb-8">Comparativa de tiempos de espera</p>
                
                <div className="space-y-6">
                  <HighContrastBar label="Promedio Humano" valueStr="~4:30 min" percentage={85} />
                  <HighContrastBar label="Agente Inteligente" valueStr="< 0.5 seg" percentage={2} isAi />
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-3">
                 <div className="text-[#00F0FF] bg-[#00F0FF]/10 p-1.5 rounded-full">
                    <Zap size={14} fill="currentColor" />
                 </div>
                 <p className="text-xs text-white/70">Capacidad de concurrencia ilimitada.</p>
              </div>
            </PremiumCard>
          </div>

          {/* 2. MAIN KPI CHART (8 cols) */}
          <div className="lg:col-span-8">
            <PremiumCard className="h-full min-h-[320px]" delay={0.2}>
               <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">Impacto en Escalabilidad</h3>
                    <p className="text-sm text-white/40 mt-1">Crecimiento de Leads vs. Costos Operativos</p>
                  </div>
                  <div className="flex gap-4">
                     <div className="text-right">
                        <div className="text-2xl font-bold text-white">+<Counter to={320} />%</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-wider">Leads</div>
                     </div>
                     <div className="w-px bg-white/10" />
                     <div className="text-right">
                        <div className="text-2xl font-bold text-[#00F0FF]">-<Counter to={65} />%</div>
                        <div className="text-[10px] text-[#00F0FF]/60 uppercase tracking-wider">Costos</div>
                     </div>
                  </div>
               </div>
               
               {/* Advanced Chart Container */}
               <div className="relative flex-grow bg-white/[0.02] rounded-xl border border-white/5 p-4 overflow-hidden">
                  {/* Grid overlay inside chart */}
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,.3)_25%,rgba(255,255,255,.3)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.3)_75%,rgba(255,255,255,.3)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(255,255,255,.3)_25%,rgba(255,255,255,.3)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.3)_75%,rgba(255,255,255,.3)_76%,transparent_77%,transparent)] bg-[length:30px_30px]" />
                  <ScannerChart data={kpiData} height={180} />
               </div>
            </PremiumCard>
          </div>

          {/* 3. SECRETARY / ADMIN (4 cols) */}
          <div className="lg:col-span-4">
            <PremiumCard className="h-full" delay={0.3}>
               <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                    <CalendarCheck size={20} className="text-white/80" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">Administración</h3>
                    <p className="text-xs text-white/40">Automatización de Agenda</p>
                  </div>
               </div>

               <div className="relative aspect-square max-h-[160px] mx-auto my-6 flex items-center justify-center">
                   {/* Decorative Ring */}
                   <svg className="w-full h-full -rotate-90">
                      <circle cx="50%" cy="50%" r="40%" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                      <motion.circle 
                        cx="50%" cy="50%" r="40%" fill="none" stroke="#C4FF85" strokeWidth="12" strokeLinecap="round"
                        strokeDasharray="251" strokeDashoffset="251"
                        whileInView={{ strokeDashoffset: 50 }} // ~80%
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-white">80%</span>
                      <span className="text-[10px] text-white/40 uppercase">Tareas</span>
                   </div>
               </div>
               <p className="text-xs text-center text-white/50 px-4">
                 Filtrado de emails, agendamiento y facturación automatizada.
               </p>
            </PremiumCard>
          </div>

          {/* 4. COMMUNITY MANAGER (4 cols) */}
          <div className="lg:col-span-4">
             <PremiumCard className="h-full flex flex-col" delay={0.4}>
                <div className="flex justify-between items-start mb-2">
                   <div className="flex items-center gap-3">
                      <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                        <MessageSquare size={20} className="text-white/80" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">Engagement</h3>
                        <p className="text-xs text-white/40">Actividad Nocturna</p>
                      </div>
                   </div>
                </div>
                
                <div className="flex-grow flex items-end pt-4">
                   <ScannerChart data={cmData} color="#C4FF85" height={100} />
                </div>
                
                <div className="flex justify-between items-center text-[10px] text-white/30 uppercase font-medium mt-4 pt-4 border-t border-white/5">
                   <span>6 PM</span>
                   <span className="text-[#C4FF85]">IA Activa</span>
                   <span>6 AM</span>
                </div>
             </PremiumCard>
          </div>

          {/* 5. SUMMARY (4 cols) */}
          <div className="lg:col-span-4">
             <PremiumCard className="h-full bg-gradient-to-br from-[#00F0FF]/10 to-transparent border-[#00F0FF]/20" delay={0.5}>
                <div className="h-full flex flex-col justify-center">
                   <div className="w-10 h-10 rounded-full bg-[#00F0FF] flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                      <ArrowRight className="text-black" />
                   </div>
                   <h3 className="text-xl font-bold text-white mb-2">¿El Siguiente Paso?</h3>
                   <p className="text-sm text-white/70 leading-relaxed mb-6">
                      Las empresas que adoptan IA hoy liderarán el mercado mañana. Agenda una demo y descubre tu potencial.
                   </p>
                   <button className="w-full py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-[#00F0FF] transition-colors duration-300">
                      Iniciar Transformación
                   </button>
                </div>
             </PremiumCard>
          </div>

        </div>
      </div>
    </section>
  );
}

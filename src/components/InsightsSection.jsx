"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Cpu, Shield, Plane, Building2, HeartPulse, GraduationCap, Mail, Zap, Brain, Rocket, ChevronRight, BarChart3 } from "lucide-react";

// --- Utility Components ---

const GlassCard = ({ children, className = "", hoverEffect = true }) => (
  <div className={`relative overflow-hidden rounded-[32px] bg-[#0A0A0A]/60 backdrop-blur-2xl border border-white/[0.08] ${hoverEffect ? "group transition-all duration-500 hover:border-white/[0.15] hover:shadow-2xl hover:shadow-[#C4FF85]/5" : ""} ${className}`}>
    {children}
    {/* Noise Texture Overlay for realism */}
    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" />
  </div>
);

const TechBadge = ({ children, active = false }) => (
  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider transition-all duration-300
    ${active 
      ? "bg-[#C4FF85] text-black shadow-[0_0_15px_-3px_rgba(196,255,133,0.5)]" 
      : "bg-white/5 text-white/60 border border-white/10 group-hover:border-white/20"}`}>
    {children}
  </span>
);

// --- Background Components ---

function CircuitBackdrop() {
  // Versión más sutil y elegante del circuito
  const nodes = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 0.5
  })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 mix-blend-screen">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="traceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#C4FF85" stopOpacity="0.5" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {nodes.map((node, i) => (
          <motion.g key={i}>
            <circle cx={node.x} cy={node.y} r="0.5" fill="#fff" fillOpacity="0.3" />
            <motion.line
              x1={node.x} y1={node.y}
              x2={node.x + 20} y2={node.y}
              stroke="url(#traceGrad)"
              strokeWidth="0.1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 0], opacity: [0, 0.8, 0], x: [0, 10, 20] }}
              transition={{ duration: 5 + node.delay, repeat: Infinity, ease: "linear", delay: node.delay }}
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

// --- Main Component ---

const InsightsSection = () => {
  const [filter, setFilter] = useState("Todos");
  const [hoveredCard, setHoveredCard] = useState(null);

  const insights = useMemo(() => [
    {
        id: 1,
        title: "Aeropuerto Inteligente",
        subtitle: "Fast Lane con IA",
        description: "Asistente integral que guía desde el parqueo hasta la puerta de embarque.",
        category: "Aeropuertos",
        icon: Plane,
        stat: "-60% Tiempos de espera",
        tags: ["WhatsApp", "Kioscos"],
        color: "text-blue-400"
      },
      {
        id: 2,
        title: "Gobierno 311/911",
        subtitle: "Triaje Automático",
        description: "Clasificación de denuncias y creación de tickets automatizada entre instituciones.",
        category: "Gobierno",
        icon: Building2,
        stat: "3x Resolución casos",
        tags: ["Ruteo Inteligente", "SLA"],
        color: "text-purple-400"
      },
      {
        id: 3,
        title: "Salud Conectada",
        subtitle: "Cita + Adherencia",
        description: "Agenda inteligente con recordatorios y seguimiento de tratamiento para clínicas.",
        category: "Salud",
        icon: HeartPulse,
        stat: "+60% Adherencia",
        tags: ["Agenda IA", "Seguimiento"],
        color: "text-emerald-400"
      },
      {
        id: 4,
        title: "SOC Copilot",
        subtitle: "Ciberseguridad",
        description: "Análisis de incidentes y ejecución de playbooks de respuesta automática.",
        category: "Ciberseguridad",
        icon: Shield,
        stat: "-80% MTTR",
        tags: ["SIEM/EDR", "Playbooks"],
        color: "text-red-400"
      },
      {
        id: 5,
        title: "Tutor Omnicanal",
        subtitle: "Educación 4.0",
        description: "Asistente académico 24/7 para dudas y servicios estudiantiles personalizados.",
        category: "Educación",
        icon: GraduationCap,
        stat: "+35% Retención",
        tags: ["Soporte IA", "Personalización"],
        color: "text-yellow-400"
      },
      {
        id: 6,
        title: "Finanzas Autónomas",
        subtitle: "Cobro + Conciliación",
        description: "Negociación de planes de pago y conciliación contable automática.",
        category: "Finanzas",
        icon: Cpu,
        stat: "-55% Morosidad",
        tags: ["Cobros IA", "Conciliación"],
        color: "text-indigo-400"
      },
  ], []);

  const categories = useMemo(() => [
    { name: "Todos", icon: Sparkles },
    { name: "Aeropuertos", icon: Plane },
    { name: "Gobierno", icon: Building2 },
    { name: "Salud", icon: HeartPulse },
    { name: "Ciberseguridad", icon: Shield },
    { name: "Educación", icon: GraduationCap },
    { name: "Finanzas", icon: Cpu },
  ], []);

  const filtered = useMemo(() => {
    if (filter === "Todos") return insights;
    return insights.filter((i) => i.category === filter);
  }, [filter, insights]);

  return (
    <section className="relative py-32 w-full overflow-hidden bg-[#020205] text-white selection:bg-[#C4FF85] selection:text-black">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-[#C4FF85]/5 to-transparent pointer-events-none" />
      <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#C4FF85]/10 blur-[120px] rounded-full pointer-events-none" />
      <CircuitBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C4FF85] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4FF85]"></span>
              </span>
              <span className="text-xs font-semibold tracking-widest uppercase text-white/80">Casos de Uso RD</span>
            </div>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50"
          >
            Automatización <br className="hidden md:block" />
            <span className="text-white">Inteligente.</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed"
          >
            Transformamos operaciones complejas en experiencias fluidas.
            Selecciona una industria para ver el impacto.
          </motion.p>
        </div>

        {/* Filter Tabs - iOS Segmented Control Style */}
        <motion.div 
          className="flex justify-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-[24px] bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setFilter(cat.name)}
                className={`relative px-4 py-2.5 rounded-[20px] text-sm font-medium transition-all duration-300 outline-none flex items-center gap-2
                  ${filter === cat.name ? "text-black" : "text-white/60 hover:text-white"}`}
              >
                {filter === cat.name && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#C4FF85] rounded-[20px] shadow-[0_0_20px_-5px_rgba(196,255,133,0.4)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <cat.icon size={14} className={filter === cat.name ? "text-black" : "opacity-70"} />
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onHoverStart={() => setHoveredCard(item.id)}
                onHoverEnd={() => setHoveredCard(null)}
              >
                <GlassCard className="h-full flex flex-col p-8 group">
                  {/* Card Glow Effect */}
                  <div className={`absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-white/10 to-transparent blur-3xl rounded-full transition-opacity duration-500 ${hoveredCard === item.id ? "opacity-100" : "opacity-0"}`} />
                  
                  {/* Header: Icon & Category */}
                  <div className="flex justify-between items-start mb-8 relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#C4FF85] group-hover:text-black group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-[#C4FF85]/20">
                      <item.icon size={24} className="transition-colors duration-500" />
                    </div>
                    <TechBadge>{item.category}</TechBadge>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex-grow">
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[#C4FF85] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-white/50 mb-4 uppercase tracking-wider">{item.subtitle}</p>
                    <p className="text-white/70 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer: Stats & Tags */}
                  <div className="relative z-10 mt-auto pt-6 border-t border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                      <BarChart3 size={16} className="text-[#C4FF85]" />
                      <span className="text-[#C4FF85] font-semibold text-sm">{item.stat}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-xs text-white/40 bg-white/[0.02] px-2 py-1 rounded border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Arrow Interaction */}
                  <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                     <ArrowRight className="text-white" />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA Section - Apple Style Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute inset-0 bg-[#C4FF85]/20 blur-3xl -z-10 rounded-full opacity-20" />
          
          <GlassCard className="p-12 md:p-16 text-center border-white/10 overflow-hidden !rounded-[48px]">
            {/* Decorative Grid Background inside CTA */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#C4FF85] to-emerald-400 flex items-center justify-center mb-8 shadow-xl shadow-[#C4FF85]/20 animate-pulse-slow">
                <Rocket className="text-black" size={32} />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Listo para <span className="text-[#C4FF85]">escalar.</span>
              </h2>
              <p className="text-xl text-white/60 mb-10 max-w-xl">
                Implementación de pilotos funcionales en 4-6 semanas con ROI medible garantizado.
              </p>

              <form className="flex w-full max-w-md flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="tu@empresa.com"
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-[#C4FF85]/50 focus:bg-white/10 transition-all"
                />
                <button className="bg-[#C4FF85] text-black font-bold px-8 py-4 rounded-2xl hover:bg-[#b0f566] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-[#C4FF85]/20 flex items-center justify-center gap-2">
                  <span>Iniciar</span>
                  <ChevronRight size={18} />
                </button>
              </form>
            </div>
          </GlassCard>
        </motion.div>

      </div>
    </section>
  );
};

export default InsightsSection;
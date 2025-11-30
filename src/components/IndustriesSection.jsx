
"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

// Logos
import AwsLogo from "../assets/aws.png";
import AfpCrecerLogo from "../assets/afp-crecer.png";
import EpsCourierLogo from "../assets/eps-courier.png";
import AerodomLogo from "../assets/aerodom.png";
import OficinasFelixLogo from "../assets/oficinas-felix.png";
import ProCountLogo from "../assets/procount.png";
import DeltaComercialLogo from "../assets/delta-comercial.png";

/* ───────────────── Enhanced Circuit Backdrop ───────────────── */
function CircuitBackdrop() {
  // Generamos líneas de conexión aleatorias pero estéticas
  const paths = useMemo(() => [
    "M0,20 L20,20 L20,40 L40,40",
    "M100,80 L80,80 L80,60 L60,60",
    "M50,0 L50,20 L70,20 L70,50",
    "M10,90 L30,90 L30,70 L50,70",
    "M90,10 L70,10 L70,30 L40,30"
  ], []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="traceGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(196, 255, 133, 0)" />
            <stop offset="50%" stopColor="#C4FF85" />
            <stop offset="100%" stopColor="rgba(196, 255, 133, 0)" />
          </linearGradient>
        </defs>

        {/* Grid estático de fondo */}
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Líneas de circuito activas */}
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="url(#traceGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0, pathOffset: 0 }}
            animate={{ 
              pathLength: [0, 0.4, 0], 
              opacity: [0, 1, 0],
              pathOffset: [0, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5
            }}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}

/* ───────────────── Enhanced Marquee Strip ───────────────── */
function MarqueeRow({ items, duration = 25, reverse = false }) {
  const doubled = [...items, ...items, ...items]; // Triple buffer para pantallas ultra-wide

  return (
    <div className="relative overflow-hidden py-6 group/track">
      {/* Máscaras de desvanecimiento laterales */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0A0F2C] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0A0F2C] to-transparent z-10" />

      <motion.div
        className="flex gap-12 md:gap-24 items-center w-max"
        animate={{
          x: reverse ? [0, -1000] : [-1000, 0]
        }}
        transition={{
          duration: duration,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear"
        }}
        // Pausar animación al hacer hover para ver bien los logos
        style={{ willChange: "transform" }}
      >
        {doubled.map((c, idx) => (
          <div 
            key={`${c.name}-${idx}`}
            className="relative group/logo flex-shrink-0 cursor-default"
          >
            {/* Efecto Glow detrás del logo */}
            <div className="absolute -inset-4 bg-[#C4FF85]/20 rounded-full blur-xl opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
            
            <img
              src={c.img}
              alt={c.name}
              className="
                relative h-12 md:h-16 w-auto object-contain
                opacity-50 grayscale filter
                group-hover/logo:opacity-100 group-hover/logo:grayscale-0
                transition-all duration-500 ease-out
                transform group-hover/logo:scale-110
              "
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* ───────────────── Main Section Component ───────────────── */
export default function IndustriesSection() {
  const clients = useMemo(
    () => [
      { name: "AFP Crecer", img: AfpCrecerLogo },
      { name: "EPS Courier", img: EpsCourierLogo },
      { name: "Aerodom", img: AerodomLogo },
      { name: "Oficinas Félix", img: OficinasFelixLogo },
      { name: "ProCount", img: ProCountLogo },
      { name: "Delta Comercial", img: DeltaComercialLogo },
    ],
    []
  );

  return (
    <section id="industrias" className="relative py-32 overflow-hidden bg-[#020410]">
      {/* 1. Capas de Fondo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,#1a2342,transparent_70%)]" />
      <CircuitBackdrop />

      {/* Orbes de luz ambiental */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#C4FF85]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-6 z-10">
        
        {/* 2. Header de la Sección */}
        <div className="text-center mb-20">
          {/* Badge AWS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:border-[#C4FF85]/50 transition-colors cursor-default"
          >
            <img src={AwsLogo} alt="AWS" className="h-4 w-auto" />
            <div className="h-4 w-px bg-white/20" />
            <span className="text-xs font-medium text-[#C4FF85] tracking-wide uppercase">Infrastructure Partner</span>
          </motion.div>

          {/* Título */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Potenciando a los <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#C4FF85] to-white bg-[length:200%_auto] animate-gradient">
              Líderes de la Industria
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto"
          >
            Empresas que confían su escalabilidad, seguridad y automatización en nuestra arquitectura de nube.
          </motion.p>
        </div>

        {/* 3. Contenedor de Logos (Estilo Panel de Control) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl border border-white/10 bg-[#0A0F2C]/50 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/50"
        >
          {/* Scan Line Animation Overlay */}
          <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden opacity-20">
             <div className="w-full h-[2px] bg-[#C4FF85] shadow-[0_0_15px_#C4FF85] animate-scanline" />
          </div>

          <div className="py-8 flex flex-col gap-4">
            <MarqueeRow items={clients} duration={40} />
            <MarqueeRow items={clients} duration={45} reverse />
          </div>

          {/* Decoraciones de esquina (HUD Style) */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C4FF85]/30 rounded-tl-2xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#C4FF85]/30 rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#C4FF85]/30 rounded-bl-2xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C4FF85]/30 rounded-br-2xl" />
        </motion.div>

        {/* 4. Footer Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 border-t border-white/5 pt-10">
            {[
                { label: "Uptime Garantizado", val: "99.99%" },
                { label: "Request / Seg", val: "10k+" },
                { label: "Datos Procesados", val: "50TB+" },
                { label: "Soporte Activo", val: "24/7" },
            ].map((stat, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="text-center"
                >
                    <div className="text-2xl font-bold text-white mb-1">{stat.val}</div>
                    <div className="text-xs text-[#C4FF85] uppercase tracking-wider">{stat.label}</div>
                </motion.div>
            ))}
        </div>

      </div>

      {/* Global Styles for Animations */}
      <style jsx global>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(500px); opacity: 0; }
        }
        .animate-scanline {
          animation: scanline 4s linear infinite;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 6s ease infinite;
        }
      `}</style>
    </section>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  X,
  ArrowRight,
  Sparkles,
  Cloud,
  Cpu,
  Bot,
  Zap,
  LayoutDashboard,
  Eye,
  PlayCircle,
  Rocket,
  Users,
  Briefcase,
  Building2,
  CalendarClock,
} from "lucide-react";
import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import MethodicaLogo from "../assets/Methodicalogo.png";
import DemoVideo from "../assets/Videodemostrativo.mp4";
import DemoVideo2 from "../assets/Video2.mp4";
import AmazonConnectVideo from "../assets/Amazonconnect.mp4";

/* =========================================================================
   Circuito Integrado - Más sutil y unificado
   =======================================================================*/
const IntegratedCircuit = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg
        className="w-full h-full opacity-30"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C4FF85" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#C4FF85" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        <motion.path
          d="M100 150 H400 V250 H700 V350 H250 V450 H800 V550 H350 V650"
          fill="none"
          stroke="url(#circuitGrad)"
          strokeWidth="2"
          strokeDasharray="6 12"
          strokeLinecap="round"
          initial={{ strokeDashoffset: 1000 }}
          animate={{
            strokeDashoffset: 0,
            transition: { duration: 8, ease: "linear", repeat: Infinity },
          }}
        />

        {[
          [100, 150],
          [400, 150],
          [400, 250],
          [700, 250],
          [700, 350],
          [250, 350],
          [250, 450],
          [800, 450],
          [800, 550],
          [350, 550],
          [350, 650],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="2"
            fill="#C4FF85"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}
      </svg>
    </div>
  );
};

/* =========================================================================
   Marcos premium de video
   =======================================================================*/
const IphoneFrameMinimal = ({ children, className = "" }) => (
  <motion.div
    initial={{ scale: 0.97, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.5, type: "spring" }}
    className={`relative mx-auto rounded-[2rem] bg-neutral-900 border border-neutral-800 shadow-[0_20px_40px_rgba(0,0,0,0.6)] ${className}`}
    style={{
      boxShadow: `
        0 20px 40px rgba(0,0,0,0.6),
        0 2px 4px rgba(0,0,0,0.8),
        inset 0 0 0 1px rgba(255,255,255,0.06)
      `,
      padding: "1rem",
    }}
  >
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-neutral-800 rounded-b-2xl z-20 shadow-[0_8px_20px_rgba(0,0,0,0.8)]" />
    <div className="relative bg-black rounded-[1.5rem] overflow-hidden aspect-[9/19]">
      {children}
    </div>
    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-neutral-600 rounded-full" />
  </motion.div>
);

const MacWindowFrame = ({
  children,
  className = "",
  aspectClass = "aspect-[16/9]",
}) => (
  <motion.div
    initial={{ scale: 0.97, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.5, type: "spring" }}
    className={`relative mx-auto rounded-2xl bg-[#1e242e] border border-white/10 shadow-[0_32px_120px_rgba(0,0,0,0.8)] overflow-hidden backdrop-blur-sm ${className}`}
  >
    <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-[#2a303d]">
      <div className="flex items-center gap-1">
        <span
          className="w-2.5 h-2.5 rounded-full border border-black/20"
          style={{ backgroundColor: "#ff5f57" }}
        />
        <span
          className="w-2.5 h-2.5 rounded-full border border-black/20"
          style={{ backgroundColor: "#febc2e" }}
        />
        <span
          className="w-2.5 h-2.5 rounded-full border border-black/20"
          style={{ backgroundColor: "#28c840" }}
        />
      </div>
      <div className="text-[11px] text-white/40 truncate">preview.mov</div>
    </div>

    <div className={`relative bg-black ${aspectClass} w-full overflow-hidden`}>
      {children}
    </div>
  </motion.div>
);

/* =========================================================================
   HeroSection - Unificado con videos integrados + MARCOS + NOTCH DASHBOARD
   =======================================================================*/
const HeroSection = () => {
  const navigate = useNavigate();

  const [expandedVideo, setExpandedVideo] = useState(null);
  const [activeVideo, setActiveVideo] = useState(0);

  // Notch (Dynamic Island)
  const [notchOpen, setNotchOpen] = useState(false);

  const videos = useMemo(
    () => [
      {
        key: "main",
        src: DemoVideo,
        title: "Sistemas Empresariales",
        description:
          "Plataformas core y facturación electrónica en AWS con alta disponibilidad y escalabilidad.",
        features: [
          "Arquitectura Cloud Native",
          "Alta disponibilidad",
          "Escalabilidad automática",
        ],
        icon: Cloud,
        device: "desktop",
        isVertical: false,
      },
      {
        key: "connect",
        src: AmazonConnectVideo,
        title: "Contact Center IA",
        description:
          "Amazon Connect con inteligencia artificial y automatización de flujos conversacionales.",
        features: ["Omnicanal", "Analítica en tiempo real", "IVR Inteligente"],
        icon: Bot,
        device: "desktop",
        isVertical: false,
      },
      {
        key: "ai",
        src: DemoVideo2,
        title: "Automatización con IA",
        description:
          "Chatbots y asistentes inteligentes para WhatsApp, web y voz con AWS Bedrock.",
        features: ["WhatsApp Business", "Voice & Chat", "Agentes IA"],
        icon: Cpu,
        device: "phone",
        isVertical: true,
      },
    ],
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveVideo((prev) => (prev + 1) % videos.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [videos.length]);

  const currentVideo = videos[activeVideo];

  const closeVideo = useCallback(() => setExpandedVideo(null), []);

  const dashboardItems = useMemo(
    () => [
      {
        label: "Ver servicio",
        desc: "Lo que hacemos",
        icon: Eye,
        onClick: () => navigate("/servicios"),
      },
      {
        label: "Ver demo",
        desc: "Video & preview",
        icon: PlayCircle,
        onClick: () => navigate("/demo"),
      },
      {
        label: "Probar demo",
        desc: "Abrir modal",
        icon: Rocket,
        onClick: () => setExpandedVideo(currentVideo.key),
      },
      {
        label: "Clientes",
        desc: "Casos reales",
        icon: Users,
        onClick: () => navigate("/clientes"),
      },
      {
        label: "Futuros Proyectos",
        desc: "Roadmap",
        icon: Briefcase,
        onClick: () => navigate("/proyectos"),
      },
      {
        label: "Conoce nuestro team",
        desc: "Equipo",
        icon: LayoutDashboard,
        onClick: () => navigate("/team"),
      },
      {
        label: "Ver oficinas",
        desc: "Ubicación",
        icon: Building2,
        onClick: () => navigate("/oficinas"),
      },
      {
        label: "Agendar una cita",
        desc: "Reserva",
        icon: CalendarClock,
        onClick: () => navigate("/cita"),
      },
    ],
    [currentVideo.key, navigate]
  );

  const renderFramedVideo = (video) => {
    if (video.device === "phone") {
      return (
        <IphoneFrameMinimal className="w-full max-w-[280px] md:max-w-[320px]">
          <video
            src={video.src}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        </IphoneFrameMinimal>
      );
    }

    return (
      <MacWindowFrame
        className="w-full max-w-full"
        aspectClass={video.isVertical ? "aspect-[9/19]" : "aspect-[16/9]"}
      >
        <video
          src={video.src}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      </MacWindowFrame>
    );
  };

  const NotchDashboard = () => (
    <motion.div
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
      onMouseEnter={() => setNotchOpen(true)}
      onMouseLeave={() => setNotchOpen(false)}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className={[
          "relative overflow-hidden",
          "border border-white/10",
          "bg-white/6 backdrop-blur-2xl",
          "shadow-[0_18px_60px_rgba(0,0,0,0.55)]",
          notchOpen ? "rounded-3xl" : "rounded-full",
          notchOpen ? "w-[92vw] sm:w-[760px]" : "w-[92vw] sm:w-[520px]",
        ].join(" ")}
      >
        {/* brillo y borde iOS */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/12 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-[#C4FF85]/35 to-transparent" />

        <div className={notchOpen ? "px-3 py-3" : "px-3 py-2"}>
          {/* Header (compact + controles) */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 pl-1">
              <div className="w-9 h-9 rounded-full border border-white/10 bg-black/20 flex items-center justify-center overflow-hidden">
                <img
                  src={MethodicaLogo}
                  alt="Methodica"
                  className="h-5 w-auto opacity-95"
                />
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-white/90 text-xs font-medium tracking-wider">
                  METHODICA
                </div>
                <div className="text-[#BBBBBF]/80 text-[11px] font-light">
                  Dashboard
                </div>
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 text-[11px] text-[#BBBBBF]/80 font-light px-3 py-1 rounded-full border border-white/10 bg-black/10">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C4FF85]" />
                LIVE
              </div>

              {/* Toggle bien para móvil */}
              <button
                type="button"
                onClick={() => setNotchOpen((v) => !v)}
                className="px-3 py-2 rounded-full border border-white/10 hover:border-[#C4FF85]/30 bg-black/10 hover:bg-white/5 text-xs text-[#BBBBBF] hover:text-[#C4FF85] transition"
              >
                {notchOpen ? "Cerrar" : "Abrir"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/cita")}
                className="px-3 py-2 rounded-full bg-[#C4FF85] text-[#0A0B14] text-xs font-semibold hover:brightness-105 transition"
              >
                Agendar
              </button>
            </div>
          </div>

          {/* Compacto: accesos rápidos */}
          {!notchOpen && (
            <div className="mt-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                {
                  label: "Servicios",
                  icon: Eye,
                  onClick: () => navigate("/servicios"),
                },
                {
                  label: "Demo",
                  icon: PlayCircle,
                  onClick: () => navigate("/demo"),
                },
                {
                  label: "Probar",
                  icon: Rocket,
                  onClick: () => setExpandedVideo(currentVideo.key),
                },
                { label: "Team", icon: Users, onClick: () => navigate("/team") },
              ].map((it, idx) => {
                const Icon = it.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={it.onClick}
                    className="group flex items-center gap-2 px-3 py-2 rounded-full border border-white/10 hover:border-[#C4FF85]/30 bg-black/10 hover:bg-white/5 transition whitespace-nowrap"
                    aria-label={it.label}
                  >
                    <Icon className="w-4 h-4 text-[#C4FF85]" />
                    <span className="text-xs text-[#BBBBBF] group-hover:text-white transition">
                      {it.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Expandido: todos los accesos */}
          <AnimatePresence>
            {notchOpen && (
              <motion.div
                key="expanded"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.18 }}
                className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {dashboardItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        item.onClick();
                        setNotchOpen(false);
                      }}
                      className="group text-left px-3 py-2 rounded-2xl border border-white/10 hover:border-[#C4FF85]/30 bg-black/10 hover:bg-white/5 transition"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center bg-black/20 group-hover:border-[#C4FF85]/30 transition">
                          <Icon className="w-4 h-4 text-[#C4FF85]" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs text-white/90 font-light truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[#BBBBBF]/80 font-light truncate">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <>
      {/* NOTCH DASHBOARD (iOS Style) */}
      <NotchDashboard />

      {/* Hero Principal Unificado */}
      <section className="relative min-h-screen bg-[#0A0B14] text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0B14] via-[#1a1f4d] to-[#04050b]" />
        <IntegratedCircuit />

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C4FF85]/5 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#28306C]/10 rounded-full blur-3xl opacity-20" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="min-h-screen flex flex-col justify-center py-16">
            {/* Header Integrado */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="flex justify-center mb-8"
              >
                <img
                  src={MethodicaLogo}
                  alt="Methodica"
                  className="h-20 object-contain opacity-90"
                />
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                Methodica
                <br />
                <span className="text-[#C4FF85]">Technology</span>
              </h1>

              <motion.div
                className="flex items-center justify-center gap-3 text-[#C4FF85] mb-6"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-5 h-5" />
                <span className="text-lg font-medium">
                  ARQUITECTURA CLOUD + IA
                </span>
                <Sparkles className="w-5 h-5" />
              </motion.div>

              <p className="text-white/70 text-xl max-w-3xl mx-auto leading-relaxed">
                Transformamos complejidad en ventaja competitiva mediante
                sistemas empresariales inteligentes en AWS.
              </p>
            </motion.div>

            {/* Grid Principal Integrado */}
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              {/* Video Grande Integrado CON MARCO */}
              <motion.div
                id="demo"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative group cursor-pointer"
                onClick={() => setExpandedVideo(currentVideo.key)}
              >
                <motion.div whileHover={{ scale: 1.01 }} className="relative">
                  {renderFramedVideo(currentVideo)}

                  {/* Overlay encima del frame */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between p-6 pointer-events-none">
                    <div className="pointer-events-auto">
                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedVideo(currentVideo.key);
                        }}
                        whileHover={{ scale: 1.1 }}
                        className="w-14 h-14 bg-white/95 rounded-full flex items-center justify-center shadow-2xl"
                      >
                        <Play className="w-6 h-6 text-black ml-1" />
                      </motion.button>
                    </div>

                    <div className="flex items-center gap-2">
                      <currentVideo.icon className="w-6 h-6 text-[#C4FF85]" />
                      <span className="text-white text-sm font-medium">
                        {currentVideo.title}
                      </span>
                    </div>
                  </div>

                  {/* Indicadores */}
                  <div className="absolute bottom-4 left-4 flex gap-1 pointer-events-auto">
                    {videos.map((_, index) => (
                      <button
                        key={index}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveVideo(index);
                        }}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === activeVideo ? "bg-white" : "bg-white/30"
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </motion.div>

              {/* Contenido Integrado */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#C4FF85]/10 rounded-lg flex items-center justify-center border border-[#C4FF85]/20">
                      <currentVideo.icon className="w-5 h-5 text-[#C4FF85]" />
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white">
                        {currentVideo.title}
                      </h2>
                      <p className="text-[#C4FF85] text-sm font-medium mt-1">
                        SOLUCIÓN EN PRODUCCIÓN
                      </p>
                    </div>
                  </div>

                  <p className="text-xl text-white/60 leading-relaxed">
                    {currentVideo.description}
                  </p>
                </div>

                {/* Features Integradas */}
                <div className="space-y-4">
                  {currentVideo.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#C4FF85]/20 transition-all"
                    >
                      <div className="w-2 h-2 rounded-full bg-[#C4FF85] flex-shrink-0" />
                      <span className="text-white/80 text-lg">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTAs Integrados */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-wrap gap-4 pt-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setExpandedVideo(currentVideo.key)}
                    className="flex items-center gap-3 bg-[#C4FF85] text-[#0A0B14] px-8 py-4 rounded-xl font-semibold text-lg hover:brightness-105 transition-all flex-1 min-w-[200px] justify-center"
                  >
                    <Play className="w-5 h-5" />
                    Ver Demo Completa
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 border border-white/20 text-white px-8 py-4 rounded-xl font-medium text-lg bg-white/5 hover:bg-white/10 transition-all flex-1 min-w-[200px] justify-center"
                  >
                    <ArrowRight className="w-5 h-5" />
                    Más Información
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>

            {/* Indicadores de Confianza Integrados */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-20"
            >
              {[
                { value: "99.99%", label: "Uptime Garantizado", icon: Zap },
                { value: "AWS", label: "Advanced Partner", icon: Cloud },
                { value: "<2ms", label: "Latencia Global", icon: Cpu },
                { value: "24/7", label: "Soporte Especializado", icon: Bot },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-[#C4FF85]/20 transition-all"
                >
                  <stat.icon className="w-8 h-8 text-[#C4FF85] mx-auto mb-3" />
                  <div className="text-[#C4FF85] text-2xl font-bold mb-1">
                    {stat.value}
                  </div>
                  <div className="text-white/60 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modal de Video Integrado */}
      <AnimatePresence>
        {expandedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={closeVideo}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-6xl w-full bg-[#0A0B14] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#C4FF85] rounded-lg flex items-center justify-center">
                    <Cloud className="w-5 h-5 text-[#0A0B14]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-xl">
                      {videos.find((v) => v.key === expandedVideo)?.title}
                    </h3>
                    <p className="text-white/60 text-sm">
                      {videos.find((v) => v.key === expandedVideo)?.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeVideo}
                  className="text-white/50 hover:text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6">
                <div className="relative rounded-lg overflow-hidden bg-black">
                  <video
                    src={videos.find((v) => v.key === expandedVideo)?.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full h-auto max-h-[70vh]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeroSection;

import { useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Rocket,
  Layers,
  Shield,
  Bot,
  Cloud,
  Database,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

function GlassCard({ children, className = "" }) {
  return (
    <div
      className={
        "rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md shadow-[0_20px_80px_rgba(0,0,0,0.55)] " +
        className
      }
    >
      {children}
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70">
      {children}
    </span>
  );
}

function StatusChip({ status }) {
  const map = {
    "En diseño": "bg-white/10 text-white/80 border-white/15",
    "En desarrollo": "bg-[#C4FF85]/10 text-[#C4FF85] border-[#C4FF85]/20",
    "Próximo": "bg-white/5 text-white/70 border-white/10",
    "Piloto": "bg-[#C4FF85]/10 text-[#C4FF85] border-[#C4FF85]/20",
  };

  return (
    <span
      className={
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold " +
        (map[status] || "bg-white/5 text-white/70 border-white/10")
      }
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
}

function ProgressBar({ value = 0 }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between text-[11px] text-white/45">
        <span>Progreso</span>
        <span>{v}%</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#C4FF85]"
          style={{ width: `${v}%` }}
        />
      </div>
    </div>
  );
}

function ProjectCard({ p, index, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.04 * index }}
      className="h-full"
    >
      <GlassCard className="p-6 h-full">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#C4FF85]/10 border border-[#C4FF85]/20 flex items-center justify-center">
              <p.icon className="w-5 h-5 text-[#C4FF85]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {p.title}
                </h3>
                <StatusChip status={p.status} />
              </div>
              <p className="text-white/65 mt-2 leading-relaxed">
                {p.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={() => onOpen?.(p)}
            className="shrink-0 rounded-2xl border border-white/12 bg-white/5 px-3 py-2 text-white/80 hover:bg-white/10 transition inline-flex items-center gap-2"
            title="Ver"
          >
            <ExternalLink size={16} />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
        </div>

        <ProgressBar value={p.progress} />

        <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
          <span>{p.horizon}</span>
          <span className="text-[#C4FF85]/90 font-semibold">
            {p.kpi}
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function ProyectosPage() {
  const navigate = useNavigate();

  const projects = useMemo(
    () => [
      {
        id: "p1",
        title: "Contact Center Inteligente (Amazon Connect)",
        subtitle:
          "Flujos, IVR, grabaciones y analítica en tiempo real con integración a CRM y WhatsApp.",
        status: "En diseño",
        icon: Cloud,
        tags: ["Connect", "Lex/Polly", "KPIs", "Integraciones"],
        progress: 22,
        horizon: "Q1–Q2",
        kpi: "Mejorar NPS",
      },
      {
        id: "p2",
        title: "Plataforma de Facturación & Cobros",
        subtitle:
          "Módulo de billing con automatización, reportes, conciliación y APIs para terceros.",
        status: "En desarrollo",
        icon: Database,
        tags: ["APIs", "Automatización", "Reportes", "Roles"],
        progress: 48,
        horizon: "Q2",
        kpi: "Reducir fricción",
      },
      {
        id: "p3",
        title: "Chatbots & Asistentes IA",
        subtitle:
          "Asistentes para ventas/soporte con base de conocimiento, handoff y trazabilidad.",
        status: "Piloto",
        icon: Bot,
        tags: ["IA", "RAG", "Handoff", "Multicanal"],
        progress: 60,
        horizon: "Q1",
        kpi: "Reducir tiempos",
      },
      {
        id: "p4",
        title: "Seguridad Gestionada y Hardening",
        subtitle:
          "Políticas, controles de acceso, observabilidad y respuesta a incidentes por capas.",
        status: "Próximo",
        icon: Shield,
        tags: ["IAM", "Hardening", "Monitoreo", "Auditoría"],
        progress: 10,
        horizon: "Q2–Q3",
        kpi: "Riesgo ↓",
      },
      {
        id: "p5",
        title: "Suite de Observabilidad (KPIs + Alertas)",
        subtitle:
          "Dashboards ejecutivos, SLOs, alertas accionables y salud del sistema 24/7.",
        status: "En diseño",
        icon: Layers,
        tags: ["SLO/SLA", "Alertas", "Dashboards", "Operación"],
        progress: 28,
        horizon: "Q1–Q2",
        kpi: "MTTR ↓",
      },
    ],
    []
  );

  const openProject = useCallback((p) => {
    // por ahora: solo scroll arriba / placeholder
    // luego aquí puedes navegar a /proyectos/:id si quieres (rutas dinámicas)
    console.log("Open project:", p);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0A0B14] text-white">
      {/* background */}
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_0%,rgba(196,255,133,0.10),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_80%_20%,rgba(40,48,108,0.20),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(196,255,133,0.9) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(196,255,133,0.9) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 mb-10">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 transition"
          >
            <ArrowLeft size={18} />
            Volver
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-white/60">
            <span className="w-2 h-2 rounded-full bg-[#C4FF85] animate-pulse shadow-[0_0_10px_rgba(196,255,133,0.6)]" />
            Roadmap activo
          </div>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C4FF85]/10 border border-[#C4FF85]/20 mb-5">
            <Rocket className="w-4 h-4 text-[#C4FF85]" />
            <span className="text-[#C4FF85] text-xs font-semibold tracking-[0.22em] uppercase">
              Roadmap
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-light tracking-tight">
            Futuros Proyectos
          </h1>
          <p className="text-white/65 mt-3 text-lg max-w-2xl">
            Lo que viene en Methodica: automatización, cloud, seguridad y operación
            real en producción.
          </p>
        </motion.div>

        {/* CTA strip */}
        <GlassCard className="p-6 mb-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="text-white font-semibold">
                ¿Quieres ver un demo en vivo?
              </div>
              <div className="text-white/60 text-sm mt-1">
                Te enseñamos el flujo y la arquitectura según tu caso de uso.
              </div>
            </div>

            <button
              onClick={() => navigate("/cita")}
              className="rounded-2xl bg-[#C4FF85] text-[#0A0B14] font-semibold px-5 py-3 hover:bg-[#A8FF66] transition inline-flex items-center gap-2"
            >
              Agendar cita <ArrowRight size={18} />
            </button>
          </div>
        </GlassCard>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, idx) => (
            <ProjectCard key={p.id} p={p} index={idx} onOpen={openProject} />
          ))}
        </div>

        <div className="mt-10 text-xs text-white/45">
          * Estos elementos son roadmap y pueden ajustarse según prioridad de clientes y
          operación.
        </div>
      </div>
    </div>
  );
}

import React, { useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Play,
  X,
  Video,
  Sparkles,
  ShieldCheck,
  Clock,
  ExternalLink,
} from "lucide-react";

// OJO: este archivo está en src/components/conexiones
// por eso es ../../assets/...
import DemoPlayback from "../../assets/videoplayback.mp4";
import Demo2 from "../../assets/Video2.mp4";
import DemoShowcase from "../../assets/Videodemostrativo.mp4";
import DemoAmazonConnect from "../../assets/Amazonconnect.mp4";

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function GlowBg() {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0A0B14] to-[#050510]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_18%_0%,rgba(196,255,133,0.12),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_85%_20%,rgba(40,48,108,0.20),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(196,255,133,1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(196,255,133,1) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute -top-40 left-1/3 w-[46rem] h-[24rem] bg-[#C4FF85]/10 blur-[120px] rounded-full" />
      <div className="absolute -bottom-40 right-1/4 w-[46rem] h-[24rem] bg-[#28306C]/18 blur-[120px] rounded-full" />
    </>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold tracking-wide text-white/70">
      {children}
    </span>
  );
}

function NotchBar({ onBack }) {
  return (
    <div className="sticky top-4 z-30 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-[0_18px_70px_rgba(0,0,0,0.55)]">
          {/* “notch” center */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            <div className="h-6 w-40 rounded-full bg-black/70 border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.6)]" />
          </div>

          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white/80 hover:bg-white/10 transition"
            >
              <ArrowLeft size={18} />
              Volver
            </button>

            <div className="hidden sm:flex items-center gap-2 text-white/70 text-sm">
              <span className="w-2 h-2 rounded-full bg-[#C4FF85] animate-pulse shadow-[0_0_12px_rgba(196,255,133,0.8)]" />
              Demo Center • Methodica
            </div>

            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white/80 hover:bg-white/10 transition"
            >
              Home <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function DemoCard({ demo, onOpen }) {
  return (
    <motion.button
      onClick={() => onOpen(demo)}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.99 }}
      className="group text-left relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-sm
                 shadow-[0_18px_70px_rgba(0,0,0,0.55)] hover:border-[#C4FF85]/25 transition"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="absolute -inset-10 bg-[#C4FF85]/8 blur-3xl rounded-full" />
      </div>

      <div className="relative p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <Clock size={14} className="text-[#C4FF85]" />
              {demo.meta}
            </div>
            <h3 className="mt-2 text-xl font-semibold text-white tracking-tight">
              {demo.title}
            </h3>
            <p className="mt-2 text-white/65 leading-relaxed">
              {demo.description}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-[#C4FF85]/20 bg-[#C4FF85]/10 p-3">
            <Video className="w-5 h-5 text-[#C4FF85]" />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {demo.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-[#C4FF85] text-sm font-semibold">
            <Play size={16} />
            Ver demo
          </div>

          <div className="text-[11px] uppercase tracking-[0.2em] text-white/45">
            {demo.status}
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function DemoModal({ demo, open, onClose }) {
  return (
    <AnimatePresence>
      {open && demo && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0A0B14] shadow-[0_30px_120px_rgba(0,0,0,0.75)]"
            initial={{ y: 20, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white/80 hover:bg-white/10 transition"
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>

            <div className="p-6 md:p-7 border-b border-white/10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/[0.05] border border-white/10">
                    <Sparkles className="w-4 h-4 text-[#C4FF85]" />
                    <span className="text-[#C4FF85] text-xs font-semibold tracking-widest">
                      DEMO PREVIEW
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl md:text-3xl font-bold text-white">
                    {demo.title}
                  </h2>
                  <p className="mt-2 text-white/65 max-w-3xl">{demo.description}</p>
                </div>

                <div className="hidden md:flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#C4FF85]" />
                  <span className="text-white/60 text-sm">{demo.status}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {demo.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </div>

            <div className="p-4 md:p-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                <video
                  src={demo.video}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="mt-4 text-xs text-white/45">
                Tip: si no se reproduce, prueba “controls” y verifica que el video esté en <code className="text-white/70">src/assets</code>.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function DemoPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const demos = useMemo(
    () => [
      {
        id: "connect",
        title: "Amazon Connect • Contact Center",
        description:
          "Demostración de call flows, experiencia de agente y automatización para soporte/ventas.",
        video: DemoAmazonConnect,
        tags: ["AWS", "Voice", "IVR", "Omnicanal"],
        status: "Listo para demo",
        meta: "Actualizado recientemente",
      },
      {
        id: "product",
        title: "Plataforma • Demo General",
        description:
          "Tour de producto: módulos, experiencia de usuario y arquitectura diseñada para producción.",
        video: DemoShowcase,
        tags: ["Producto", "UX", "Escalable"],
        status: "En iteración",
        meta: "Preview",
      },
      {
        id: "playback",
        title: "Operación • Video Preview",
        description:
          "Vista rápida de operación, performance y entrega visual tipo “pitch demo”.",
        video: DemoPlayback,
        tags: ["Operaciones", "KPIs", "Observabilidad"],
        status: "Preview",
        meta: "Video",
      },
      {
        id: "demo2",
        title: "Demo 2 • Showcase",
        description:
          "Segundo demo con enfoque en automatización, integraciones y flujos end-to-end.",
        video: Demo2,
        tags: ["Automatización", "APIs", "Integraciones"],
        status: "Listo para demo",
        meta: "Showcase",
      },
    ],
    []
  );

  const openDemo = useCallback((d) => setSelected(d), []);
  const closeDemo = useCallback(() => setSelected(null), []);

  return (
    <div className="min-h-screen relative overflow-hidden text-white">
      <GlowBg />

      <NotchBar onBack={() => navigate("/")} />

      <div className="relative px-6 pt-10 pb-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="pt-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Ver demo
            </h1>
            <p className="text-white/65 mt-3 text-lg max-w-2xl leading-relaxed">
              Selecciona un demo para reproducirlo. Esto está pensado para enseñar
              producto rápido, claro y con estética fina.
            </p>
          </motion.div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {demos.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: clamp(i * 0.06, 0, 0.3) }}
              >
                <DemoCard demo={d} onOpen={openDemo} />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-sm p-5 text-white/70 text-sm">
            <span className="text-[#C4FF85] font-semibold">Tip rápido:</span>{" "}
            si alguna tarjeta sale “sin video”, revisa que el nombre del archivo
            en <code className="text-white/80">src/assets</code> coincida 1:1 y
            que la importación use <code className="text-white/80">../../assets/</code>.
          </div>
        </div>
      </div>

      <DemoModal demo={selected} open={!!selected} onClose={closeDemo} />
    </div>
  );
}

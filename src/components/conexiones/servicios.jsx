import React, { useMemo, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Cloud,
  FileText,
  Wrench,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  MessageSquare,
  Workflow,
  Database,
  Settings,
  BadgeDollarSign,
  Zap,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Image as ImageIcon,
  LayoutGrid,
  Home,
} from "lucide-react";

import MethodicaLogo from "../../assets/Methodicalogo.png";

/* ===========================
   Motion + Utils
=========================== */
const ease = [0.25, 0.1, 0.25, 1];
const transition = { duration: 0.45, ease };

const priceFmt = (n) => {
  try {
    return new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `RD$ ${Number(n || 0).toLocaleString("es-DO")}`;
  }
};

const useLockBodyScroll = (locked) => {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
};

/* ===========================
   UI atoms (minimal)
=========================== */
const Pill = ({ children, className = "" }) => (
  <span
    className={`inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/70 ${className}`}
  >
    {children}
  </span>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full bg-zinc-800/50 border border-zinc-700/50 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
    {children}
  </span>
);

const PrimaryBtn = ({ children, className = "", ...props }) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#C4FF85] px-6 py-3 text-sm font-semibold text-black transition active:scale-95 hover:brightness-110 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const GhostBtn = ({ children, className = "", ...props }) => (
  <button
    className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition active:scale-95 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const GlassPanel = ({ children, className = "" }) => (
  <div
    className={`rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-md shadow-[0_20px_80px_rgba(0,0,0,0.55)] ${className}`}
  >
    {children}
  </div>
);

/* ===========================
   Media blocks
=========================== */
function MediaPlaceholder({ kind = "video" }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center text-zinc-600">
      <div className="rounded-full bg-zinc-800 p-3 border border-white/5">
        {kind === "video" ? (
          <Play className="w-4 h-4" />
        ) : (
          <ImageIcon className="w-4 h-4" />
        )}
      </div>
      <span className="mt-2 text-[10px] uppercase tracking-widest opacity-50">
        Asset pendiente
      </span>
    </div>
  );
}

function MediaBlock({ media }) {
  const hasVideo = Boolean(media?.videoSrc);
  const imgs = media?.images || [];

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-zinc-900 border border-white/10">
        {hasVideo ? (
          <video
            src={media.videoSrc}
            poster={media.poster}
            controls
            className="h-full w-full object-cover"
          />
        ) : (
          <MediaPlaceholder kind="video" />
        )}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/0 via-black/0 to-black/25" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-900 border border-white/10"
          >
            {imgs[idx] ? (
              <img
                src={imgs[idx]}
                alt={`Media ${idx + 1}`}
                className="h-full w-full object-cover opacity-90 hover:opacity-100 transition"
              />
            ) : (
              <MediaPlaceholder kind="image" />
            )}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/0 via-black/0 to-black/20" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===========================
   Card Story
=========================== */
function ServiceStoryCard({ s, onOpenDetails, onNext, onPrev }) {
  const Icon = s.icon;

  return (
    <GlassPanel className="relative w-full overflow-hidden">
      {/* top glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#C4FF85]/12 via-transparent to-transparent opacity-60" />

      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C4FF85] text-black">
              <Icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-white text-2xl md:text-3xl font-bold tracking-tight truncate">
                  {s.title}
                </h2>
                <Pill className="text-[#C4FF85] border-[#C4FF85]/20 bg-[#C4FF85]/10">
                  {s.subtitle}
                </Pill>
              </div>
              <p className="mt-2 text-sm md:text-base text-white/60 leading-relaxed max-w-2xl">
                {s.summary}
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onPrev}
              className="h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition grid place-items-center"
              aria-label="Anterior"
              type="button"
            >
              <ChevronLeft className="w-5 h-5 text-white/70" />
            </button>
            <button
              onClick={onNext}
              className="h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition grid place-items-center"
              aria-label="Siguiente"
              type="button"
            >
              <ChevronRight className="w-5 h-5 text-white/70" />
            </button>
          </div>
        </div>

        <div className="mt-7 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <MediaBlock media={s.media} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
              <div className="flex items-center gap-2 text-sm text-white/80 font-medium">
                <BadgeDollarSign className="w-4 h-4 text-[#C4FF85]" />
                Precio base
              </div>

              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-widest text-white/35">
                    Desde
                  </div>
                  <div className="text-2xl font-black text-white font-mono">
                    {priceFmt(s.price.from)}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-widest text-white/35">
                    Nota
                  </div>
                  <div className="text-xs text-white/55 max-w-[220px] leading-relaxed">
                    {s.price.note}
                  </div>
                </div>
              </div>

              {s.price.maintenance && (
                <div className="mt-5 pt-5 border-t border-white/10 flex items-start justify-between gap-3">
                  <div className="text-xs text-white/55">
                    <span className="text-white/80 font-semibold">
                      Mantenimiento:
                    </span>{" "}
                    {s.price.maintenance.note}
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-white/35">/ mes</div>
                    <div className="text-sm font-bold text-[#C4FF85] font-mono">
                      {priceFmt(s.price.maintenance.amount)}
                    </div>
                  </div>
                </div>
              )}

              {s.price.bundles?.length ? (
                <div className="mt-5 pt-5 border-t border-white/10 space-y-2">
                  {s.price.bundles.map((b) => (
                    <div
                      key={b.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-white/60">{b.label}</span>
                      <span className="text-[#C4FF85] font-mono font-bold">
                        {priceFmt(b.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-2">
                {s.highlights.map((h) => (
                  <Badge key={h}>{h}</Badge>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                <PrimaryBtn onClick={onOpenDetails}>
                  Ver detalles <ArrowRight className="w-4 h-4" />
                </PrimaryBtn>
                <Link to="/cita">
                  <GhostBtn>Cotizar</GhostBtn>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-white/85">
                  Módulos incluidos (base)
                </div>
                <Settings className="w-4 h-4 text-white/35" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.detail.modules.slice(0, 6).map((m) => (
                  <Pill key={m} className="text-white/60">
                    {m}
                  </Pill>
                ))}
              </div>
              <div className="mt-4 text-xs text-white/45">
                * En “detalles” puedes ver timeline y stack.
              </div>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <GhostBtn onClick={onPrev} className="flex-1">
                <ChevronLeft className="w-4 h-4" /> Anterior
              </GhostBtn>
              <GhostBtn onClick={onNext} className="flex-1">
                Siguiente <ChevronRight className="w-4 h-4" />
              </GhostBtn>
            </div>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}

/* ===========================
   Details Modal (overlay sólido)
=========================== */
function DetailsModal({ open, onClose, s }) {
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !s) return null;
  const Icon = s.icon;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[999] bg-[#050505] overflow-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition }}
        exit={{ opacity: 0, transition }}
      >
        <div className="sticky top-0 z-10 border-b border-white/10 bg-[#050505]/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-9 w-9 rounded-full bg-[#C4FF85] text-black grid place-items-center">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-white font-semibold truncate">{s.title}</div>
                <div className="text-[11px] text-[#C4FF85]/80 font-mono uppercase">
                  {s.subtitle}
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="h-10 w-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition grid place-items-center"
              aria-label="Cerrar"
              type="button"
            >
              <X className="w-5 h-5 text-white/70" />
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              <GlassPanel className="p-7">
                <div className="text-white/85 font-semibold">Resumen</div>
                <p className="mt-3 text-white/60 leading-relaxed">{s.summary}</p>

                <div className="mt-6 grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm font-semibold text-white/85 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C4FF85]" /> Ideal
                      para
                    </div>
                    <ul className="mt-3 space-y-2">
                      {s.detail.idealFor.map((x) => (
                        <li key={x} className="text-sm text-white/60 flex gap-3">
                          <span className="mt-2 w-2 h-2 rounded-full bg-[#C4FF85]" />
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-white/85 flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-white/35" /> Timeline
                    </div>
                    <div className="mt-3 rounded-2xl border border-white/10 bg-black/20 p-5 space-y-3">
                      {s.detail.timeline.map((t, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-white/60">{t.step}</span>
                          <span className="font-mono text-[#C4FF85]">
                            {t.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm font-semibold text-white/85 flex items-center gap-2">
                      <Settings className="w-4 h-4 text-white/35" /> Módulos
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.detail.modules.map((m) => (
                        <Badge key={m}>{m}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-white/85 flex items-center gap-2">
                      <Database className="w-4 h-4 text-white/35" /> Stack
                    </div>
                    <div className="mt-3 text-sm text-white/60 leading-relaxed">
                      {s.detail.stack.join(", ")}
                    </div>
                  </div>
                </div>
              </GlassPanel>

              <GlassPanel className="p-7">
                <div className="text-white/85 font-semibold">Preview</div>
                <div className="mt-4">
                  <MediaBlock media={s.media} />
                </div>
              </GlassPanel>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <GlassPanel className="p-7 bg-black/20">
                <div className="flex items-center gap-2 text-sm text-white/80 font-medium">
                  <BadgeDollarSign className="w-4 h-4 text-[#C4FF85]" />
                  Cotización base
                </div>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-widest text-white/35">
                      Implementación
                    </div>
                    <div className="text-3xl font-black text-white font-mono">
                      {priceFmt(s.price.from)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-widest text-white/35">
                      Desde
                    </div>
                    <div className="text-sm text-white/55 max-w-[240px] leading-relaxed">
                      {s.price.note}
                    </div>
                  </div>
                </div>

                {s.price.maintenance && (
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-white/70">
                        Mantenimiento mensual
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-white/35">/ mes</div>
                        <div className="text-lg font-bold text-[#C4FF85] font-mono">
                          {priceFmt(s.price.maintenance.amount)}
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-white/50 leading-relaxed">
                      {s.price.maintenance.note}
                    </div>
                  </div>
                )}

                {s.price.bundles?.length ? (
                  <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
                    {s.price.bundles.map((b) => (
                      <div
                        key={b.label}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-white/60">{b.label}</span>
                        <span className="text-[#C4FF85] font-mono font-bold">
                          {priceFmt(b.amount)}
                        </span>
                      </div>
                    ))}
                    {s.price.bundles.some((b) => b.note) && (
                      <div className="pt-2 text-xs text-white/45">
                        {s.price.bundles.find((b) => b.note)?.note}
                      </div>
                    )}
                  </div>
                ) : null}

                <div className="mt-7 flex gap-3">
                  <Link to="/cita" className="flex-1">
                    <PrimaryBtn className="w-full">
                      Agendar <ArrowRight className="w-4 h-4" />
                    </PrimaryBtn>
                  </Link>
                  <GhostBtn onClick={onClose} className="flex-1">
                    Volver
                  </GhostBtn>
                </div>

                <div className="mt-5 text-[11px] text-white/40 leading-relaxed">
                  * Los precios son “desde”. Se ajustan por integraciones, alcance,
                  módulos y volumen.
                </div>
              </GlassPanel>

              <GlassPanel className="p-7">
                <div className="text-sm font-semibold text-white/85 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#C4FF85]" />
                  Highlights
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.highlights.map((h) => (
                    <Pill key={h}>{h}</Pill>
                  ))}
                </div>
              </GlassPanel>

              <GlassPanel className="p-7">
                <div className="text-sm font-semibold text-white/85">
                  Entregables típicos
                </div>
                <ul className="mt-4 space-y-2 text-sm text-white/60">
                  {[
                    "Discovery + mapa de procesos",
                    "Arquitectura y componentes",
                    "Implementación MVP",
                    "Pruebas + ajustes",
                    "Deploy + monitoreo básico",
                  ].map((x) => (
                    <li key={x} className="flex gap-3">
                      <span className="mt-2 w-2 h-2 rounded-full bg-[#C4FF85]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </GlassPanel>
            </div>
          </div>

          <div className="mt-12 text-center text-xs text-white/35">
            © {new Date().getFullYear()} Methodica Technology. Santo Domingo, RD.
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ===========================
   Page
=========================== */
export default function ServiciosPage() {
  const location = useLocation();

  const [idx, setIdx] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const autoPlay = true;

  const services = useMemo(
    () => [
      {
        id: "contact-center",
        icon: PhoneCall,
        title: "Contact Center Cloud",
        subtitle: "Amazon Connect + AI",
        price: {
          from: 60000,
          note: "Depende de colas, IVR e integraciones.",
          maintenance: null,
        },
        summary: "Voz + automatización inteligente con métricas en tiempo real.",
        highlights: ["Omnicanal", "IVR inteligente", "Analytics", "Integraciones"],
        detail: {
          idealFor: ["Operaciones 24/7", "Auditoría y QA", "Integración CRM"],
          modules: ["Routing inteligente", "Grabación y QA", "Dashboards SLA/AHT", "Bots de voz"],
          stack: ["Amazon Connect", "AWS Lambda", "Polly/Lex", "CloudWatch"],
          timeline: [
            { step: "Discovery", time: "3–5 días" },
            { step: "MVP", time: "2–4 semanas" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
      {
        id: "facturacion",
        icon: FileText,
        title: "Facturación Electrónica",
        subtitle: "Core empresarial + APIs",
        price: { from: 60000, note: "Varía según módulos y reportes.", maintenance: null },
        summary: "Emisión, control y reportes. Integrable con tu ERP actual.",
        highlights: ["APIs", "Panel Admin", "Reportes DGII", "Roles"],
        detail: {
          idealFor: ["Alto volumen de facturas", "Control fiscal", "Integración ERP"],
          modules: ["Catálogos", "Emisión y anulación", "Reportería fiscal", "API Rest"],
          stack: ["Web App", "Node/Python", "PostgreSQL", "AWS"],
          timeline: [
            { step: "Reglas", time: "1 semana" },
            { step: "MVP", time: "3 semanas" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
      {
        id: "talleres",
        icon: Wrench,
        title: "Gestión de Talleres",
        subtitle: "Órdenes • Inventario",
        price: { from: 60000, note: "Según complejidad de inventario.", maintenance: null },
        summary: "Control total: desde la recepción del vehículo hasta la entrega.",
        highlights: ["Órdenes", "Citas", "Inventario", "Historial"],
        detail: {
          idealFor: ["Talleres mecánicos", "Centros de servicio", "Detailing"],
          modules: ["Recepción (Tablet)", "Gestión de órdenes", "Control de stock", "Alertas WhatsApp"],
          stack: ["React", "Cloud Database", "Notificaciones"],
          timeline: [
            { step: "Flujo", time: "5 días" },
            { step: "MVP", time: "3 semanas" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
      {
        id: "chatbots",
        icon: MessageSquare,
        title: "Chatbots IA",
        subtitle: "WhatsApp • Web • IG",
        price: {
          from: 30000,
          note: "Depende de flujos y canales.",
          maintenance: {
            amount: 10000,
            note: "Soporte y mejoras continuas (3 programadores haciendo cambios constantes según lo que necesites).",
          },
        },
        summary: "Agentes automáticos que venden y dan soporte 24/7.",
        highlights: ["Contexto IA", "Handoff a humano", "Ventas", "Soporte"],
        detail: {
          idealFor: ["E-commerce", "Atención al cliente", "Agendamiento de citas"],
          modules: ["Flujos conversacionales", "Integración CRM", "Escalamiento humano", "Analítica de intención"],
          stack: ["WhatsApp API", "OpenAI/Bedrock", "Lambda"],
          timeline: [
            { step: "Guion", time: "1 semana" },
            { step: "Bot Beta", time: "2 semanas" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
      {
        id: "cloud",
        icon: Cloud,
        title: "Cloud & DevOps",
        subtitle: "Arquitectura AWS",
        price: { from: 60000, note: "Migraciones, hardening y optimización.", maintenance: null },
        summary: "Infraestructura segura, escalable y optimizada en costos.",
        highlights: ["Seguridad", "CI/CD", "Costos", "SRE"],
        detail: {
          idealFor: ["Startups escalando", "Migración a nube", "Alta disponibilidad"],
          modules: ["Networking (VPC)", "Pipelines CI/CD", "Monitoreo", "Seguridad"],
          stack: ["AWS", "Terraform", "Docker/K8s", "GitHub Actions"],
          timeline: [
            { step: "Audit", time: "1 semana" },
            { step: "Fixes", time: "2–4 semanas" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
      {
        id: "websites",
        icon: Zap,
        title: "Web High-Performance",
        subtitle: "Landing • Corporativa",
        price: {
          from: 30000,
          note: "Web básica. Paquetes con bot disponibles.",
          maintenance: null,
          bundles: [{ label: "Web + Bot", amount: 50000, note: "Pack inicial." }],
        },
        summary: "Sitios ultrarrápidos diseñados para convertir visitas en clientes.",
        highlights: ["SEO Técnico", "Analytics", "Performance", "Diseño UI"],
        detail: {
          idealFor: ["Lanzamiento de marca", "Campañas de ads", "Captación de leads"],
          modules: ["Diseño UX/UI", "Desarrollo Frontend", "CMS (opcional)", "Tracking"],
          stack: ["Next.js/React", "Vercel/AWS", "Tailwind"],
          timeline: [
            { step: "Diseño", time: "1 semana" },
            { step: "Code", time: "1–2 semanas" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
      {
        id: "medida",
        icon: Workflow,
        title: "Software a la Medida",
        subtitle: "Desarrollo End-to-End",
        price: { from: 60000, note: "Proyectos complejos por fases.", maintenance: null },
        summary: "Transformamos procesos únicos de tu negocio en software robusto.",
        highlights: ["Arquitectura", "Backend/Frontend", "QA", "Deploy"],
        detail: {
          idealFor: ["SaaS", "Procesos internos únicos", "Plataformas B2B"],
          modules: ["Discovery", "Prototipado", "Desarrollo iterativo", "Infraestructura"],
          stack: ["Fullstack JS/Python", "SQL/NoSQL", "Cloud"],
          timeline: [
            { step: "Discovery", time: "2 semanas" },
            { step: "MVP", time: "1–2 meses" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
      {
        id: "ia-personalizada",
        icon: Sparkles,
        title: "IA Empresarial",
        subtitle: "RAG • Agentes • Datos",
        price: { from: 60000, note: "Según volumen de data y acciones.", maintenance: null },
        summary: "IA entrenada con tus datos y reglas para automatizar operación.",
        highlights: ["Privacidad", "Base de conocimiento", "Automatización", "Insights"],
        detail: {
          idealFor: ["Búsqueda interna", "Análisis de documentos", "Asistentes de empleados"],
          modules: ["Ingesta de datos (ETL)", "Vector DB", "Prompt Engineering", "Interfaz Chat"],
          stack: ["LangChain", "Vector DB", "LLMs", "Cloud"],
          timeline: [
            { step: "Datos", time: "1 semana" },
            { step: "Agente", time: "3 semanas" },
          ],
        },
        media: { videoSrc: "", poster: "", images: ["", ""] },
      },
    ],
    []
  );

  const len = services.length;
  const active = services[idx];

  const next = useCallback(() => setIdx((v) => (v + 1) % len), [len]);
  const prev = useCallback(() => setIdx((v) => (v - 1 + len) % len), [len]);

  useEffect(() => {
    if (!autoPlay || detailsOpen) return;
    const t = setInterval(next, 5200);
    return () => clearInterval(t);
  }, [autoPlay, next, detailsOpen]);

  useEffect(() => {
    const hash = location.hash?.replace("#", "");
    if (!hash) return;
    const found = services.findIndex((s) => s.id === hash);
    if (found >= 0) setIdx(found);
  }, [location.hash, services]);

  useEffect(() => {
    const onKey = (e) => {
      if (detailsOpen) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, detailsOpen]);

  return (
    <div className="min-h-screen bg-[#0A0B14] text-zinc-300 selection:bg-[#C4FF85] selection:text-black font-sans">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(196,255,133,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(40,48,108,0.22),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(196,255,133,0.9) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(196,255,133,0.9) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0A0B14]/75 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={MethodicaLogo}
              alt="Methodica"
              className="h-6 w-auto opacity-90 group-hover:opacity-100 transition"
            />
            <span className="text-white font-semibold tracking-tight">
              METHODICA
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/75 hover:bg-white/10 hover:text-white transition"
            >
              <Home className="w-4 h-4" /> Inicio
            </Link>

            <Link
              to="/demo"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/75 hover:bg-white/10 hover:text-white transition"
            >
              <LayoutGrid className="w-4 h-4" /> Ver demos
            </Link>

            <Link
              to="/cita"
              className="inline-flex items-center gap-2 rounded-full bg-[#C4FF85] px-4 py-2 text-xs font-black text-black hover:brightness-110 transition"
            >
              AGENDAR <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-24">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
          className="mb-10"
        >
          <span className="text-[#C4FF85] font-mono text-xs tracking-widest uppercase mb-4 block">
            Servicios • Catálogo
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-4">
            Soluciones complejas,<br />
            <span className="text-white/50">presentadas simple.</span>
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-white/60 leading-relaxed">
            Navega como stories: un servicio por vez. Abre detalles para ver módulos,
            timeline, stack y desglose.
          </p>
        </motion.div>

        {/* Stage: sidebar + story */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Sidebar dashboard */}
          <div className="hidden lg:block lg:col-span-3">
            <GlassPanel className="p-4 sticky top-24">
              <div className="text-white/80 text-sm font-semibold mb-3">
                Servicios
              </div>

              <div className="space-y-2">
                {services.map((s, i) => {
                  const ActiveIcon = s.icon;
                  const isActive = i === idx;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setIdx(i)}
                      className={`w-full text-left rounded-2xl border transition p-3 flex items-start gap-3 ${
                        isActive
                          ? "border-[#C4FF85]/25 bg-[#C4FF85]/10"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                      type="button"
                    >
                      <div
                        className={`mt-0.5 h-9 w-9 rounded-2xl grid place-items-center border ${
                          isActive
                            ? "bg-[#C4FF85] text-black border-[#C4FF85]/30"
                            : "bg-black/20 text-white border-white/10"
                        }`}
                      >
                        <ActiveIcon className="w-4 h-4" />
                      </div>

                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">
                          {s.title}
                        </div>
                        <div className="text-[11px] text-white/50 truncate">
                          {s.subtitle} • {priceFmt(s.price.from)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-white/45">
                Tips: ← → para navegar. <span className="text-[#C4FF85]">Enter</span>
                {" "}en “Ver detalles”.
              </div>
            </GlassPanel>
          </div>

          {/* Story + dots */}
          <div className="lg:col-span-9">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                {services.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIdx(i)}
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: i === idx ? 26 : 10,
                      background:
                        i === idx ? "#C4FF85" : "rgba(255,255,255,0.14)",
                    }}
                    aria-label={`Ir a ${s.title}`}
                  />
                ))}
              </div>

              <div className="hidden md:flex items-center gap-2 text-xs text-white/45">
                <span className="font-mono">
                  {String(idx + 1).padStart(2, "0")}/{String(len).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 14, filter: "blur(2px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition }}
                  exit={{ opacity: 0, y: -12, filter: "blur(2px)", transition }}
                >
                  <ServiceStoryCard
                    s={active}
                    onOpenDetails={() => setDetailsOpen(true)}
                    onNext={next}
                    onPrev={prev}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* CTA footer */}
            <div className="mt-10 border-t border-white/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="text-white font-semibold text-lg">
                  ¿Te muestro una demo aterrizada a tu caso?
                </div>
                <div className="mt-1 text-sm text-white/50">
                  30–45 min • alcance claro • roadmap de implementación.
                </div>
              </div>

              <div className="flex gap-3">
                <Link to="/cita">
                  <PrimaryBtn>
                    Agendar reunión <ArrowRight className="w-4 h-4" />
                  </PrimaryBtn>
                </Link>
                <Link to="/demo">
                  <GhostBtn>Ver demos</GhostBtn>
                </Link>
              </div>
            </div>

            <div className="mt-10 text-center text-xs text-white/35">
              © {new Date().getFullYear()} Methodica Technology. Santo Domingo, RD.
            </div>
          </div>
        </div>
      </main>

      {/* FULL OVERLAY details */}
      <DetailsModal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        s={active}
      />
    </div>
  );
}

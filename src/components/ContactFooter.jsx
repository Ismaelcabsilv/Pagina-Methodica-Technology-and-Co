"use client";

import React, { useMemo, useState } from "react";
import {
  Instagram,
  Linkedin,
  MessageCircle,
  Mail,
  MapPin,
  Phone,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

/**
 * Footer minimalista + premium:
 * - Limpio, elegante, responsive
 * - Secciones desplegables en mobile (cerradas por default)
 * - Desktop queda expandido automáticamente
 * - “Confían en nosotros” solo 3 (chips)
 */

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(!!mql.matches);
    onChange();
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, [query]);

  return matches;
};

const FooterSection = ({ title, children, defaultOpen = false }) => {
  // Desktop: siempre abierto. Mobile: desplegable.
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [open, setOpen] = useState(defaultOpen);

  const actuallyOpen = isDesktop ? true : open;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl overflow-hidden">
      <button
        type="button"
        onClick={() => !isDesktop && setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 px-4 py-4 lg:cursor-default"
        aria-expanded={actuallyOpen}
      >
        <div className="text-sm font-semibold text-white/90">{title}</div>
        <ChevronDown
          size={18}
          className={`text-white/45 transition-transform ${
            actuallyOpen ? "rotate-180" : ""
          } ${isDesktop ? "hidden" : "block"}`}
        />
      </button>

      <div className={`${actuallyOpen ? "block" : "hidden"} px-4 pb-4`}>
        {children}
      </div>
    </div>
  );
};

const LinkItem = ({ href = "#", children }) => (
  <a
    href={href}
    className="text-sm text-white/60 hover:text-emerald-300 transition-colors"
  >
    {children}
  </a>
);

const Chip = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/80">
    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.75)]" />
    <span className="font-medium tracking-tight">{children}</span>
  </span>
);

export default function ContactFooter() {
  const currentYear = new Date().getFullYear();

  const services = useMemo(
    () => [
      "Chatbots & Asistentes Inteligentes",
      "Sistemas de Facturación & Cobros",
      "Contact Center Inteligente",
      "Cloud & Infraestructura AWS",
      "Proyectos a la Medida",
      "Ciberseguridad Gestionada",
    ],
    []
  );

  const resources = useMemo(
    () => ["Insights & Research", "Guías Técnicas", "Casos de Éxito", "Webinars", "Documentación"],
    []
  );

  const company = useMemo(
    () => ["Nosotros", "Carreras", "Contacto", "Ubicaciones", "Prensa"],
    []
  );

  const legal = useMemo(
    () => ["Términos de Servicio", "Política de Privacidad", "Seguridad", "Cumplimiento", "Cookies"],
    []
  );

  const trusted = useMemo(() => ["AFP Crecer", "EPS Courier", "Aerom"], []);

  return (
    <footer className="bg-[#0B0F1A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Brand */}
          <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center">
                <span className="text-black font-black text-lg">M</span>
              </div>
              <div className="min-w-0">
                <div className="text-white font-semibold leading-tight">
                  Methodica Technology &amp; Co.
                </div>
                <div className="text-emerald-300/90 text-xs font-semibold tracking-wide">
                  Cloud • AI • Cyber Defense
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-white/60 leading-relaxed">
              Transformamos operaciones críticas con soluciones de nube, IA y seguridad.
              Enfoque producción, performance y continuidad 24/7.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-white/60 hover:text-emerald-300 hover:border-white/20 transition"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-white/60 hover:text-emerald-300 hover:border-white/20 transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center text-white/60 hover:text-emerald-300 hover:border-white/20 transition"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 text-xs text-white/60 border border-white/10 bg-white/[0.02] px-3 py-2 rounded-xl">
                <ShieldCheck size={14} className="text-emerald-300" />
                SLA • Observabilidad • Seguridad
              </span>
              <span className="inline-flex items-center gap-2 text-xs text-white/60 border border-white/10 bg-white/[0.02] px-3 py-2 rounded-xl">
                <Sparkles size={14} className="text-emerald-300" />
                Automatización inteligente
              </span>
            </div>
          </div>

          {/* Sections */}
          <div className="lg:col-span-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FooterSection title="Servicios" defaultOpen={false}>
              <ul className="space-y-2">
                {services.map((s) => (
                  <li key={s}>
                    <LinkItem>{s}</LinkItem>
                  </li>
                ))}
              </ul>
            </FooterSection>

            <FooterSection title="Recursos" defaultOpen={false}>
              <ul className="space-y-2">
                {resources.map((r) => (
                  <li key={r}>
                    <LinkItem>{r}</LinkItem>
                  </li>
                ))}
              </ul>
            </FooterSection>

            <FooterSection title="Compañía" defaultOpen={false}>
              <ul className="space-y-2">
                {company.map((c) => (
                  <li key={c}>
                    <LinkItem>{c}</LinkItem>
                  </li>
                ))}
              </ul>
            </FooterSection>

            <FooterSection title="Legal" defaultOpen={false}>
              <ul className="space-y-2">
                {legal.map((l) => (
                  <li key={l}>
                    <LinkItem>{l}</LinkItem>
                  </li>
                ))}
              </ul>
            </FooterSection>
          </div>
        </div>

        {/* Trusted */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <div className="text-sm font-semibold text-white/90">Confían en nosotros</div>
              <div className="text-xs text-white/50 mt-1">
                Operaciones en producción respaldadas por nuestro equipo.
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.7)]" />
              <span className="text-xs text-emerald-300 font-semibold">Operación 24/7 activa</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {trusted.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>

        {/* Contact Row */}
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-5 flex items-start gap-3">
            <Mail className="w-5 h-5 text-emerald-300 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white/85">Email</div>
              <div className="text-sm text-white/60">contacto@methodicatechnology.com</div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-5 flex items-start gap-3">
            <Phone className="w-5 h-5 text-emerald-300 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white/85">Teléfono</div>
              <div className="text-sm text-white/60">+1 (555) 123-4567</div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-5 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-emerald-300 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white/85">Oficinas</div>
              <div className="text-sm text-white/60">Santo Domingo, RD</div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-sm text-white/55">
            © {currentYear} Methodica Technology &amp; Co. • Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="text-white/55">@spiraltechandco</span>
            <span className="text-white/25">•</span>
            <span className="text-white/55">Cloud • AI • Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useMemo, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Cpu,
  Radar,
  Shield,
  ArrowRight,
  X,
  Zap,
} from "lucide-react";

// ✅ Equipo (fotos reales) + Oficina
import ImgAlbert from "../assets/Albert Sanfle.png";
import ImgIsmael from "../assets/Ismael Cabrera.jpg";
import ImgJose from "../assets/Jose Armando.jpg";
import ImgOfficeMain from "../assets/Oficina.webp";

/* ───────────────── Fondo Futurista Circuitos ───────────────── */
function FuturisticBackground() {
  const nodes = useMemo(
    () => [
      { x: 10, y: 20 },
      { x: 30, y: 15 },
      { x: 50, y: 25 },
      { x: 70, y: 18 },
      { x: 90, y: 22 },
      { x: 15, y: 40 },
      { x: 35, y: 45 },
      { x: 55, y: 38 },
      { x: 75, y: 42 },
      { x: 85, y: 35 },
      { x: 20, y: 60 },
      { x: 40, y: 55 },
      { x: 60, y: 65 },
      { x: 80, y: 58 },
      { x: 95, y: 62 },
      { x: 25, y: 80 },
      { x: 45, y: 75 },
      { x: 65, y: 85 },
      { x: 85, y: 78 },
      { x: 5, y: 70 },
    ],
    []
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4FF85" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#A8FF66" stopOpacity="0.6" />
          </linearGradient>
          <radialGradient id="pulseGrad">
            <stop offset="0%" stopColor="#C4FF85" stopOpacity="1" />
            <stop offset="100%" stopColor="#C4FF85" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Líneas de conexión */}
        {nodes.slice(0, -1).map((node, i) => (
          <motion.line
            key={`line-${i}`}
            x1={node.x}
            y1={node.y}
            x2={nodes[i + 1].x}
            y2={nodes[i + 1].y}
            stroke="url(#nodeGrad)"
            strokeWidth="0.3"
            strokeDasharray="2 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 3,
              delay: i * 0.1,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}

        {/* Nodos animados */}
        {nodes.map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={node.x}
            cy={node.y}
            r="0.4"
            fill="url(#nodeGrad)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1, 0.5, 1], opacity: [0, 1, 0.7, 1] }}
            transition={{
              duration: 4,
              delay: i * 0.2,
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
        ))}

        {/* Pulsos */}
        {nodes.map((node, i) => (
          <motion.circle
            key={`pulse-${i}`}
            cx={node.x}
            cy={node.y}
            r="2"
            fill="none"
            stroke="url(#pulseGrad)"
            strokeWidth="0.5"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{
              duration: 3,
              delay: i * 0.3,
              repeat: Infinity,
              repeatType: "loop",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

/* ───────────────── Encabezado de Sección ───────────────── */
const SectionHeader = ({ kicker, title, subtitle }) => (
  <motion.div
    className="text-center mb-20"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    {kicker && (
      <div className="inline-block px-6 py-2 rounded-full bg-[#C4FF85]/10 border border-[#C4FF85]/20 mb-6">
        <span className="text-[#C4FF85] text-sm font-medium tracking-widest uppercase">
          {kicker}
        </span>
      </div>
    )}
    <h2 className="text-5xl md:text-6xl font-light text-white mb-6 tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </motion.div>
);

/* ───────────────── Tarjeta de Miembro ───────────────── */
const TeamMemberCard = ({ member, index, onMemberClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group cursor-pointer"
      onClick={() => onMemberClick(member)}
    >
      <motion.div
        className="absolute inset-0 rounded-3xl bg-[#C4FF85]/5 blur-xl"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative bg-black/40 backdrop-blur-md rounded-3xl border border-white/10 p-8 transition-all duration-500 group-hover:border-[#C4FF85]/30">
        <div className="relative mb-8">
          <motion.div
            className="w-48 h-48 mx-auto rounded-2xl overflow-hidden border-4 border-white/10 group-hover:border-[#C4FF85]/40 transition-colors duration-500"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-[#C4FF85] border-4 border-black"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        <div className="text-center">
          <motion.h3
            className="text-2xl font-light text-white mb-2"
            whileHover={{ color: "#C4FF85" }}
            transition={{ duration: 0.3 }}
          >
            {member.name}
          </motion.h3>

          <div className="text-[#C4FF85] font-medium mb-4 tracking-wide">
            {member.role}
          </div>

          <motion.p
            className="text-white/60 text-lg leading-relaxed mb-6"
            initial={{ opacity: 0.8 }}
            whileHover={{ opacity: 1 }}
          >
            {member.description}
          </motion.p>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {member.tags.map((tag) => (
              <motion.span
                key={tag}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm"
                whileHover={{
                  backgroundColor: "rgba(196, 255, 133, 0.1)",
                  borderColor: "rgba(196, 255, 133, 0.3)",
                  color: "#C4FF85",
                }}
                transition={{ duration: 0.3 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <motion.button
            className="inline-flex items-center gap-2 text-[#C4FF85] font-medium"
            whileHover={{ gap: 3 }}
            transition={{ duration: 0.3 }}
            type="button"
          >
            <span>Contactar</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowRight size={16} />
            </motion.div>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

/* ───────────────── Modal ───────────────── */
const TeamMemberModal = ({ member, isOpen, onClose }) => {
  if (!isOpen || !member) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative bg-black/80 border border-white/10 rounded-3xl max-w-4xl w-full mx-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/80 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all"
              type="button"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96 md:h-auto">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h2 className="text-3xl font-light text-white mb-2">
                    {member.name}
                  </h2>
                  <div className="text-[#C4FF85] text-lg">{member.role}</div>
                </div>
              </div>

              <div className="p-8 md:p-12">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-light text-white mb-4">
                      Especialidades
                    </h3>
                    <div className="space-y-3">
                      {member.bullets.map((bullet, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 text-white/70"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#C4FF85] mt-2 flex-shrink-0" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button
                      className="w-full rounded-2xl bg-[#C4FF85] text-black font-medium py-4 hover:bg-[#A8FF66] transition-all"
                      type="button"
                    >
                      Agendar sesión estratégica
                    </button>
                    <button
                      className="w-full rounded-2xl border border-white/20 text-white font-medium py-4 hover:bg-white/10 transition-all"
                      type="button"
                    >
                      Enviar mensaje directo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ───────────────── Componente Principal ───────────────── */
export default function AboutSection() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const teamMembers = useMemo(
    () => [
      {
        name: "Albert Sanfle",
        role: "CEO & Fundador",
        image: ImgAlbert,
        description:
          "Lidera la visión estratégica y la arquitectura cloud con enfoque en seguridad y escalabilidad empresarial.",
        tags: ["AWS", "Seguridad", "Liderazgo"],
        bullets: [
          "Arquitecturas cloud seguras y escalables",
          "Estrategia de negocio y crecimiento",
          "Gobierno y cumplimiento empresarial",
        ],
      },
      {
        name: "Ismael Cabrera",
        role: "Cofundador & CTO",
        image: ImgIsmael,
        description:
          "Especialista en desarrollo de productos, integraciones y tecnologías escalables para entornos de producción.",
        tags: ["Producto", "APIs", "Escalabilidad"],
        bullets: [
          "Desarrollo de productos escalables",
          "Arquitectura de APIs empresariales",
          "Estrategia tecnológica e innovación",
        ],
      },
      {
        name: "Jose Armando",
        role: "Cofundador & COO",
        image: ImgJose,
        description:
          "Enfocado en operaciones, automatización y datos para garantizar excelencia operacional 24/7.",
        tags: ["Operaciones", "Datos", "Automatización"],
        bullets: [
          "Operaciones y automatización",
          "Analítica y datos empresariales",
          "Optimización de procesos",
        ],
      },
    ],
    []
  );

  const principles = useMemo(
    () => [
      {
        icon: Cpu,
        title: "Arquitectura eficiente",
        description:
          "Diseñamos sistemas optimizados para producción con costos controlados y escalabilidad inteligente.",
      },
      {
        icon: Radar,
        title: "Operación 24/7",
        description:
          "Monitoreo proactivo y respuesta rápida para garantizar alta disponibilidad.",
      },
      {
        icon: Shield,
        title: "Seguridad integrada",
        description:
          "Protegemos tus sistemas desde el diseño con buenas prácticas y controles.",
      },
    ],
    []
  );

  const handleMemberClick = useCallback((member) => {
    setSelectedMember(member);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setTimeout(() => setSelectedMember(null), 250);
  }, []);

  const openMaps = useCallback(() => {
    window.open(
      "https://www.google.com/maps/search/?api=1&query=Santo%20Domingo%2C%20Rep%C3%BAblica%20Dominicana",
      "_blank",
      "noreferrer"
    );
  }, []);

  return (
    <section id="nosotros" className="relative min-h-screen py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0A0B14] to-[#050510]" />
      <FuturisticBackground />

      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#C4FF85]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-[#C4FF85]/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center py-20"
        >
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#C4FF85]/10 border border-[#C4FF85]/20 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Zap className="w-5 h-5 text-[#C4FF85]" />
            <span className="text-[#C4FF85] text-sm font-medium tracking-widest uppercase">
              Equipo Methodica
            </span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-light text-white mb-8 tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Construimos
            <motion.span
              className="block text-[#C4FF85] mt-4"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Excelencia Digital
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Transformamos ideas en sistemas robustos, seguros y escalables listos para producción.
          </motion.p>
        </motion.div>

        {/* Principios */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-8 mb-32"
        >
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#C4FF85]/30 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#C4FF85]/10 border border-[#C4FF85]/20 flex items-center justify-center mx-auto mb-6">
                <principle.icon className="w-8 h-8 text-[#C4FF85]" />
              </div>
              <h3 className="text-xl font-light text-white mb-4">{principle.title}</h3>
              <p className="text-white/60 leading-relaxed">{principle.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Equipo */}
        <SectionHeader
          kicker="Liderazgo"
          title="Conoce al equipo"
          subtitle="Cloud, seguridad y operaciones unidos para llevar tus sistemas al siguiente nivel."
        />

        <div className="grid md:grid-cols-3 gap-12 mb-32">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={member.name}
              member={member}
              index={index}
              onMemberClick={handleMemberClick}
            />
          ))}
        </div>

        {/* Ubicación */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl bg-white/5 border border-white/10 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative h-96 lg:h-auto">
              <img src={ImgOfficeMain} alt="Oficina Methodica" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="text-2xl font-light text-white mb-2">Sede Methodica</div>
                <div className="text-[#C4FF85]">Santo Domingo, RD</div>
              </div>
            </div>

            <div className="p-12">
              <div className="space-y-8">
                <div>
                  <h3 className="text-3xl font-light text-white mb-4">Visita nuestro espacio</h3>
                  <p className="text-white/60 text-lg">
                    Coordinamos presencialmente en Santo Domingo o virtualmente desde cualquier parte del mundo.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-white/80">
                    <MapPin className="w-6 h-6 text-[#C4FF85]" />
                    <span>Santo Domingo, República Dominicana</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/80">
                    <Clock className="w-6 h-6 text-[#C4FF85]" />
                    <span>Lun - Vie, 9:00 AM - 6:00 PM</span>
                  </div>
                </div>

                <button
                  onClick={openMaps}
                  className="w-full rounded-2xl bg-[#C4FF85] text-black font-medium py-4 hover:bg-[#A8FF66] transition-all duration-300"
                  type="button"
                >
                  Abrir en Google Maps
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <TeamMemberModal member={selectedMember} isOpen={modalOpen} onClose={closeModal} />
    </section>
  );
}

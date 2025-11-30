import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Linkedin, Mail } from "lucide-react";

import ImgAlbert from "../../assets/Albert Sanfle.png";
import ImgJose from "../../assets/Jose Armando.jpg";
import ImgIsmael from "../../assets/Ismael Cabrera.jpg";

const ease = [0.25, 0.1, 0.25, 1];

const team = [
  {
    name: "Albert Sanfle",
    role: "Cloud Engineer · AWS Solutions",
    bio: "Arquitectura cloud, automatización e infraestructura lista para producción.",
    img: ImgAlbert,
    tags: ["AWS", "DevOps", "Arquitectura"],
    links: {
      linkedin: "#",
      mail: "mailto:methodicatechnology@gmail.com",
    },
  },
  {
    name: "Jose Armando",
    role: "Fullstack · Integraciones",
    bio: "Sistemas empresariales, APIs y productos enfocados en rendimiento y escalabilidad.",
    img: ImgJose,
    tags: ["Fullstack", "APIs", "UI/UX"],
    links: {
      linkedin: "#",
      mail: "mailto:methodicatechnology@gmail.com",
    },
  },
  {
    name: "Ismael Cabrera",
    role: "Software Engineer · Delivery",
    bio: "Implementación, calidad, despliegue y empuje constante para entregar rápido y bien.",
    img: ImgIsmael,
    tags: ["Delivery", "QA", "Frontend"],
    links: {
      linkedin: "#",
      mail: "mailto:methodicatechnology@gmail.com",
    },
  },
];

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[11px] font-medium text-white/70">
      {children}
    </span>
  );
}

export default function TeamPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0A0B14] text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(196,255,133,0.12),transparent_55%)]" />
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(196,255,133,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(196,255,133,0.9) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] bg-white/[0.03] blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-16">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-white/80 hover:bg-white/10 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease } }}
          className="mt-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70">
            Equipo · Methodica Technology
          </div>

          <h1 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            Nuestro team
          </h1>
          <p className="mt-3 text-white/60 text-lg max-w-2xl">
            Cloud, sistemas y automatización — enfocados en entregar soluciones
            reales, medibles y escalables.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m, idx) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 14 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease, delay: idx * 0.06 },
              }}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] transition overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden border-b border-white/10 bg-black/30">
                <img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/0" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white font-semibold text-xl leading-tight">
                    {m.name}
                  </div>
                  <div className="text-[#C4FF85] text-sm">{m.role}</div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <p className="text-white/60 text-sm leading-relaxed">
                  {m.bio}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <a
                    href={m.links.linkedin}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href={m.links.mail}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#C4FF85] px-4 py-2 text-sm font-semibold text-black hover:brightness-110 transition"
                  >
                    <Mail className="w-4 h-4" />
                    Contactar
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-xs text-white/35">
          © {new Date().getFullYear()} Methodica Technology. Santo Domingo, RD.
        </div>
      </div>
    </div>
  );
}

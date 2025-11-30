import { useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";

// Ajusta el path si tu imagen se llama diferente (ej: Oficina.webp)
import ImgOffice from "../../assets/Oficina.webp";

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

export default function OficinasPage() {
  const navigate = useNavigate();

  const office = useMemo(
    () => ({
      city: "Santo Domingo",
      country: "República Dominicana",
      schedule: "Lun - Vie, 9:00 AM - 6:00 PM",
      phone: "+1 (809) 798-2001", // cámbialo si quieres
      email: "contacto@methodicatechnology.com",
      addressLine: "Distrito Nacional • RD",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Santo%20Domingo%2C%20Rep%C3%BAblica%20Dominicana",
    }),
    []
  );

  const openMaps = useCallback(() => {
    window.open(office.mapsUrl, "_blank", "noreferrer");
  }, [office.mapsUrl]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0A0B14] text-white">
      {/* Background */}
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
            Operación activa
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
            <MapPin className="w-4 h-4 text-[#C4FF85]" />
            <span className="text-[#C4FF85] text-xs font-semibold tracking-[0.22em] uppercase">
              Ubicación
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-light tracking-tight">
            Oficinas
          </h1>
          <p className="text-white/65 mt-3 text-lg max-w-2xl">
            Coordinamos reuniones presenciales o virtuales según el alcance del
            proyecto.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Image card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <GlassCard className="overflow-hidden h-full">
              <div className="relative h-[420px]">
                <img
                  src={ImgOffice}
                  alt="Oficinas Methodica"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
                <div className="absolute left-6 bottom-6">
                  <div className="text-2xl font-semibold">{office.city}</div>
                  <div className="text-white/65">{office.country}</div>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/50 border border-white/10 px-3 py-1 text-xs text-white/75">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF85]" />
                    Metodología • Operación • Producción
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <GlassCard className="p-7 md:p-9 h-full">
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C4FF85] mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Dirección
                    </div>
                    <div className="text-sm text-white/70">
                      {office.addressLine}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C4FF85] mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Horario
                    </div>
                    <div className="text-sm text-white/70">
                      {office.schedule}
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4 flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#C4FF85] mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Teléfono
                      </div>
                      <div className="text-sm text-white/70">{office.phone}</div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4 flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#C4FF85] mt-0.5" />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Email
                      </div>
                      <div className="text-sm text-white/70">{office.email}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={openMaps}
                  className="flex-1 rounded-2xl bg-[#C4FF85] text-[#0A0B14] font-semibold py-3.5 hover:bg-[#A8FF66] transition inline-flex items-center justify-center gap-2"
                >
                  Abrir en Maps <ExternalLink size={18} />
                </button>

                <button
                  onClick={() => navigate("/cita")}
                  className="flex-1 rounded-2xl border border-white/15 bg-white/5 text-white font-semibold py-3.5 hover:bg-white/10 transition"
                >
                  Agendar cita
                </button>
              </div>

              <div className="mt-4 text-xs text-white/45">
                * Para proyectos críticos definimos canal de guardia y ventanas
                de atención.
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

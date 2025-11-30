"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, Clock, MessageCircle, ShieldCheck, ArrowRight,
  CheckCircle2, AlertTriangle, Building2, User, Mail, Phone,
  Zap, Brain, Globe, Bot, Layers, Cloud, Cpu, ChevronRight, Loader2
} from "lucide-react";

/* ───────────────── Components UI Premium ───────────────── */

const GlassCard = ({ children, className = "" }) => (
  <div className={`relative overflow-hidden bg-[#0A0A0A]/60 backdrop-blur-xl border border-white/[0.08] ${className}`}>
    {children}
    {/* Noise Texture */}
    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" />
  </div>
);

const InputField = ({ label, icon: Icon, ...props }) => (
  <div className="group space-y-2">
    <label className="text-xs font-semibold text-white/50 uppercase tracking-wider ml-1">{label}</label>
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#C4FF85] transition-colors duration-300">
        {Icon && <Icon size={18} />}
      </div>
      <input
        {...props}
        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:border-[#C4FF85]/50 focus:bg-white/10 transition-all duration-300"
      />
    </div>
  </div>
);

const SelectionCard = ({ active, icon: Icon, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`relative group flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border transition-all duration-300 w-full h-full
      ${active 
        ? "bg-[#C4FF85]/10 border-[#C4FF85] shadow-[0_0_20px_-5px_rgba(196,255,133,0.3)]" 
        : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10"}`}
  >
    <div className={`p-3 rounded-full transition-colors duration-300 ${active ? "bg-[#C4FF85] text-black" : "bg-white/5 text-white/60 group-hover:text-white"}`}>
      <Icon size={20} />
    </div>
    <span className={`text-xs font-medium text-center ${active ? "text-white" : "text-white/60 group-hover:text-white"}`}>
      {label}
    </span>
    {active && (
      <motion.div layoutId="activeCheck" className="absolute top-2 right-2 text-[#C4FF85]">
        <CheckCircle2 size={14} />
      </motion.div>
    )}
  </button>
);

/* ───────────────── Background ───────────────── */
function CircuitBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 mix-blend-screen">
       <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-[#C4FF85]/5 to-transparent rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
       <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
         <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.05" fill="rgba(255,255,255,0.1)" />
         </pattern>
         <rect width="100" height="100" fill="url(#grid)" />
       </svg>
    </div>
  );
}

/* ───────────────── Main Component ───────────────── */
export default function PremiumBookingSection() {
  const [formData, setFormData] = useState({
    name: "", company: "", email: "", phone: "", helpType: "", date: "", time: "", notes: "",
  });
  const [status, setStatus] = useState({ type: "idle", msg: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const helpTypes = useMemo(() => [
    { value: "chatbot", label: "Automatización", icon: Bot },
    { value: "cloud", label: "Cloud & AWS", icon: Cloud },
    { value: "data", label: "Data & BI", icon: Layers },
    { value: "security", label: "Ciberseguridad", icon: ShieldCheck },
  ], []);

  const dates = ["Lun 15", "Mar 16", "Mié 17", "Jue 18"];
  const times = ["09:00", "10:30", "14:00", "16:00"];

  const canSubmit = formData.name && formData.email && formData.helpType && formData.date && formData.time;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setStatus({ type: "success", msg: "Solicitud confirmada. Te contactaremos pronto." });
  };

  return (
    <section id="agenda" className="relative py-24 lg:py-32 w-full overflow-hidden bg-[#050508] text-white">
      <CircuitBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-5 space-y-10 lg:sticky lg:top-32">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C4FF85]/10 border border-[#C4FF85]/20 text-[#C4FF85] text-xs font-bold tracking-widest uppercase mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4FF85] animate-pulse"/>
                Agenda Abierta
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Hablemos de <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Escalabilidad.</span>
              </h2>
              <p className="text-lg text-white/60 leading-relaxed">
                Sesión estratégica de 30 minutos para analizar la viabilidad técnica de tu visión y trazar un roadmap claro.
              </p>
            </motion.div>

            {/* Benefits List - Apple Style */}
            <div className="space-y-4">
               {[
                 { icon: Brain, title: "Roadmap Técnico", desc: "Plan de implementación faseado." },
                 { icon: Zap, title: "Estimación MVP", desc: "Costos y tiempos realistas." },
                 { icon: Globe, title: "Infraestructura", desc: "Diseño para escala global." }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 10 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/[0.07] transition-colors"
                 >
                   <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 text-[#C4FF85]">
                     <item.icon size={20} />
                   </div>
                   <div>
                     <h4 className="font-semibold text-white">{item.title}</h4>
                     <p className="text-sm text-white/40">{item.desc}</p>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>

          {/* Right Column: The Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <GlassCard className="rounded-[40px] p-8 md:p-10 shadow-2xl shadow-black/50">
                {status.type === "success" ? (
                  <div className="h-[400px] flex flex-col items-center justify-center text-center p-6">
                    <div className="w-20 h-20 rounded-full bg-[#C4FF85]/20 flex items-center justify-center mb-6 text-[#C4FF85]">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">¡Solicitud Recibida!</h3>
                    <p className="text-white/60 max-w-sm">
                      Hemos recibido tu información. Un especialista revisará tu caso y confirmará la cita en menos de 24h.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-10">
                    
                    {/* Section 1: Who */}
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-white">01. Tus Datos</h3>
                        <div className="h-px flex-1 bg-white/10 ml-6" />
                      </div>
                      <div className="grid md:grid-cols-2 gap-5">
                        <InputField 
                          label="Nombre" icon={User} placeholder="John Doe" 
                          value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                        <InputField 
                          label="Empresa" icon={Building2} placeholder="Acme Inc." 
                          value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})}
                        />
                        <InputField 
                          label="Email" icon={Mail} type="email" placeholder="john@acme.com" 
                          value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                        />
                        <InputField 
                          label="WhatsApp" icon={Phone} placeholder="+1 (809) ..." 
                          value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>

                    {/* Section 2: What */}
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-white">02. Enfoque</h3>
                        <div className="h-px flex-1 bg-white/10 ml-6" />
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {helpTypes.map((type) => (
                          <SelectionCard 
                            key={type.value}
                            label={type.label}
                            icon={type.icon}
                            active={formData.helpType === type.value}
                            onClick={() => setFormData({...formData, helpType: type.value})}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Section 3: When */}
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-white">03. Disponibilidad</h3>
                        <div className="h-px flex-1 bg-white/10 ml-6" />
                      </div>
                      
                      <div className="bg-white/[0.03] rounded-2xl p-2 border border-white/5">
                        <div className="grid grid-cols-4 gap-2 mb-2">
                          {dates.map(date => (
                            <button
                              key={date}
                              type="button"
                              onClick={() => setFormData({...formData, date})}
                              className={`py-3 rounded-xl text-xs font-semibold transition-all ${formData.date === date ? "bg-[#C4FF85] text-black shadow-lg" : "text-white/40 hover:bg-white/5 hover:text-white"}`}
                            >
                              {date}
                            </button>
                          ))}
                        </div>
                        <div className="h-px bg-white/5 mx-2 mb-2" />
                        <div className="grid grid-cols-4 gap-2">
                          {times.map(time => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setFormData({...formData, time})}
                              className={`py-2 rounded-xl text-xs font-semibold transition-all border ${formData.time === time ? "border-[#C4FF85]/50 bg-[#C4FF85]/10 text-[#C4FF85]" : "border-transparent text-white/40 hover:bg-white/5 hover:text-white"}`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Submit Area */}
                    <div className="pt-4">
                      <button 
                        type="submit" 
                        disabled={!canSubmit || isSubmitting}
                        className={`w-full group relative overflow-hidden rounded-2xl p-5 font-bold text-lg transition-all duration-300
                          ${!canSubmit || isSubmitting
                            ? "bg-white/5 text-white/20 cursor-not-allowed" 
                            : "bg-[#C4FF85] text-[#050508] hover:shadow-[0_0_40px_-10px_rgba(196,255,133,0.6)] hover:scale-[1.01]"}`}
                      >
                        <div className="relative z-10 flex items-center justify-center gap-3">
                          {isSubmitting ? <Loader2 className="animate-spin" /> : <Calendar />}
                          <span>{isSubmitting ? "Procesando..." : "Confirmar Sesión"}</span>
                          {!isSubmitting && <ArrowRight className="group-hover:translate-x-1 transition-transform" />}
                        </div>
                        {canSubmit && !isSubmitting && (
                          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 backdrop-blur-sm" />
                        )}
                      </button>
                      <p className="text-center text-xs text-white/30 mt-4 flex items-center justify-center gap-2">
                        <ShieldCheck size={12} />
                        Sin compromiso. Confidencialidad garantizada.
                      </p>
                    </div>

                  </form>
                )}
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

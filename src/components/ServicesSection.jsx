import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap } from "lucide-react";

/**
 * Enhanced ServicesSection
 * - Diseño futurista y minimalista
 * - Efectos visuales mejorados
 * - Mantiene la esencia de scroll indicator
 */
const ServicesSection = () => {
  return (
    <section
      id="servicios"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Fondo futurista */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#0A0F2C] to-[#050510]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(196,255,133,0.08),transparent)]" />
      
      {/* Efectos de partículas sutiles */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#C4FF85]/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-[#2B3BFF]/5 rounded-full blur-2xl" />

      {/* Circuitos sutiles de fondo */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="scrollGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C4FF85" stopOpacity="0" />
              <stop offset="50%" stopColor="#C4FF85" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#C4FF85" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M10 50 Q50 10 90 50"
            fill="none"
            stroke="url(#scrollGrad)"
            strokeWidth="0.8"
            strokeDasharray="4 12"
            initial={{ strokeDashoffset: 100 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center select-none px-6">
        {/* Badge superior */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-xl mb-8 group hover:border-[#C4FF85]/30 transition-all duration-500"
        >
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Sparkles size={16} className="text-[#C4FF85]" />
          </motion.div>
          <span className="text-[#C4FF85] text-xs font-semibold tracking-widest uppercase">
            EXPLORA NUESTROS SERVICIOS
          </span>
        </motion.div>

        {/* Texto principal */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm tracking-[0.2em] uppercase text-white/60 font-medium"
        >
          Descubre lo que podemos hacer
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-4xl md:text-6xl font-bold text-white tracking-tight"
        >
          <span className="bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
            Servicios
          </span>
          <motion.span 
            className="block bg-gradient-to-r from-[#C4FF85] via-[#A8FF66] to-[#C4FF85] bg-clip-text text-transparent mt-2"
            animate={{ backgroundPosition: ['0%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            style={{ backgroundSize: '200% auto' }}
          >
            De Vanguardia
          </motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-lg text-white/70 max-w-md leading-relaxed"
        >
          Desliza hacia abajo para explorar nuestras soluciones de 
          <span className="text-[#C4FF85] font-semibold"> automatización e inteligencia artificial</span>
        </motion.p>

        {/* Indicador de scroll mejorado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 relative"
          aria-hidden
        >
          {/* Círculo exterior animado */}
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.6, 1, 0.6],
              borderColor: ["rgba(255,255,255,0.1)", "rgba(196,255,133,0.3)", "rgba(255,255,255,0.1)"]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-16 h-16 rounded-full border-2 border-white/10 bg-white/[0.02] backdrop-blur-xl flex items-center justify-center"
          >
            {/* Flecha animada */}
            <motion.div
              animate={{ 
                y: [0, 8, 0],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative"
            >
              <ArrowRight className="w-6 h-6 text-[#C4FF85] rotate-90" />
              
              {/* Efecto de glow en hover */}
              <motion.div
                className="absolute inset-0 bg-[#C4FF85] rounded-full blur-md opacity-0"
                whileHover={{ opacity: 0.3 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </motion.div>

          {/* Anillos concéntricos pulsantes */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0, 0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="absolute inset-0 border-2 border-[#C4FF85]/30 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.6, 1], opacity: [0, 0.3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1.2 }}
            className="absolute inset-0 border border-[#C4FF85]/20 rounded-full"
          />
        </motion.div>

        {/* Línea de progreso vertical */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 h-20 w-px bg-gradient-to-b from-[#C4FF85] via-[#C4FF85]/50 to-transparent rounded-full"
        />

        {/* Texto inferior sutil */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-6 flex items-center gap-3 text-sm text-white/40"
        >
          <Zap size={14} className="text-[#C4FF85]" />
          <span>Scroll para continuar</span>
        </motion.div>
      </div>

      <style jsx>{`
        .animate-pulse-slow {
          animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-pulse-slow {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;
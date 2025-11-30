import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

const SecurityBadge = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="inline-flex items-center space-x-3 glassmorphism rounded-full px-4 py-2"
    >
      <ShieldCheck className="w-5 h-5 text-emerald-400" />
      <div className="text-sm">
        <span className="font-medium text-foreground">Monitoreo 24/7 • Contención automática • Cumplimiento</span>
        <span className="text-foreground/60 ml-2">Respuesta inicial en menos de 5 minutos</span>
      </div>
    </motion.div>
  )
}

export default SecurityBadge
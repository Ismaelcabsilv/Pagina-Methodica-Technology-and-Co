import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Calendar, X } from 'lucide-react'
import { useState } from 'react'

const FloatingCTA = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3"
      >
        {/* WhatsApp Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl shadow-green-500/25 transition-all duration-200"
        >
          <MessageCircle size={24} />
        </motion.button>

        {/* Main CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsBookingOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-4 rounded-full shadow-2xl shadow-emerald-500/25 font-semibold flex items-center space-x-2 transition-all duration-200"
        >
          <Calendar size={20} />
          <span>Agenda una consulta</span>
        </motion.button>
      </motion.div>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsBookingOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-background border border-white/10 rounded-2xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold">Agendar consulta</h3>
                <button
                  onClick={() => setIsBookingOpen(false)}
                  className="text-foreground/60 hover:text-foreground"
                >
                  <X size={24} />
                </button>
              </div>
              
              <p className="text-foreground/70 mb-6">
                ¿Prefieres que te contactemos? Déjanos tus datos y te llamaremos en menos de 24 horas.
              </p>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-emerald-400 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-emerald-400 transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Teléfono / WhatsApp"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-emerald-400 transition-colors"
                />
                <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-emerald-400 transition-colors">
                  <option>Selecciona el tipo de consulta</option>
                  <option>Chatbot / Automatización</option>
                  <option>Facturación / Cobros</option>
                  <option>Infraestructura AWS</option>
                  <option>Contact Center</option>
                  <option>Seguridad</option>
                </select>
                
                <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-medium transition-all duration-200">
                  Solicitar llamada
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default FloatingCTA
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const CelebrationModal = ({ isOpen, result, onClose }) => {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    if (isOpen) {
      // Create confetti particles
      const particles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -10,
        color: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF8B94', '#95E1D3', '#FFD93D'][Math.floor(Math.random() * 6)],
        rotation: Math.random() * 360,
        delay: Math.random() * 0.5,
      }));
      setConfetti(particles);

      // Auto close after 5 seconds
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
              }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md mx-4 pointer-events-auto relative overflow-hidden"
            >
              {/* Confetti Container */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {confetti.map((particle) => (
                  <motion.div
                    key={particle.id}
                    initial={{
                      x: `${particle.x}%`,
                      y: -10,
                      rotate: particle.rotation,
                      opacity: 1,
                    }}
                    animate={{
                      y: typeof window !== 'undefined' ? window.innerHeight + 50 : 1000,
                      rotate: particle.rotation + 360,
                      opacity: [1, 1, 0],
                    }}
                    transition={{
                      duration: 2 + Math.random(),
                      delay: particle.delay,
                      ease: 'easeOut',
                    }}
                    className="absolute w-3 h-3 rounded-full"
                    style={{ backgroundColor: particle.color }}
                  />
                ))}
              </div>

              {/* Streamers Effect */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{
                      x: '50%',
                      y: '50%',
                      scale: 0,
                      rotate: (i * 18) + Math.random() * 10,
                    }}
                    animate={{
                      scale: [0, 1.5, 1],
                      x: `${50 + Math.cos(i * 18 * Math.PI / 180) * 200}%`,
                      y: `${50 + Math.sin(i * 18 * Math.PI / 180) * 200}%`,
                      opacity: [1, 1, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.05,
                      ease: 'easeOut',
                    }}
                    className="absolute w-2 h-20 rounded-full"
                    style={{
                      backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF8B94', '#95E1D3', '#FFD93D'][i % 6],
                      transformOrigin: 'center',
                    }}
                  />
                ))}
              </div>

              {/* Content */}
              <div className="relative z-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="text-6xl mb-4"
                >
                  🎉
                </motion.div>
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
                >
                  ¡Resultado!
                </motion.h2>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-2xl font-semibold text-gray-800 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-4"
                >
                  {result}
                </motion.div>
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  onClick={onClose}
                  className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  ¡Genial!
                </motion.button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CelebrationModal;


import { useState } from 'react';
import { motion } from 'framer-motion';
import { saveSubmission } from '../utils/storage';

const Form = () => {
  const [formData, setFormData] = useState({
    titulo: '',
    vinculo: '',
    profesion: '',
    situacion: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await saveSubmission(formData);
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        titulo: '',
        vinculo: '',
        profesion: '',
        situacion: '',
      });

      // Hide success message after 2 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
      alert('Error al enviar el formulario. Por favor, intenta de nuevo.');
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            🎭 Improruleta
          </h1>
          <p className="text-gray-600 text-lg">Completa el formulario para participar</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
        >
          <div className="space-y-6">
            <div>
              <label htmlFor="titulo" className="block text-gray-700 font-semibold mb-2">
                Título
              </label>
              <input
                type="text"
                id="titulo"
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all text-gray-800"
                placeholder="Ej: El detective perdido"
                required
              />
            </div>

            <div>
              <label htmlFor="vinculo" className="block text-gray-700 font-semibold mb-2">
                Vínculo para dos personas
              </label>
              <input
                type="text"
                id="vinculo"
                name="vinculo"
                value={formData.vinculo}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border-2 border-pink-200 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all text-gray-800"
                placeholder="Ej: Hermanos gemelos"
                required
              />
            </div>

            <div>
              <label htmlFor="profesion" className="block text-gray-700 font-semibold mb-2">
                Profesión
              </label>
              <input
                type="text"
                id="profesion"
                name="profesion"
                value={formData.profesion}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border-2 border-orange-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all text-gray-800"
                placeholder="Ej: Chef de sushi"
                required
              />
            </div>

            <div>
              <label htmlFor="situacion" className="block text-gray-700 font-semibold mb-2">
                Situación
              </label>
              <input
                type="text"
                id="situacion"
                name="situacion"
                value={formData.situacion}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-2xl border-2 border-yellow-200 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-200 transition-all text-gray-800"
                placeholder="Ej: En una isla desierta"
                required
              />
            </div>
          </div>

          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="mt-6 p-4 bg-green-100 border-2 border-green-400 rounded-2xl text-green-800 text-center font-semibold"
            >
              ¡Formulario enviado exitosamente! 🎉
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full mt-8 py-4 rounded-2xl font-bold text-lg text-white shadow-lg transition-all ${
              isSubmitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600'
            }`}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar'}
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
};

export default Form;


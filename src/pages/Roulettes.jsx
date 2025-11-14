import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiRefreshCw } from 'react-icons/fi';
import Roulette from '../components/Roulette';
import CelebrationModal from '../components/CelebrationModal';
import { getFieldValues, clearFieldValues, clearAllFieldValues } from '../utils/storage';

const Roulettes = () => {
  const navigate = useNavigate();
  const [modalResult, setModalResult] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoulette, setSelectedRoulette] = useState('all');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [rouletteData, setRouletteData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fieldConfig = [
    { key: 'titulo', label: 'Título' },
    { key: 'vinculo', label: 'Vínculo para dos personas' },
    { key: 'profesion', label: 'Profesión' },
    { key: 'situacion', label: 'Situación' },
  ];

  // Load roulette data
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = {};
        for (const field of fieldConfig) {
          data[field.key] = await getFieldValues(field.key);
        }
        setRouletteData(data);
      } catch (error) {
        console.error('Error loading roulette data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshKey]);

  const handleRouletteResult = (result) => {
    setModalResult(result);
    setIsModalOpen(true);
  };

  const handleDeleteOptions = () => {
    setShowConfirmModal(true);
  };

  const confirmDelete = async () => {
    try {
      if (selectedRoulette === 'all') {
        await clearAllFieldValues();
      } else {
        await clearFieldValues(selectedRoulette);
      }
      setShowConfirmModal(false);
      setRefreshKey(prev => prev + 1); // Force re-render
    } catch (error) {
      console.error('Error deleting options:', error);
      alert('Error al eliminar las opciones. Por favor, intenta de nuevo.');
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setRefreshKey(prev => prev + 1);
    // Small delay to show the refresh animation
    setTimeout(() => {
      setIsRefreshing(false);
    }, 500);
  };

  const filteredRoulettes = selectedRoulette === 'all' 
    ? fieldConfig 
    : fieldConfig.filter(field => field.key === selectedRoulette);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            🎰 Ruletas de Impro
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            ¡Gira las ruletas y descubre los resultados!
          </p>
          <motion.button
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
          >
            ← Volver al Formulario
          </motion.button>
        </motion.div>

        {/* Filter Select */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 max-w-md mx-auto"
        >
          <label htmlFor="roulette-filter" className="block text-gray-700 font-semibold mb-2 text-center">
            Filtrar Ruleta
          </label>
          <div className="flex gap-3">
            <select
              id="roulette-filter"
              value={selectedRoulette}
              onChange={(e) => setSelectedRoulette(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all text-gray-800 bg-white font-semibold shadow-lg"
            >
              <option value="all">Todas las Ruletas</option>
              {fieldConfig.map((field) => (
                <option key={field.key} value={field.key}>
                  {field.label}
                </option>
              ))}
            </select>
            <motion.button
              onClick={handleRefresh}
              disabled={isRefreshing}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ rotate: isRefreshing ? 360 : 0 }}
              transition={{ duration: 0.5 }}
              className="px-3 py-3 w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              title="Actualizar ruletas"
            >
              <FiRefreshCw className="w-5 h-5" />
            </motion.button>
          </div>
          
          {/* Delete Button */}
          <motion.button
            onClick={handleDeleteOptions}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-4 px-4 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 transition-all shadow-lg"
          >
            🗑️ Borrar opciones
          </motion.button>
        </motion.div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <p className="mt-4 text-gray-600">Cargando ruletas...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {filteredRoulettes.map((field, index) => {
                const items = rouletteData[field.key] || [];
                return (
                  <motion.div
                    key={field.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={selectedRoulette !== 'all' ? 'md:col-span-2 flex justify-center' : ''}
                  >
                    <Roulette
                      items={items}
                      fieldName={field.label}
                      onResult={handleRouletteResult}
                    />
                  </motion.div>
                );
              })}
            </div>

            {fieldConfig.every(field => (rouletteData[field.key] || []).length === 0) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 text-center"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
              <p className="text-gray-600 text-lg mb-4">
                No hay datos aún. ¡Completa el formulario primero!
              </p>
              <motion.button
                onClick={() => navigate('/')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
              >
                Ir al Formulario
              </motion.button>
            </div>
          </motion.div>
            )}
          </>
        )}
      </div>

      <CelebrationModal
        isOpen={isModalOpen}
        result={modalResult}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirmModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Modal */}
            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white rounded-3xl shadow-2xl p-8 max-w-md mx-4 pointer-events-auto"
              >
                <div className="text-center">
                  <div className="text-5xl mb-4">⚠️</div>
                  <h2 className="text-2xl font-bold mb-4 text-gray-800">
                    ¿Estás seguro?
                  </h2>
                  <p className="text-gray-600 mb-6">
                    {selectedRoulette === 'all'
                      ? 'Esto eliminará todas las opciones de todas las ruletas. Esta acción no se puede deshacer.'
                      : `Esto eliminará todas las opciones de la ruleta "${fieldConfig.find(f => f.key === selectedRoulette)?.label}". Esta acción no se puede deshacer.`}
                  </p>
                  <div className="flex gap-4">
                    <motion.button
                      onClick={() => setShowConfirmModal(false)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-6 py-3 rounded-2xl font-semibold bg-gray-200 text-gray-800 hover:bg-gray-300 transition-all"
                    >
                      Cancelar
                    </motion.button>
                    <motion.button
                      onClick={confirmDelete}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-6 py-3 rounded-2xl font-semibold bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 transition-all shadow-lg"
                    >
                      Eliminar
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Roulettes;


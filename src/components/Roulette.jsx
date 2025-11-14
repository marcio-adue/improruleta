import { useState } from 'react';
import { motion } from 'framer-motion';

const Roulette = ({ items, fieldName, onResult }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);

  if (!items || items.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center shadow-xl">
        <p className="text-gray-500 text-lg">No hay datos para esta ruleta</p>
      </div>
    );
  }

  const spin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    const spins = 5 + Math.random() * 3; // 5-8 full rotations
    const randomItem = Math.floor(Math.random() * items.length);
    const anglePerItem = 360 / items.length;
    const targetRotation = spins * 360 + (360 - (randomItem * anglePerItem)) - (anglePerItem / 2);
    
    setRotation(prev => prev + targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      onResult(items[randomItem]);
    }, 3000);
  };

  const anglePerItem = 360 / items.length;
  const radius = 150; // Half of 300px
  
  const colors = [
    '#A78BFA', // purple-400
    '#EC4899', // pink-400
    '#F87171', // red-400
    '#FB923C', // orange-400
    '#FCD34D', // yellow-400
    '#4ADE80', // green-400
    '#60A5FA', // blue-400
    '#818CF8', // indigo-400
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
      <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
        {fieldName}
      </h3>
      
      <div className="relative mx-auto" style={{ width: '300px', height: '300px' }}>
        {/* Wheel Container */}
        <div className="relative w-full h-full">
          <motion.div
            animate={{ rotate: rotation }}
            transition={{
              type: 'spring',
              stiffness: 50,
              damping: 15,
              duration: 3,
            }}
            className="relative w-full h-full rounded-full overflow-hidden shadow-2xl"
            style={{ 
              transformOrigin: 'center',
            }}
          >
            {/* SVG Wheel */}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 300 300"
              className="absolute top-0 left-0 w-full h-full"
              style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
            >
              {items.map((item, index) => {
                const startAngle = index * anglePerItem;
                const endAngle = (index + 1) * anglePerItem;
                const midAngle = (startAngle + endAngle) / 2;
                const color = colors[index % colors.length];
                
                // Convert angles to radians and calculate arc
                const startRad = (startAngle * Math.PI) / 180;
                const endRad = (endAngle * Math.PI) / 180;
                
                const centerX = 150;
                const centerY = 150;
                const radius = 150;
                
                const x1 = centerX + radius * Math.cos(startRad);
                const y1 = centerY + radius * Math.sin(startRad);
                const x2 = centerX + radius * Math.cos(endRad);
                const y2 = centerY + radius * Math.sin(endRad);
                
                const largeArc = anglePerItem > 180 ? 1 : 0;
                
                const pathData = [
                  `M ${centerX} ${centerY}`,
                  `L ${x1} ${y1}`,
                  `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
                  'Z'
                ].join(' ');
                
                // Text position
                const textAngle = (midAngle * Math.PI) / 180;
                const textRadius = radius * 0.65;
                const textX = centerX + textRadius * Math.cos(textAngle);
                const textY = centerY + textRadius * Math.sin(textAngle);
                
                // Rotate text to be readable (flip if on bottom half)
                const textRotation = midAngle > 90 && midAngle < 270 
                  ? midAngle + 180 + 90  // Bottom half: flip 180 degrees
                  : midAngle + 90;        // Top half: normal
                
                return (
                  <g key={`segment-${index}`}>
                    <path
                      d={pathData}
                      fill={color}
                      stroke="rgba(255, 255, 255, 0.6)"
                      strokeWidth="2"
                    />
                    <text
                      x={textX}
                      y={textY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="12"
                      fontWeight="bold"
                      transform={`rotate(${textRotation} ${textX} ${textY})`}
                      style={{
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))',
                      }}
                      className="pointer-events-none select-none"
                    >
                      {item.length > 20 ? item.substring(0, 20) + '...' : item}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>

          {/* Center Circle */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg z-10 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">🎯</span>
            </div>
          </div>

          {/* Pointer */}
          <div
            className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-20 pointer-events-none"
            style={{
              width: 0,
              height: 0,
              borderLeft: '15px solid transparent',
              borderRight: '15px solid transparent',
              borderTop: '30px solid #FFD93D',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
            }}
          />
        </div>
      </div>

      {/* Spin Button */}
      <motion.button
        onClick={spin}
        disabled={isSpinning}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`mt-6 w-full py-4 rounded-2xl font-bold text-lg text-white shadow-lg transition-all ${
          isSpinning
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600'
        }`}
      >
        {isSpinning ? 'Girando...' : '¡Girar la Ruleta!'}
      </motion.button>
    </div>
  );
};

export default Roulette;


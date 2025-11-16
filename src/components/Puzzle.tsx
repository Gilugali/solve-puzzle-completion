import { motion } from 'framer-motion';

interface PuzzleProps {
  revealedPieces: number;
  totalPieces: number;
  rows?: number;
  cols?: number;
}

const Puzzle = ({ revealedPieces, totalPieces, rows = 6, cols = 6 }: PuzzleProps) => {
  const revealPercentage = (revealedPieces / totalPieces) * 100;
  
  // Calculate aspect ratio based on grid dimensions
  const aspectRatio = `${cols} / ${rows}`;

  // Create array of piece indices
  const pieces = Array.from({ length: totalPieces }, (_, i) => i);

  return (
    <div className="w-full max-w-lg mx-auto">
      <motion.div
        className="relative rounded-2xl overflow-hidden shadow-lg bg-white/50 backdrop-blur-sm"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="relative" style={{ aspectRatio }}>
          {/* Blurred/Pixelated background image */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="/stuart.png"
              alt="Puzzle"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: 'blur(8px) brightness(0.9)' }}
            />
          </div>

          {/* Square block overlay grid */}
          <div
            className="absolute inset-0"
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gridTemplateRows: `repeat(${rows}, 1fr)`,
              gap: '2px',
            }}
          >
            {pieces.map((pieceIndex) => {
              const isRevealed = pieceIndex < revealedPieces;

              return (
                <motion.div
                  key={pieceIndex}
                  className="bg-gradient-to-br from-blue-200 via-sky-200 to-blue-300 border border-blue-300/60 shadow-sm rounded-sm"
                  initial={{ opacity: 1, scale: 1 }}
                  animate={{ 
                    opacity: isRevealed ? 0 : 1,
                    scale: isRevealed ? 0.95 : 1,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeOut',
                  }}
                />
              );
            })}
          </div>

          {/* Progress indicator - Below the puzzle */}
        </div>
        
        {/* Progress bar below puzzle */}
        <div className="bg-white/95 backdrop-blur-md rounded-b-xl px-5 py-4 border-t border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-blue-600">
              {revealedPieces}/{totalPieces} pieces unlocked
            </span>
          </div>
          <div className="w-full bg-blue-100 rounded-full h-2.5 overflow-hidden shadow-inner">
            <motion.div
              className="bg-gradient-to-r from-blue-300 via-sky-300 to-blue-400 h-2.5 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${revealPercentage}%` }}
              transition={{ 
                duration: 0.6,
                ease: 'easeOut',
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Puzzle;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const rules = [
  {
    title: 'The Two Reveals',
    content: "There are two special surprises waiting at the end.\nFinish all 35 questions to unlock the first reveal.\nThen you’ll face 5 final challenges, 😒tough math mixed with real life logic😊.\nBeat those… and the last reveal opens."
  },
  {
    title: 'Solo Mission',
    content: "This is a one-player challenge.\nNo teammates, no whispers, no help.\nIf you can’t stay fair, don’t start ⛔️"
  },
  {
    title: 'Dares & Lives',
  content: "Get a question wrong? You’ll get a light, friendly dare.\nThe developer also gets a notification 👀\nYou get 3 chances before a dare appears.\nAfter completing it, you gain 5 more tries.\nUse them wisely, after that, you must call for help from the developer. NO HELP FROM OTHERS‼️"
  },
  {
    title: 'Daily Discipline',
    content: "Every time you solve 5 questions, one piece of the reveal puzzle unlocks.\nMore answers = more pieces revealed, until the full puzzle appears."
  },
  {
    title: 'No Exit Button',
    content: "Once you begin…you finish.\nNo backing out."
  }
];

const Home = () => {
  const navigate = useNavigate();
  const [showRules, setShowRules] = useState(false);
  const [currentRuleIndex, setCurrentRuleIndex] = useState(0);

  const handleStart = () => {
    setShowRules(true);
  };

  const handleNext = () => {
    if (currentRuleIndex < rules.length - 1) {
      setCurrentRuleIndex(currentRuleIndex + 1);
    } else {
      // Navigate to quiz after last rule
      navigate('/quiz');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!showRules) {
        handleStart();
      } else {
        handleNext();
      }
    }
  };

  if (!showRules) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-b from-blue-50 via-sky-50 to-white"
      >
        <motion.div
          initial={{ scale: 0.9 }} 
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center space-y-8"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent mb-4"
          >

          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-blue-400 font-medium max-w-md mx-auto"
          >
          
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            onKeyDown={handleKeyDown}
            className="px-8 py-4 bg-gradient-to-r from-blue-400 via-sky-400 to-blue-500 hover:from-blue-500 hover:via-sky-500 hover:to-blue-600 text-white text-x animate-bounce font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300"
            aria-label="Start the Challenge"
            tabIndex={0}
          >
            Start the Challenge
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-b from-blue-50 via-sky-50 to-white"
    >
      <div className="w-full max-w-2xl relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRuleIndex}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12"
          >
            <div className="text-center space-y-6">
              <motion.h2
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-sky-500 bg-clip-text text-transparent"
              >
                {rules[currentRuleIndex].title}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-gray-700 leading-relaxed"
              >
                {rules[currentRuleIndex].content}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  onKeyDown={handleKeyDown}
                  className="px-8 py-4 bg-gradient-to-r from-blue-400 via-sky-400 to-blue-500 hover:from-blue-500 hover:via-sky-500 hover:to-blue-600 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300"
                  aria-label={currentRuleIndex === rules.length - 1 ? "I'm In - Start Challenge" : "Next Rule"}
                  tabIndex={0}
                >
                  {currentRuleIndex === rules.length - 1 ? "I'm In" : 'Next'}
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center gap-2 pt-4"
              >
                {rules.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentRuleIndex
                        ? 'w-8 bg-blue-400'
                        : 'w-2 bg-gray-300'
                    }`}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Home;


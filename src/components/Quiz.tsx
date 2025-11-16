import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';
import { finalQuestions } from '../data/finalQuestions';
import { compliments } from '../data/compliments';
import { dares } from '../data/dares';
import type { GameState } from '../types';
import { 
  TOTAL_PIECES, 
  GRID_ROWS, 
  GRID_COLS, 
  QUESTIONS_PER_DAY, 
  TOTAL_MAIN_QUESTIONS,
  FINAL_QUESTIONS_COUNT 
} from '../types';
import { saveGameState, loadGameState, clearGameState } from '../utils/storage';
import Puzzle from './Puzzle';
import Video from './Video';

const Quiz = () => {
  const navigate = useNavigate();
  
  // Initialize game state with all required fields
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = loadGameState();
    if (saved) {
      return {
        ...saved,
        wrongAttempts: saved.wrongAttempts ?? {},
        dailyQuestionsAnswered: saved.dailyQuestionsAnswered ?? 0,
        currentDay: saved.currentDay ?? 1,
        lastPlayDate: saved.lastPlayDate ?? null,
        gamePhase: saved.gamePhase ?? 'main',
        videoWatched: saved.videoWatched ?? false,
        finalQuestionsStarted: saved.finalQuestionsStarted ?? false,
        gameFailed: saved.gameFailed ?? false,
        revealedPieces: saved.revealedPieces ?? 0,
        totalPieces: saved.totalPieces ?? TOTAL_PIECES,
      };
    }
    return {
      currentQuestionIndex: 0,
      correctAnswers: 0,
      totalQuestions: TOTAL_MAIN_QUESTIONS,
      completed: false,
      answeredQuestions: [],
      revealedPieces: 0,
      totalPieces: TOTAL_PIECES,
      wrongAttempts: {},
      dailyQuestionsAnswered: 0,
      currentDay: 1,
      lastPlayDate: null,
      gamePhase: 'main',
      videoWatched: false,
      finalQuestionsStarted: false,
      gameFailed: false,
    };
  });

  const [userAnswer, setUserAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [inputShake, setInputShake] = useState(false);
  const [inputGlow, setInputGlow] = useState(false);
  const [showDare, setShowDare] = useState(false);
  const [currentDare, setCurrentDare] = useState('');
  const [showAssistanceWarning, setShowAssistanceWarning] = useState(false);
  const [isLastChance, setIsLastChance] = useState(false);

  // Get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  // Check if we need to reset daily counter
  useEffect(() => {
    const today = getCurrentDate();
    if (gameState.lastPlayDate !== today) {
      // New day - reset daily counter if needed
      if (gameState.lastPlayDate && gameState.dailyQuestionsAnswered >= QUESTIONS_PER_DAY) {
        setGameState((prev) => ({
          ...prev,
          dailyQuestionsAnswered: 0,
          currentDay: Math.min(prev.currentDay + 1, 7),
          lastPlayDate: today,
        }));
      } else if (!gameState.lastPlayDate) {
        setGameState((prev) => ({
          ...prev,
          lastPlayDate: today,
        }));
      }
    }
  }, [gameState.lastPlayDate, gameState.dailyQuestionsAnswered]);

  // Get current question based on phase
  const getCurrentQuestion = () => {
    if (gameState.gamePhase === 'final') {
      const finalIndex = gameState.currentQuestionIndex - TOTAL_MAIN_QUESTIONS;
      return finalQuestions[finalIndex];
    }
    return questions[gameState.currentQuestionIndex];
  };

  const currentQuestion = getCurrentQuestion();
  const isMainPhase = gameState.gamePhase === 'main';
  const isFinalPhase = gameState.gamePhase === 'final';
  const totalQuestions = isMainPhase ? TOTAL_MAIN_QUESTIONS : FINAL_QUESTIONS_COUNT;
  const currentQuestionNumber = isMainPhase 
    ? gameState.currentQuestionIndex + 1 
    : (gameState.currentQuestionIndex - TOTAL_MAIN_QUESTIONS) + 1;

  // Check daily limit
  const canAnswerMoreToday = gameState.dailyQuestionsAnswered < QUESTIONS_PER_DAY;
  const questionsRemainingToday = QUESTIONS_PER_DAY - gameState.dailyQuestionsAnswered;

  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  useEffect(() => {
    if (gameState.completed) {
      navigate('/result');
    }
    if (gameState.gameFailed) {
      // Show game over screen and reset
      setTimeout(() => {
        if (confirm('Game Over! You have failed. The game will restart.')) {
          clearGameState();
          navigate('/');
        }
      }, 2000);
    }
  }, [gameState.completed, gameState.gameFailed, navigate]);

  // Handle video completion
  const handleVideoComplete = () => {
    setGameState((prev) => ({
      ...prev,
      videoWatched: true,
      gamePhase: 'final',
      currentQuestionIndex: TOTAL_MAIN_QUESTIONS, // Start final questions
    }));
  };

  // Show video after 35 questions
  if (isMainPhase && gameState.correctAnswers >= TOTAL_MAIN_QUESTIONS && !gameState.videoWatched) {
    return (
      <Video 
        videoUrl="/video.mp4" // Replace with your video URL
        onComplete={handleVideoComplete}
      />
    );
  }

  const normalizeAnswer = (answer: string | number): string => {
    if (typeof answer === 'number') {
      return answer.toString().trim();
    }
    return answer.toString().trim().toUpperCase();
  };

  const checkAnswer = () => {
    if (!userAnswer.trim()) {
      return;
    }

    // Check daily limit
    if (isMainPhase && !canAnswerMoreToday) {
      alert(`You've reached your daily limit of ${QUESTIONS_PER_DAY} questions. Come back tomorrow!`);
      return;
    }

    const userInput = userAnswer.trim();
    const correctAnswer = currentQuestion.answer;
    
    let correct = false;
    
    // Handle numeric answers
    if (typeof correctAnswer === 'number') {
      const userNum = parseFloat(userInput);
      if (!isNaN(userNum)) {
        correct = userNum === correctAnswer;
      }
    } else {
      // Handle string answers (case-insensitive)
      correct = userInput.toUpperCase() === normalizeAnswer(correctAnswer);
    }
    
    setIsCorrect(correct);

    if (correct) {
      const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
      setFeedbackMessage(randomCompliment);
      setShowFeedback(true); // Show feedback and allow moving to next question
      
      // Green glow effect
      setInputGlow(true);
      setTimeout(() => setInputGlow(false), 1000);
      
      const newCorrectAnswers = gameState.correctAnswers + 1;
      
      // Unlock puzzle piece after every correct answer
      const shouldUnlockPiece = true;
      
      // Reset wrong attempts for this question
      const newWrongAttempts = { ...gameState.wrongAttempts };
      delete newWrongAttempts[currentQuestion.id];
      
      setGameState((prev) => ({
        ...prev,
        correctAnswers: newCorrectAnswers,
        answeredQuestions: [...prev.answeredQuestions, currentQuestion.id],
        revealedPieces: shouldUnlockPiece 
          ? Math.min(prev.revealedPieces + 1, prev.totalPieces)
          : prev.revealedPieces,
        wrongAttempts: newWrongAttempts,
        dailyQuestionsAnswered: isMainPhase ? prev.dailyQuestionsAnswered + 1 : prev.dailyQuestionsAnswered,
        lastPlayDate: getCurrentDate(),
      }));
    } else {
      // Wrong answer
      const wrongCount = (gameState.wrongAttempts[currentQuestion.id] || 0) + 1;
      const newWrongAttempts = { ...gameState.wrongAttempts, [currentQuestion.id]: wrongCount };
      
      // Shake effect
      setInputShake(true);
      setTimeout(() => setInputShake(false), 500);

      // Check if this is the 3rd wrong attempt (trigger dare)
      if (wrongCount === 3) {
        const randomDare = dares[Math.floor(Math.random() * dares.length)];
        setCurrentDare(randomDare);
        setShowDare(true);
        setShowFeedback(true); // Show feedback but they need to acknowledge dare
        setFeedbackMessage(`You've gotten this wrong 3 times. Here's your dare: ${randomDare}`);
      }
      // Check if this is the 8th wrong attempt (3 + 5 more = assistance needed)
      else if (wrongCount === 8) {
        setShowAssistanceWarning(true);
        setIsLastChance(true);
        setShowFeedback(true); // Show feedback but they need to acknowledge assistance
        setFeedbackMessage('You need assistance! The developer has been notified. This is your LAST CHANCE.');
      }
      // Check if this is the 9th wrong attempt (game over)
      else if (wrongCount === 9) {
        setGameState((prev) => ({
          ...prev,
          gameFailed: true,
        }));
        setShowFeedback(true);
        setFeedbackMessage('Game Over! You have failed this question too many times.');
        return;
      }
      else {
        // For 1st, 2nd, 4th-7th wrong attempts: show feedback but allow retry
        setFeedbackMessage(`Wrong answer. ${isLastChance ? '⚠️ LAST CHANCE!' : `Attempts: ${wrongCount}/3 (before dare), then 5 more before assistance`}`);
        setShowFeedback(true);
        // Clear input but keep it enabled for retry
        setUserAnswer('');
      }

      setGameState((prev) => ({
        ...prev,
        wrongAttempts: newWrongAttempts,
      }));
    }
  };

  const handleNext = () => {
    if (showDare) {
      setShowDare(false);
      return;
    }
    if (showAssistanceWarning) {
      setShowAssistanceWarning(false);
      return;
    }

    const isLastQuestion = isMainPhase 
      ? gameState.currentQuestionIndex >= TOTAL_MAIN_QUESTIONS - 1
      : gameState.currentQuestionIndex >= TOTAL_MAIN_QUESTIONS + FINAL_QUESTIONS_COUNT - 1;

    if (!isLastQuestion) {
      setGameState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      }));
      setUserAnswer('');
      setShowFeedback(false);
      setIsLastChance(false);
    } else {
      setGameState((prev) => ({
        ...prev,
        completed: true,
      }));
      navigate('/result');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !showFeedback) {
      checkAnswer();
    } else if (e.key === 'Enter' && showFeedback && !showDare && !showAssistanceWarning) {
      handleNext();
    }
  };

  // Show daily limit message if reached
  if (isMainPhase && !canAnswerMoreToday) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-b from-blue-50 via-sky-50 to-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md text-center space-y-6"
        >
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-sky-500 bg-clip-text text-transparent">
            Daily Limit Reached
          </h2>
          <p className="text-lg text-gray-700">
            You've answered {QUESTIONS_PER_DAY} questions today. Come back tomorrow to continue!
          </p>
          <p className="text-sm text-gray-500">
            Day {gameState.currentDay} of 7
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-gradient-to-b from-blue-50 via-sky-50 to-white">
      <div className="w-full max-w-3xl space-y-6">
        {/* Puzzle Reveal Panel - At the Top */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Puzzle 
            revealedPieces={gameState.revealedPieces} 
            totalPieces={gameState.totalPieces}
            rows={GRID_ROWS}
            cols={GRID_COLS}
          />
        </motion.div>

        {/* Question Box - Middle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-8 space-y-6"
        >
          {/* Badge row */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="px-4 py-2 bg-blue-100 rounded-full">
              <span className="text-sm font-semibold text-blue-600">
                {isFinalPhase ? 'Final ' : ''}Question {currentQuestionNumber} of {totalQuestions}
              </span>
            </div>
            <div className="px-4 py-2 bg-sky-100 rounded-full">
              <span className="text-sm font-semibold text-sky-600">
                {currentQuestion.type === 'math' ? '🔢 Math' : '⚗️ Chemistry'}
              </span>
            </div>
            {isMainPhase && (
              <div className="px-4 py-2 bg-blue-100 rounded-full">
                <span className="text-sm font-semibold text-blue-600">
                  Day {gameState.currentDay}/7 - {questionsRemainingToday} left today
                </span>
              </div>
            )}
          </div>

          {/* Large question text */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center leading-tight">
            {currentQuestion.question}
          </h2>

          {/* Wrong attempts warning */}
          {gameState.wrongAttempts[currentQuestion.id] && (
            <div className="text-center">
              <span className="text-sm font-semibold text-orange-600">
                Wrong attempts: {gameState.wrongAttempts[currentQuestion.id]}
                {gameState.wrongAttempts[currentQuestion.id] >= 3 && ' (Dare triggered)'}
                {gameState.wrongAttempts[currentQuestion.id] >= 8 && ' (Assistance requested)'}
              </span>
            </div>
          )}

          {/* Input and buttons */}
          <div className="space-y-4">
            <motion.input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={showFeedback && (isCorrect || showDare || showAssistanceWarning || gameState.gameFailed)}
              placeholder="Enter your answer..."
              animate={{
                x: inputShake ? [0, -10, 10, -10, 10, 0] : 0,
                boxShadow: inputGlow 
                  ? '0 0 20px rgba(34, 197, 94, 0.5)' 
                  : '0 0 0px rgba(0, 0, 0, 0)',
              }}
              transition={{ duration: inputShake ? 0.5 : 0.3 }}
              className="w-full px-6 py-4 text-lg border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
              aria-label="Answer input"
            />

            <AnimatePresence mode="wait">
              {showDare ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-6 rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-300"
                >
                  <p className="text-xl font-semibold text-center text-gray-800 mb-4">
                    🎯 Your Dare:
                  </p>
                  <p className="text-lg text-center text-gray-700 mb-4">
                    {currentDare}
                  </p>
                  <p className="text-sm text-center text-gray-600 mb-4">
                    The developer has been notified. Complete this dare and you'll get 5 more attempts.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleNext}
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-400 via-sky-400 to-blue-500 hover:from-blue-500 hover:via-sky-500 hover:to-blue-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
                  >
                    I've Completed the Dare
                  </motion.button>
                </motion.div>
              ) : showAssistanceWarning ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="p-6 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-300"
                >
                  <p className="text-xl font-semibold text-center text-red-800 mb-4">
                    ⚠️ URGENT: Assistance Requested
                  </p>
                  <p className="text-lg text-center text-gray-700 mb-4">
                    The developer has been notified. You have only 1 more chance before the game ends.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleNext}
                    className="w-full px-6 py-4 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
                  >
                    I Understand - Continue
                  </motion.button>
                </motion.div>
              ) : showFeedback && isCorrect ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <div className="p-6 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300">
                    <p className="text-xl font-semibold text-center text-gray-800">
                      {feedbackMessage}
                    </p>
                    <p className="text-center text-gray-600 mt-2 font-medium">
                      Correct answer: {currentQuestion.answer}
                    </p>
                  </div>

                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleNext}
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-400 via-sky-400 to-blue-500 hover:from-blue-500 hover:via-sky-500 hover:to-blue-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-4 focus:ring-blue-300"
                  >
                    {gameState.currentQuestionIndex < (isMainPhase ? TOTAL_MAIN_QUESTIONS : TOTAL_MAIN_QUESTIONS + FINAL_QUESTIONS_COUNT) - 1
                      ? 'Next Question'
                      : 'See Result'}
                  </motion.button>
                </motion.div>
              ) : showFeedback && !isCorrect ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <div className="p-6 rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-300">
                    <p className="text-xl font-semibold text-center text-gray-800">
                      {feedbackMessage}
                    </p>
                  </div>
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowFeedback(false);
                      setUserAnswer('');
                    }}
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-400 via-sky-400 to-blue-500 hover:from-blue-500 hover:via-sky-500 hover:to-blue-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-4 focus:ring-blue-300"
                  >
                    Try Again
                  </motion.button>
                </motion.div>
              ) : (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={checkAnswer}
                  disabled={!userAnswer.trim()}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-400 via-sky-400 to-blue-500 hover:from-blue-500 hover:via-sky-500 hover:to-blue-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  Check Answer
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Info & Motivation Strip - Bottom */}
        {isMainPhase && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center"
          >
            <div className="inline-block px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md border border-blue-100">
              <span className="text-sm md:text-base font-medium text-gray-700">
                🔓 Answer correctly to unlock a puzzle piece 🧩
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Quiz;

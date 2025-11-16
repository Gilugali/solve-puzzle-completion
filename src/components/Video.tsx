import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface VideoProps {
  videoUrl: string;
  onComplete: () => void;
}

const Video = ({ videoUrl, onComplete }: VideoProps) => {
  const [videoProgress, setVideoProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    // Prevent closing the browser/tab
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!hasCompleted) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [hasCompleted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      if (video.duration) {
        const progress = (video.currentTime / video.duration) * 100;
        setVideoProgress(progress);

        if (progress >= 100 && !hasCompleted) {
          setHasCompleted(true);
          setIsPlaying(false);
          onComplete();
        }
      }
    };

    const handleTimeUpdate = () => {
      updateProgress();
    };

    const handleEnded = () => {
      setHasCompleted(true);
      setIsPlaying(false);
      onComplete();
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    // Update progress every second
    progressIntervalRef.current = window.setInterval(updateProgress, 1000);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [hasCompleted, onComplete]);

  const handlePlay = () => {
    setIsPlaying(true);
    videoRef.current?.play();
  };

  const handlePause = () => {
    setIsPlaying(false);
    videoRef.current?.pause();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-gradient-to-b from-blue-50 via-sky-50 to-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl space-y-6"
      >
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-blue-400 to-sky-500 bg-clip-text text-transparent">
            Watch This Video
          </h2>
          <p className="text-center text-gray-600 mb-6">
            You must watch this video completely before proceeding. The video is blurred until you finish watching.
          </p>

          <div className="relative rounded-xl overflow-hidden bg-black">
            <video
              ref={videoRef}
              src={videoUrl}
              className="w-full h-auto"
              style={{
                filter: hasCompleted ? 'blur(0px)' : 'blur(20px)',
                transition: 'filter 0.5s ease-in-out',
              }}
              controls={hasCompleted}
              onPlay={handlePlay}
              onPause={handlePause}
            />

            {!hasCompleted && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <div className="text-center space-y-4">
                  <div className="text-white text-xl font-semibold">
                    Video will be clear after you watch it completely
                  </div>
                  <div className="w-64 mx-auto bg-white/20 rounded-full h-2">
                    <motion.div
                      className="bg-blue-400 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${videoProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <div className="text-white text-sm">
                    {Math.round(videoProgress)}% watched
                  </div>
                </div>
              </div>
            )}
          </div>

          {hasCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center"
            >
              <p className="text-green-600 font-semibold mb-4">
                ✓ Video completed! You can now proceed to the final questions.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onComplete}
                className="px-8 py-4 bg-gradient-to-r from-blue-400 via-sky-400 to-blue-500 hover:from-blue-500 hover:via-sky-500 hover:to-blue-600 text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                Continue to Final Questions
              </motion.button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Video;

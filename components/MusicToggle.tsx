"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AUDIO_SRC } from "@/lib/constants";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const userPausedRef = useRef(false);
  const unlockedRef = useRef(false);
  const detachListenersRef = useRef<(() => void) | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "auto";
    audioRef.current = audio;

    let disposed = false;

    const handlePlay = () => {
      if (!disposed) {
        setIsPlaying(true);
      }
    };

    const handlePause = () => {
      if (!disposed) {
        setIsPlaying(false);
      }
    };

    const detachUnlockListeners = () => {
      window.removeEventListener("click", unlockOnGesture, true);
      window.removeEventListener("touchend", unlockOnGesture, true);
      window.removeEventListener("keydown", unlockOnGesture, true);
    };

    detachListenersRef.current = detachUnlockListeners;

    const attemptAutoplay = () => {
      if (disposed || unlockedRef.current || userPausedRef.current) return;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (disposed) return;
            unlockedRef.current = true;
            detachUnlockListeners();
          })
          .catch(() => {
            if (!disposed) {
              setIsPlaying(false);
            }
          });
      } else {
        unlockedRef.current = true;
        detachUnlockListeners();
      }
    };

    function unlockOnGesture(event: Event) {
      if (disposed || unlockedRef.current || userPausedRef.current) return;

      const target = event.target;
      if (target instanceof Node && buttonRef.current?.contains(target)) {
        return;
      }

      attemptAutoplay();
    }

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    window.addEventListener("click", unlockOnGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchend", unlockOnGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", unlockOnGesture, {
      capture: true,
      passive: true,
    });

    attemptAutoplay();

    return () => {
      disposed = true;
      detachUnlockListeners();
      detachListenersRef.current = null;
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userPausedRef.current = true;
      detachListenersRef.current?.();
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      try {
        await audio.play();
        unlockedRef.current = true;
        detachListenersRef.current?.();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      onClick={toggleMusic}
      whileTap={{ scale: 0.94 }}
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
      aria-pressed={isPlaying}
      title={isPlaying ? "Mute music" : "Play soft music"}
      className="fixed top-4 right-4 z-30 flex items-center justify-center w-11 h-11 rounded-full bg-cream-50/90 backdrop-blur-sm border border-sage-400/35 text-sage-700 shadow-card hover:bg-cream-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
    >
      {isPlaying ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </motion.button>
  );
}

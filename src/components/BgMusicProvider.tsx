"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type BgMusicContextValue = {
  isPlaying: boolean;
  toggle: () => void;
};

const BgMusicContext = createContext<BgMusicContextValue | null>(null);

export function useBgMusic() {
  const ctx = useContext(BgMusicContext);
  if (!ctx) throw new Error("useBgMusic must be used within BgMusicProvider");
  return ctx;
}

export function BgMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/bg-music.m4a");
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.55;
    audioRef.current = audio;

    const syncPlaying = () => setIsPlaying(!audio.paused);
    audio.addEventListener("play", syncPlaying);
    audio.addEventListener("pause", syncPlaying);

    const tryPlay = () => {
      if (userPausedRef.current) return;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    };

    // Attempt autoplay on load (may be blocked by browser policy)
    tryPlay();

    // If autoplay was blocked, start on first user gesture
    const unlock = () => {
      if (!userPausedRef.current && audio.paused) tryPlay();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);

    return () => {
      audio.removeEventListener("play", syncPlaying);
      audio.removeEventListener("pause", syncPlaying);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userPausedRef.current = false;
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  }, []);

  return (
    <BgMusicContext.Provider value={{ isPlaying, toggle }}>
      {children}
    </BgMusicContext.Provider>
  );
}

import React, { useState, useEffect, useRef, type ChangeEvent, type MouseEvent as ReactMouseEvent } from "react";
import "./VintageRadio.css";

interface Track {
  title: string;
  url: string;
}

const DEFAULT_SONGS: string[] = [
  "Aa Ja Re Aa Zara Aa--Mohammed-Rafi.flac",
  "Aaha Rim Jhim Ke Ye Pyare Pyare--Lata-Mangeshkar.flac",
  "Aaj Mausam Bada Beimaan Hai--Mohammed-Rafi.flac",
  "Ab Ke Sajan Sawan Mein--Lata-Mangeshkar.flac",
  "Ang Lag Ja Balma--Asha-Bhosle.flac",
  "Aya Sawan Jhoom Ke--Lata-Mangeshkar.flac",
  "Barkha Ka Mausam--Asha-Bhosle.flac",
  "Beqarar Karke Hamen Yun Na Jaiye--Hemant-Kumar.flac",
  "Bheegi Bheegi Raaton Mein--Lata-Mangeshkar.flac",
  "Chand Mera Dil Chandni Ho Tum--Mohammed-Raf.flac",
  "Chhoti Si Kahani Se--Asha-Bhosle.flac",
  "Chup Gaye Sare Nazare--Lata-Mangeshkar.flac",
  "Dekho Mausam Kya Bahar Hai--Lata-Mangeshkar.flac",
  "Dil Tera Diwana Hai Sanam--Lata-Mangeshkar.flac",
  "Diwana Hua Badal--Asha-Bhosle.flac",
  "Ehsan Tera Hoga Mujh Par--Mohammed-Rafi.flac",
  "Haye Haye Yeh Majboori--Lata-Mangeshkar.flac",
  "Isharon Isharon Men Dil Lenewale--Asha-Bhosle.flac",
  "Jab Chali Thandi Hawa--Asha-Bhosle7.flac",
  "Jalta Hai Jiya Mera--Kishore-Kumar.flac",
  "Jhilmil Sitaron Ka Angan Hoga--Lata-Mangeshkar.flac",
  "Lagi Aaj Sawan Ki--Suresh-Wadkar.flac",
  "Mausam Bheega Bheega--Kishore-Kumar.flac",
  "Mausam Hai Ashiqana--Lata-Mangeshkar.flac",
  "Mausam Ka Jaadu--Lata-Mangeshkar.flac",
  "Mausam Machalta Hua--Asha-Bhosle.mp3",
  "Mera Kuchh Samaan--Asha-Bhosle.flac",
  "Nainon Mein Badra Chhaye--Lata-Mangeshkar.flac",
  "Parbat Se Kali Ghata Takraee--Asha-Bhosle.flac",
  "Pyar Hua Iqrar Hua--Manna-Dey.flac",
  "Raat Akeli Ha--Asha-Bhosle.flac",
  "Rim Jhim Ke Geet--Lata-Mangeshkar.flac",
  "Rimjhim Ke Tarane Leke Aai Barsaat--Geeta-Dutt.flac",
  "Safar Aur Yeh Mausam--Mukesh-Suhana.flac",
  "Yeh Mausam Bheega Bheega Hai--Lata-Mangeshkar.flac",
  "Yeh Raat Bheegi Bheegi--Manna-Dey.flac",
  "Yeh Raaten Yeh Mausam--Kishore-Kumar.flac",
  "Yeh Zindagi Ka Mausam--Asha Bhosle.flac",
  "Zara Sa Jhoom Loon Main--Asha-Bhosle.flac",
  "Pehla Nasha.mp3",
  "O Mere Dil Ke Chain.mp3"
];

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function Vintageradio() {
  const [playlist, setPlaylist] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [coverImg, setCoverImg] = useState<string>("/images/img1.jpeg");
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [volAngle, setVolAngle] = useState<number>(40);
  const [tuneAngle, setTuneAngle] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tunerGlassRef = useRef<HTMLDivElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const imgInputRef = useRef<HTMLInputElement | null>(null);
  const isDraggingVol = useRef<boolean>(false);
  const startY = useRef<number>(0);

  useEffect(() => {
    const defaultList: Track[] = DEFAULT_SONGS.map((filename) => ({
      title: filename.replace(/\.[^/.]+$/, ""),
      url: `/songs/${filename}`,
    }));
    setPlaylist(shuffleArray(defaultList));
  }, []);

  useEffect(() => {
    if (playlist.length > 0 && audioRef.current) {
      audioRef.current.src = playlist[currentIndex].url;
      setProgressPercent(0);
      if (isPlaying) {
        audioRef.current.play().catch((err: unknown) => console.log("Play error:", err));
      }
    }
  }, [currentIndex, playlist]);

  useEffect(() => {
    if (audioRef.current) {
      const vol = (volAngle + 120) / 240;
      audioRef.current.volume = Math.max(0, Math.min(1, vol));
    }
  }, [volAngle]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent): void => {
      if (isDraggingVol.current) {
        const delta = startY.current - e.clientY;
        setVolAngle((prev) => Math.min(Math.max(prev + delta * 2, -120), 120));
        startY.current = e.clientY;
      }
    };

    const handleMouseUp = (): void => {
      isDraggingVol.current = false;
      document.body.style.cursor = "default";
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const handlePlay = (): void => {
    if (audioRef.current && playlist.length > 0) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = (): void => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleNext = (): void => {
    if (playlist.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
  };

  const handlePrev = (): void => {
    if (playlist.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  const handleTimeUpdate = (): void => {
    if (audioRef.current && audioRef.current.duration) {
      const percent = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgressPercent(percent);
      setTuneAngle((percent * 3.6) % 360);
    }
  };

  const handleTunerSeek = (e: ReactMouseEvent<HTMLDivElement>): void => {
    if (!audioRef.current || !audioRef.current.duration || !tunerGlassRef.current) return;
    const rect = tunerGlassRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = Math.min(Math.max(clickX / rect.width, 0), 1);
    audioRef.current.currentTime = percent * audioRef.current.duration;
    setProgressPercent(percent * 100);
  };

  const handleFolderUpload = (e: ChangeEvent<HTMLInputElement>): void => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    const validExts = /\.(mp3|wav|ogg|m4a|flac|aac)$/i;
    const audioFiles = files.filter((f) => validExts.test(f.name));

    if (audioFiles.length === 0) {
      alert("No supported audio files found in selected folder.");
      return;
    }

    const newTracks: Track[] = audioFiles.map((file) => ({
      title: file.name.replace(/\.[^/.]+$/, ""),
      url: URL.createObjectURL(file),
    }));

    setPlaylist(shuffleArray(newTracks));
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files && e.target.files[0]) {
      setCoverImg(URL.createObjectURL(e.target.files[0]));
    }
  };

  const currentTrack: Track | undefined = playlist[currentIndex];

  return (
    <div className="radio-app-wrapper">
      <div className="overlay" />

      {/* Top Header */}
      <div className="top-bar">
        <div className="live-status">
          <div className="dot" />
          <span>Radio Retro • MW 840 kHz</span>
        </div>
        <div>24/7 Nostalgia</div>
      </div>

      {/* Aesthetic Title */}
      <div className="hero-title-box">
        <div className="hero-script">Baarishein</div>
        <div className="hero-bold">Aur CHAI</div>
      </div>

      {/* Radio Chassis */}
      <div className="radio-container">
        <div className="radio-inner-panel">
          
          {/* Left: Album Cover & Push Buttons */}
          <div className="left-section">
            <div className="art-frame">
              <img src={coverImg} alt="Album Art" />
              <div className="track-overlay">
                <div className="track-title">{currentTrack ? currentTrack.title : "INITIALIZING..."}</div>
                <div className="track-artist">
                  {currentTrack ? `TRACK ${currentIndex + 1} OF ${playlist.length} • SUR-TAAL` : "SUR-TAAL RADIO"}
                </div>
              </div>
            </div>

            <div className="mechanical-buttons">
              <button onClick={handlePrev} className="radio-btn" title="Previous">|◀</button>
              <button onClick={handlePlay} className="radio-btn" title="Play">▶</button>
              <button onClick={handlePause} className="radio-btn" title="Pause">❚❚</button>
              <button onClick={handleNext} className="radio-btn" title="Next">▶|</button>
            </div>
          </div>

          {/* Right: Glass Tuner Dial & Knobs */}
          <div className="right-section">
            <div ref={tunerGlassRef} onClick={handleTunerSeek} className="tuner-glass" title="Click or drag to tune">
              <div className="freq-numbers">
                <span>54</span>
                <span>70</span>
                <span>90</span>
                <span>120</span>
                <span>160</span>
                <span>kHz</span>
              </div>
              <div className="dial-track">
                <div className="tuner-needle" style={{ left: `${progressPercent}%` }} />
              </div>
              <div className="freq-bands">
                <span>SW 1-3</span>
                <span>SUR-TAAL MW</span>
                <span>FM 88-108</span>
              </div>
            </div>

            <div className="controls-row">
              {/* Volume Knob */}
              <div className="knob-container">
                <div
                  className="rotary-knob"
                  title="Drag up/down to adjust volume"
                  onMouseDown={(e: ReactMouseEvent<HTMLDivElement>) => {
                    isDraggingVol.current = true;
                    startY.current = e.clientY;
                    document.body.style.cursor = "ns-resize";
                  }}
                >
                  <div className="knob-indicator" style={{ transform: `rotate(${volAngle}deg)` }} />
                </div>
                <span className="knob-label">VOLUME</span>
              </div>

              {/* Brand & File Buttons */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
                <span className="radio-maker-tag">GAURAV</span>
                <div className="vintage-brand">SUR TAAL</div>
                <div className="mini-switches">
                  <button onClick={() => folderInputRef.current?.click()} className="switch-btn" title="Choose Music Folder">
                    📁
                  </button>
                  <button onClick={() => imgInputRef.current?.click()} className="switch-btn" title="Upload Custom Cover Image">
                    🖼️
                  </button>
                </div>
              </div>

              {/* Tuning Knob */}
              <div className="knob-container">
                <div className="rotary-knob" title="Drag up/down to seek track">
                  <div className="knob-indicator" style={{ transform: `rotate(${tuneAngle}deg)` }} />
                </div>
                <span className="knob-label">TUNING</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onEnded={handleNext} />
      <input
        ref={folderInputRef}
        type="file"
        {...({ webkitdirectory: "", directory: "" } as React.InputHTMLAttributes<HTMLInputElement>)}
        multiple
        className="hidden-file-input"
        onChange={handleFolderUpload}
      />
      <input
        ref={imgInputRef}
        type="file"
        accept="image/*"
        className="hidden-file-input"
        onChange={handleImageUpload}
      />
    </div>
  );
}
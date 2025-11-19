// app/components/AudioPlayer.jsx
"use client";
import { useSelector, useDispatch } from "react-redux";
import { useRef, useEffect, useState } from "react"; // (1) Importamos useState
import { pauseSong, playNextSong, playPrevSong, toggleRepeatMode, playSong } from "../../store"; 
import { FaPlay, FaPause, FaStepForward, FaStepBackward, FaRedo } from "react-icons/fa";

export default function AudioPlayer() {
  const dispatch = useDispatch();
  const { nowPlaying, isPlaying, repeatMode } = useSelector((state) => state.music);
  const audioRef = useRef(null);

  // (2) Nuevos estados para la barra de progreso
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // --- Función auxiliar para formatear tiempo (ej: 125s -> 2:05) ---
  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // --- Reproducción Segura (evita errores de interrupción) ---
  const safePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {}) // Éxito
        .catch((error) => {
          if (error.name !== "AbortError") console.error("Error:", error);
        });
    }
  };

  // Efectos de cambio de canción y Play/Pause
  useEffect(() => {
    if (nowPlaying && audioRef.current) {
      if (nowPlaying.audio_url) {
        audioRef.current.src = nowPlaying.audio_url;
        safePlay(); 
      }
    }
  }, [nowPlaying]); 

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) safePlay();
      else audioRef.current.pause();
    }
  }, [isPlaying]); 

  const handleEnded = () => {
    if (repeatMode === 'one') {
        if(audioRef.current) {
            audioRef.current.currentTime = 0;
            safePlay();
        }
    } else {
        dispatch(playNextSong());
    }
  };

  // (3) Nuevos Manejadores de Eventos de Tiempo
  const handleTimeUpdate = (e) => {
    setCurrentTime(e.currentTarget.currentTime);
  };

  const handleLoadedMetadata = (e) => {
    setDuration(e.currentTarget.duration);
  };

  // (4) Función para Adelantar/Retroceder (Seek)
  const handleSeek = (e) => {
    const newTime = e.target.value;
    if (audioRef.current) {
        audioRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);
  };

  // Botones normales
  const handleNext = () => dispatch(playNextSong());
  const handlePrev = () => dispatch(playPrevSong());
  const handleRepeat = () => dispatch(toggleRepeatMode());
  
  const handlePlayPause = () => {
      if(isPlaying) dispatch(pauseSong());
      else dispatch(playSong(nowPlaying));
  };

  if (!nowPlaying) return null; 

  const getRepeatColor = () => repeatMode === 'off' ? '#b3b3b3' : '#1ed760'; 

  return (
    <div style={{
        position: 'fixed', bottom: 0, left: 0, width: '100%', height: '90px',
        backgroundColor: '#181818', borderTop: '1px solid #282828',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', zIndex: 2000
    }}>
      
      {/* 1. Info Canción */}
      <div style={{ display: 'flex', alignItems: 'center', width: '30%' }}>
         <img 
            src={nowPlaying.cover_art_url || 'https://via.placeholder.com/60'} 
            alt="cover"
            style={{ width: '56px', height: '56px', borderRadius: '4px', marginRight: '15px', objectFit: 'cover' }}
         />
         <div>
            <div style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>{nowPlaying.title}</div>
            <div style={{ color: '#b3b3b3', fontSize: '12px' }}>{nowPlaying.artist}</div>
         </div>
      </div>

      {/* 2. Controles Centrales y BARRA DE PROGRESO */}
      <div style={{ width: '40%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
         
         {/* Botones */}
         <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
             <button onClick={handlePrev} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><FaStepBackward color="#b3b3b3" size={20} /></button>

             <button onClick={handlePlayPause} style={{ width: '35px', height: '35px', borderRadius: '50%', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}>
                 {isPlaying ? <FaPause color="black" size={14}/> : <FaPlay color="black" size={14} style={{marginLeft:'2px'}}/>}
             </button>

             <button onClick={handleNext} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><FaStepForward color="#b3b3b3" size={20} /></button>

             <button onClick={handleRepeat} style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative' }}>
                 {repeatMode === 'one' ? (
                     <div style={{ position: 'relative' }}>
                        <FaRedo color={getRepeatColor()} size={18} />
                        <span style={{ position: 'absolute', top: '6px', left: '6px', fontSize: '8px', fontWeight: 'bold', color: '#1ed760', backgroundColor: '#181818' }}>1</span>
                     </div>
                 ) : <FaRedo color={getRepeatColor()} size={18} />}
                 {repeatMode !== 'off' && <div style={{ width: '4px', height: '4px', backgroundColor: '#1ed760', borderRadius: '50%', position: 'absolute', bottom: '-8px', left: '50%', transform: 'translateX(-50%)' }}></div>}
             </button>
         </div>

         {/* (5) BARRA DE PROGRESO INTERACTIVA */}
         <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
             {/* Tiempo Actual */}
             <span style={{ fontSize: '11px', color: '#b3b3b3', minWidth: '30px', textAlign: 'right' }}>
                {formatTime(currentTime)}
             </span>

             {/* Slider (Range Input) */}
             <input 
                type="range" 
                min="0" 
                max={duration || 0} 
                value={currentTime} 
                onChange={handleSeek}
                style={{
                    width: '100%',
                    height: '4px',
                    cursor: 'pointer',
                    accentColor: '#1ed760', // Color verde de Spotify para el slider
                    borderRadius: '2px'
                }}
             />

             {/* Duración Total */}
             <span style={{ fontSize: '11px', color: '#b3b3b3', minWidth: '30px' }}>
                {formatTime(duration)}
             </span>
         </div>

         {/* Audio Oculto (Con los eventos conectados) */}
         <audio
            ref={audioRef}
            onEnded={handleEnded}
            onTimeUpdate={handleTimeUpdate} // Actualiza el tiempo mientras suena
            onLoadedMetadata={handleLoadedMetadata} // Obtiene la duración al cargar
            onError={(e) => console.error("Error audio:", e)}
            style={{ display: 'none' }} 
         />

      </div>

      {/* 3. Derecha */}
      <div style={{ width: '30%' }}></div>
    </div>
  );
}
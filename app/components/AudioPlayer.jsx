// app/components/AudioPlayer.jsx
"use client";
import { useSelector, useDispatch } from "react-redux";
import { useRef, useEffect } from "react";
import { pauseSong } from "../../store"; 

export default function AudioPlayer() {
  const dispatch = useDispatch();
  const { nowPlaying, isPlaying } = useSelector((state) => state.music);
  const audioRef = useRef(null);

  // useEffect para cambiar la canción (sin cambios)
  useEffect(() => {
    if (nowPlaying) {
      audioRef.current.src = nowPlaying.audio_url;
      audioRef.current.play();
    }
  }, [nowPlaying]); 

  // useEffect para Play/Pausa (sin cambios)
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]); 

  const handleEnded = () => {
    dispatch(pauseSong());
  };

  // --- (1) ¡REPRODUCTOR ACTUALIZADO! ---
  // (Estilos para el reproductor fijo en la parte inferior)
  const playerStyle = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    backgroundColor: '#282828',
    color: 'white',
    boxSizing: 'border-box',
    // (Solo se muestra si hay una canción)
    display: nowPlaying ? 'flex' : 'none', 
    alignItems: 'center', // (Alinear imagen y controles)
    gap: '15px', // (Espacio entre elementos)
    padding: '10px 20px',
    zIndex: 1000,
  };

  return (
    <div style={playerStyle}>
      {/* (2) Imagen de portada en el reproductor */}
      <img 
        src={nowPlaying?.cover_art_url || 'https://via.placeholder.com/60'} // (Usamos 'nowPlaying?' para evitar errores si es nulo)
        alt={nowPlaying?.title}
        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
      />
      
      {/* (3) Información de la canción) */}
      <div style={{ flexShrink: 0 }}> {/* (Evita que el texto se encoja) */}
        <strong>{nowPlaying?.title}</strong>
        <span style={{ display: 'block', color: '#b3b3b3' }}>{nowPlaying?.artist}</span>
      </div>
      
      {/* (4) El elemento <audio> real) */}
      <audio
        ref={audioRef}
        controls 
        style={{ width: '100%', flex: 1 }} // (Ocupa el espacio restante)
        onEnded={handleEnded} 
      />
    </div>
  );
}
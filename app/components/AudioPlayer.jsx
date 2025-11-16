// app/components/AudioPlayer.jsx
"use client";
import { useSelector, useDispatch } from "react-redux";
import { useRef, useEffect } from "react";
import { pauseSong } from "../../store"; 

export default function AudioPlayer() {
  const dispatch = useDispatch();
  const { nowPlaying, isPlaying } = useSelector((state) => state.music);
  const audioRef = useRef(null);

  // 1. Efecto para cuando cambia la canción
  useEffect(() => {
    // SOLUCIÓN: Verificamos si hay canción Y si la referencia existe
    if (nowPlaying && audioRef.current) {
      audioRef.current.src = nowPlaying.audio_url;
      // Usamos catch para evitar errores si el navegador bloquea el autoplay
      audioRef.current.play().catch(error => console.log("Error al reproducir:", error));
    }
  }, [nowPlaying]); 

  // 2. Efecto para cuando cambia el estado Play/Pausa
  useEffect(() => {
    // SOLUCIÓN: Verificamos si la referencia existe antes de llamar a métodos
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(error => console.log("Error al reproducir:", error));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]); 

  const handleEnded = () => dispatch(pauseSong());

  // Si no hay canción sonando, no mostramos nada (el componente desaparece)
  if (!nowPlaying) return null; 

  return (
    <div style={{
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        width: '100%',
        height: '90px',
        backgroundColor: '#181818', // Fondo oscuro
        borderTop: '1px solid #282828',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '0 20px', 
        zIndex: 2000
    }}>
      
      {/* 1. Info Canción (Izquierda) */}
      <div style={{ display: 'flex', alignItems: 'center', width: '30%' }}>
         <img 
            src={nowPlaying.cover_art_url || 'https://via.placeholder.com/60'} 
            alt="cover"
            style={{ width: '56px', height: '56px', borderRadius: '4px', marginRight: '15px' }}
         />
         <div>
            <div style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>{nowPlaying.title}</div>
            <div style={{ color: '#b3b3b3', fontSize: '12px' }}>{nowPlaying.artist}</div>
         </div>
      </div>

      {/* 2. Controles (Centro) */}
      <div style={{ width: '40%', display: 'flex', justifyContent: 'center' }}>
         <audio
            ref={audioRef}
            controls 
            onEnded={handleEnded}
            // Invertimos los colores para que el reproductor nativo se vea blanco sobre negro
            style={{ width: '100%', height: '40px', filter: 'invert(100%)' }} 
         />
      </div>

      {/* 3. Espacio vacío (Derecha) */}
      <div style={{ width: '30%' }}></div>
    </div>
  );
}
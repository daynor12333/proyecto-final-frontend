// app/playlists/[id]/page.jsx
"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter, useParams } from "next/navigation";
import { store, playSong } from "../../../store"; // (Ruta: subir 3 niveles)
import Link from "next/link";

export default function PlaylistDetailPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const params = useParams();
  const playlistId = params.id;

  const [playlistInfo, setPlaylistInfo] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { token } = useSelector((state) => state.auth);

  // (Cargar detalles - Sin cambios)
  const fetchPlaylistDetails = async () => {
    if (token && playlistId) {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:8000/api/playlists/${playlistId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "No se pudo cargar la playlist");
        }

        setPlaylistInfo(data.playlist);
        setSongs(data.songs);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchPlaylistDetails();
  }, [token, playlistId]);

  // (Reproducir - Sin cambios)
  const handlePlay = (song) => {
    dispatch(playSong(song));
  };

  // (Quitar canción - Sin cambios)
  const handleRemoveFromPlaylist = async (songId) => {
    if (!window.confirm("¿Seguro que quieres quitar esta canción de la playlist?")) {
      return;
    }

    try {
      const res = await fetch(`http://localhost:8000/api/playlists/${playlistId}/songs/${songId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Error al quitar la canción");
      }

      fetchPlaylistDetails(); 

    } catch (err) {
      alert(err.message);
    }
  };

  // (Renderizado - Estados de carga)
  if (loading) {
    return <p>Cargando playlist...</p>;
  }

  if (error) {
    return (
      <div>
        <p style={{ color: 'red' }}>Error: {error}</p>
        <Link href="/playlists">Volver a mis playlists</Link>
      </div>
    );
  }

  // (Renderizado principal)
  return (
    <div>
      <Link href="/playlists">{"<"} Volver a mis playlists</Link>
      <h1 style={{ marginTop: '10px' }}>{playlistInfo?.name}</h1>

      <div style={{ marginTop: '20px' }}>
        {songs.length > 0 ? (
          songs.map((song) => (
            <div
              key={song.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                padding: '10px',
                borderBottom: '1px solid #eee'
              }}
            >
              <img
                src={song.cover_art_url || 'https://via.placeholder.com/60'}
                alt={song.title}
                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <strong>{song.title}</strong>
                <span style={{ display: 'block', color: '#555' }}>{song.artist}</span>
              </div>
              
              <button onClick={() => handlePlay(song)}>Reproducir</button>
              
              <button 
                onClick={() => handleRemoveFromPlaylist(song.id)}
                style={{ color: 'red', border: '1px solid red', backgroundColor: 'white' }}
              >
                X
              </button>
            </div>
          ))
        ) : (
          // --- ¡AQUÍ ESTÁ LA CORRECCIÓN! ---
          // (Antes decía </P>, ahora dice </Link>)
          <p>Esta playlist está vacía. Ve al <Link href="/">Inicio</Link> para añadir canciones.</p>
        )}
      </div>
    </div>
  );
}
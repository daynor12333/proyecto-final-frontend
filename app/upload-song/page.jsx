// app/upload-song/page.jsx
"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
// --- ¡AQUÍ ESTÁ LA CORRECCIÓN! ---
// (1) Importamos 'addSong' Y TAMBIÉN el 'store'
import { store, addSong } from "../../store"; 
import { useRouter } from "next/navigation";

export default function UploadSong() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [genre, setGenre] = useState("");
  const [coverArtUrl, setCoverArtUrl] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // (2) Obtenemos el token de Redux
    // (Ahora 'store' SÍ está definido)
    const token = store.getState().auth.token; 

    try {
      const res = await fetch("http://localhost:8000/api/songs", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({
          title: title,
          artist: artist,
          album: album,
          genre: genre, 
          audio_url: audioUrl,
          cover_art_url: coverArtUrl, 
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMessages = Object.values(data).join(", ");
        throw new Error(errorMessages || "Error al subir la canción");
      }

      dispatch(addSong(data));
      setSuccess("¡Canción subida exitosamente!");
      
      setTitle("");
      setArtist("");
      setAlbum("");
      setAudioUrl("");
      setGenre("");
      setCoverArtUrl("");

    } catch (err) {
      setError(err.message);
    }
  };

  // (Estilos del formulario)
  const styles = {
    div: { marginBottom: '10px' },
    label: { display: 'block', marginBottom: '5px' },
    input: { width: '100%', padding: '8px', boxSizing: 'border-box' },
    button: { padding: '10px 15px', marginTop: '10px', cursor: 'pointer' },
    error: { color: 'red' },
    success: { color: 'green' },
  };

  // (Lógica de roles: sin cambios)
  if (!user || user.role !== "artista") {
    return (
      <div>
        <h1>Acceso Denegado</h1>
        <p>Solo los usuarios con el rol de "artista" pueden subir canciones.</p>
      </div>
    );
  }

  // (Formulario actualizado: sin cambios)
  return (
    <div>
      <h1>Subir Nueva Canción</h1>
      <p>Bienvenido artista, <strong>{user.name}</strong>. Sube tu música aquí.</p>
      
      <form onSubmit={handleSubmit} style={{ maxWidth: '500px' }}>
        <div style={styles.div}>
          <label htmlFor="title" style={styles.label}>Título:</label>
          <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={styles.input} />
        </div>
        
        <div style={styles.div}>
          <label htmlFor="artist" style={styles.label}>Artista:</label>
          <input id="artist" type="text" value={artist} onChange={(e) => setArtist(e.target.value)} required style={styles.input} />
        </div>
        
        <div style={styles.div}>
          <label htmlFor="album" style={styles.label}>Álbum (Opcional):</label>
          <input id="album" type="text" value={album} onChange={(e) => setAlbum(e.target.value)} style={styles.input} />
        </div>
        
        <div style={styles.div}>
          <label htmlFor="genre" style={styles.label}>Género (Opcional):</label>
          <input id="genre" type="text" value={genre} onChange={(e) => setGenre(e.target.value)} style={styles.input} />
        </div>
        
        <div style={styles.div}>
          <label htmlFor="audio_url" style={styles.label}>URL del Audio (.mp3):</label>
          <input id="audio_url" type="url" value={audioUrl} onChange={(e) => setAudioUrl(e.target.value)} required style={styles.input} placeholder="https://..." />
        </div>

        <div style={styles.div}>
          <label htmlFor="cover_art_url" style={styles.label}>URL de la Portada (Imagen):</label>
          <input id="cover_art_url" type="url" value={coverArtUrl} onChange={(e) => setCoverArtUrl(e.target.value)} style={styles.input} placeholder="https://.../imagen.jpg" />
        </div>

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        <button type="submit" style={styles.button}>Subir Canción</button>
      </form>
    </div>
  );
}
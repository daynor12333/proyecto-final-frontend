// app/playlists/page.jsx
"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { store, setPlaylists, addPlaylist } from "../../store"; 

export default function PlaylistsPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [error, setError] = useState(null);

  const { user, token } = useSelector((state) => state.auth);
  const { playlists } = useSelector((state) => state.music);

  // (Cargar las playlists - Sin cambios)
  useEffect(() => {
    const fetchPlaylists = async () => {
      if (token) {
        try {
          const res = await fetch("http://localhost:8000/api/playlists", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          if (res.ok) {
            dispatch(setPlaylists(data)); 
          }
        } catch (err) {
          console.error("Error al cargar playlists:", err);
        }
      }
    };
    fetchPlaylists();
  }, [token, dispatch]); 

  // (Protección de Ruta - Sin cambios)
  useEffect(() => {
    if (!user && !token) { 
      router.push("/login");
    }
  }, [user, token, router]); 

  // (Lógica para crear una nueva playlist - Sin cambios)
  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return; 

    try {
      const res = await fetch("http://localhost:8000/api/playlists", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: newPlaylistName }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al crear la playlist");
      }
      
      dispatch(addPlaylist(data));
      setNewPlaylistName("");
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // --- ¡AQUÍ ESTÁ LA CORRECCIÓN! ---
  const styles = {
    list: { listStyle: 'none', padding: 0 },
    item: {
      padding: '15px',
      border: '1px solid #ddd',
      marginBottom: '10px',
      borderRadius: '5px',
      textDecoration: 'none',
      color: '#333', // (Color de texto oscuro)
      backgroundColor: 'white', // (Fondo blanco para asegurar contraste)
      display: 'block'
    },
    form: {
      display: 'flex',
      gap: '10px',
      margin: '20px 0'
    },
    input: { flex: 1, padding: '10px' },
    button: { padding: '10px 15px' }
  };
  // --- Fin de la corrección ---

  if (!user && !token) {
    return <p>Cargando...</p>; 
  }

  return (
    <div>
      <h1>Mis Playlists</h1>
      
      <form onSubmit={handleCreatePlaylist} style={styles.form}>
        <input
          type="text"
          value={newPlaylistName}
          onChange={(e) => setNewPlaylistName(e.target.value)}
          placeholder="Nombre de la nueva playlist"
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Crear</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <hr />

      <ul style={styles.list}>
        {playlists.length > 0 ? (
          playlists.map((playlist) => (
            <li key={playlist.id}>
              <Link href={`/playlists/${playlist.id}`} style={styles.item}>
                {playlist.name}
              </Link>
            </li>
          ))
        ) : (
          <p>Aún no has creado ninguna playlist.</p>
        )}
      </ul>
    </div>
  );
}
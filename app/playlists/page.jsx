// app/playlists/page.jsx
"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { store, setPlaylists, addPlaylist } from "../../store"; 
import { FaPlus, FaMusic } from "react-icons/fa";

export default function PlaylistsPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [error, setError] = useState(null);

  const { user, token } = useSelector((state) => state.auth);
  const { playlists } = useSelector((state) => state.music);

  useEffect(() => {
    const fetchPlaylists = async () => {
      if (token) {
        try {
          const res = await fetch("http://localhost:8000/api/playlists", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = await res.json();
          if (res.ok) dispatch(setPlaylists(data)); 
        } catch (err) { console.error(err); }
      }
    };
    fetchPlaylists();
  }, [token, dispatch]); 

  useEffect(() => {
    if (!user && !token) router.push("/login");
  }, [user, token, router]); 

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return; 
    try {
      const res = await fetch("http://localhost:8000/api/playlists", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: newPlaylistName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      dispatch(addPlaylist(data));
      setNewPlaylistName("");
    } catch (err) { setError(err.message); }
  };

  if (!user && !token) return <p style={{color:'white', padding:'20px'}}>Cargando...</p>;

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px' }}>Mis Playlists</h1>
      
      {/* Formulario Crear */}
      <div style={{ backgroundColor: '#181818', padding: '20px', borderRadius: '8px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px' }}>
         <div style={{ width: '50px', height: '50px', backgroundColor: '#333', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FaPlus size={20} color="white"/>
         </div>
         <form onSubmit={handleCreatePlaylist} style={{ flex: 1, display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="Crear una nueva lista..."
              style={{ flex: 1, padding: '10px', borderRadius: '4px', border: 'none', backgroundColor: '#333', color: 'white', outline: 'none' }}
            />
            <button type="submit" style={{ backgroundColor: 'white', color: 'black', border: 'none', padding: '10px 20px', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}>Crear</button>
         </form>
      </div>

      {/* Grid de Playlists */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '24px' }}>
        {playlists.length > 0 ? (
          playlists.map((playlist) => (
            <Link key={playlist.id} href={`/playlists/${playlist.id}`} style={{ textDecoration: 'none' }}>
                <div style={{
                    backgroundColor: '#181818', padding: '16px', borderRadius: '8px',
                    cursor: 'pointer', transition: '0.3s', display: 'flex', flexDirection: 'column', gap: '15px',
                    minHeight: '200px'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#282828'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#181818'}
                >
                    {/* Portada Genérica de Playlist */}
                    <div style={{ width: '100%', aspectRatio: '1/1', backgroundColor: '#333', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                        <FaMusic size={40} color="#b3b3b3" />
                    </div>
                    <div>
                        <strong style={{ color: 'white', fontSize: '1rem', display: 'block' }}>{playlist.name}</strong>
                        <span style={{ color: '#b3b3b3', fontSize: '0.8rem' }}>Por {user.name}</span>
                    </div>
                </div>
            </Link>
          ))
        ) : (
          <p style={{ color: '#b3b3b3' }}>No tienes playlists creadas.</p>
        )}
      </div>
    </div>
  );
}
// app/playlists/[id]/page.jsx
"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter, useParams } from "next/navigation";
import { store, playSong } from "../../../store"; 
import Link from "next/link";
import { FaPlay, FaTrash } from "react-icons/fa";

export default function PlaylistDetailPage() {
  const dispatch = useDispatch();
  const params = useParams();
  const playlistId = params.id;

  const [playlistInfo, setPlaylistInfo] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const { token } = useSelector((state) => state.auth);

  const fetchPlaylistDetails = async () => {
    if (token && playlistId) {
      try {
        setLoading(true);
        const res = await fetch(`http://localhost:8000/api/playlists/${playlistId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) {
            setPlaylistInfo(data.playlist);
            setSongs(data.songs);
        }
      } catch (err) {} finally { setLoading(false); }
    }
  };

  useEffect(() => { fetchPlaylistDetails(); }, [token, playlistId]);

  const handlePlay = (song) => dispatch(playSong(song));

  const handleRemoveFromPlaylist = async (songId) => {
    if (!confirm("¿Quitar canción?")) return;
    try {
      await fetch(`http://localhost:8000/api/playlists/${playlistId}/songs/${songId}`, {
        method: 'DELETE', headers: { Authorization: `Bearer ${token}` },
      });
      fetchPlaylistDetails(); 
    } catch (err) { alert(err.message); }
  };

  if (loading) return <p style={{color:'white', padding:'20px'}}>Cargando...</p>;

  return (
    <div>
      {/* Cabecera Tipo Spotify */}
      <div style={{ display: 'flex', alignItems: 'end', gap: '20px', marginBottom: '30px' }}>
         <div style={{ width: '200px', height: '200px', backgroundColor: '#333', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 60px rgba(0,0,0,0.5)' }}>
            <span style={{ fontSize: '4rem' }}>🎵</span>
         </div>
         <div>
             <p style={{ textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 'bold' }}>Playlist</p>
             <h1 style={{ fontSize: '4rem', fontWeight: 'bold', margin: '10px 0' }}>{playlistInfo?.name}</h1>
             <p style={{ color: '#b3b3b3' }}>{songs.length} canciones</p>
         </div>
      </div>

      {/* Lista de Canciones */}
      <div style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '20px' }}>
        {songs.length > 0 ? (
          songs.map((song, index) => (
            <div
              key={song.id}
              style={{
                display: 'flex', alignItems: 'center', gap: '15px',
                padding: '10px 20px', borderRadius: '4px',
                borderBottom: '1px solid #282828',
                transition: '0.2s',
                cursor: 'default'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2a2a2a'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <span style={{ color: '#b3b3b3', width: '20px' }}>{index + 1}</span>
              
              <img
                src={song.cover_art_url || 'https://via.placeholder.com/40'}
                alt={song.title}
                style={{ width: '40px', height: '40px', objectFit: 'cover' }}
              />
              
              <div style={{ flex: 1 }}>
                <strong style={{ color: 'white', display: 'block' }}>{song.title}</strong>
                <span style={{ color: '#b3b3b3', fontSize: '0.9rem' }}>{song.artist}</span>
              </div>
              
              <button onClick={() => handlePlay(song)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', marginRight: '15px' }}>
                 <FaPlay color="white" />
              </button>
              
              <button onClick={() => handleRemoveFromPlaylist(song.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                 <FaTrash color="#b3b3b3" />
              </button>
            </div>
          ))
        ) : (
          <p style={{ color: '#b3b3b3', padding: '20px' }}>
             Esta playlist está vacía. <Link href="/" style={{ color: 'white', textDecoration: 'underline' }}>Buscar canciones</Link>
          </p>
        )}
      </div>
    </div>
  );
}
// app/page.js
"use client";
import { useEffect, useState } from "react"; // (1) Importamos useState
import { useSelector, useDispatch } from "react-redux";
import { 
  store, 
  increment, 
  decrement, 
  removeTask,
  setSongs,  
  playSong,
  setFavorites,
  setPlaylists 
} from "../store";

export default function Home() {
  const dispatch = useDispatch();

  const count = useSelector((state) => state.counter.value);
  const tasks = useSelector((state) => state.tasks.items);
  const { songs, favorites, playlists } = useSelector((state) => state.music); 
  const { token, user } = useSelector((state) => state.auth); 

  // --- (2) Nuevos Estados para el Buscador ---
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Todos");

  // --- Carga Inicial (Sin cambios) ---
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/songs");
        const data = await res.json();
        if (res.ok) dispatch(setSongs(data));
      } catch (error) { console.error(error); }
    };
    fetchSongs();

    const fetchUserData = async () => {
      if (token) {
        try {
          const favRes = await fetch("http://localhost:8000/api/favorites", {
            headers: { "Authorization": `Bearer ${token}` }
          });
          if (favRes.ok) dispatch(setFavorites(await favRes.json()));

          const playRes = await fetch("http://localhost:8000/api/playlists", {
            headers: { "Authorization": `Bearer ${token}` }
          });
          if (playRes.ok) dispatch(setPlaylists(await playRes.json()));
        } catch (error) { console.error(error); }
      } else {
        dispatch(setFavorites([]));
        dispatch(setPlaylists([]));
      }
    };
    fetchUserData();
  }, [dispatch, token]); 

  
  const handlePlay = (song) => { dispatch(playSong(song)); };

  const handleToggleFavorite = async (songId) => {
    if (!token) return alert("Inicia sesión para dar like");
    try {
      const res = await fetch(`http://localhost:8000/api/favorites/toggle/${songId}`, {
        method: 'POST',
        headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
      });
      if (res.ok) {
        const favRes = await fetch("http://localhost:8000/api/favorites", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        dispatch(setFavorites(await favRes.json()));
      }
    } catch (error) { console.error(error); }
  };

  const isFavorite = (songId) => favorites.some(fav => fav.id === songId);

  const handleAddToPlaylist = async (playlistId, songId) => {
    if (!playlistId) return;
    try {
      const res = await fetch(`http://localhost:8000/api/playlists/${playlistId}/songs/${songId}`, {
        method: 'POST',
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) alert("¡Canción añadida a la playlist!");
      else alert(data.error || "Error al añadir");
    } catch (error) { alert("Error de conexión"); }
  };

  // --- (3) Lógica de Filtrado ---
  
  // A. Obtener géneros únicos de las canciones cargadas
  const uniqueGenres = ["Todos", ...new Set(songs.map(song => song.genre || "Sin Género"))];

  // B. Filtrar canciones basado en Búsqueda Y Género
  const filteredSongs = songs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          song.artist.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGenre = selectedGenre === "Todos" || (song.genre || "Sin Género") === selectedGenre;

    return matchesSearch && matchesGenre;
  });


  // --- UI ---
  return (
    <div>
      <h1>Explorar Música</h1>
      
      {/* --- (4) BARRA DE BÚSQUEDA Y FILTROS --- */}
      <div style={{ 
        backgroundColor: '#f9f9f9', 
        padding: '15px', 
        borderRadius: '8px', 
        marginBottom: '20px',
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        {/* Input de Texto */}
        <input 
          type="text" 
          placeholder="Buscar por título o artista..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        
        {/* Dropdown de Género */}
        <select 
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', minWidth: '150px' }}
        >
          {uniqueGenres.map((genre, index) => (
            <option key={index} value={genre}>{genre}</option>
          ))}
        </select>
      </div>


      <hr style={{ margin: '20px 0' }} />
      
      <h2>
        Resultados 
        <span style={{ fontSize: '0.6em', color: '#777', marginLeft: '10px' }}>
          ({filteredSongs.length} canciones)
        </span>
      </h2>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
        gap: '20px' 
      }}>
        {/* (5) Renderizamos 'filteredSongs' en lugar de 'songs' */}
        {filteredSongs.length > 0 ? (
          filteredSongs.map((song) => (
            <div 
              key={song.id} 
              style={{ 
                border: '1px solid #ccc', 
                borderRadius: '8px', 
                overflow: 'hidden', 
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                position: 'relative',
                backgroundColor: 'white'
              }}
            >
              <button 
                onClick={() => handleToggleFavorite(song.id)}
                style={{
                  position: 'absolute', top: '10px', right: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                  border: 'none', borderRadius: '50%', cursor: 'pointer',
                  fontSize: '1.5em', lineHeight: '1', padding: '5px'
                }}
              >
                {isFavorite(song.id) ? '❤️' : '💔'} 
              </button>
              
              <img 
                src={song.cover_art_url || 'https://via.placeholder.com/200'} 
                alt={song.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              
              <div style={{ padding: '15px' }}>
                <strong style={{ display: 'block', fontSize: '1.1em', color: '#333' }}>{song.title}</strong>
                <span style={{ display: 'block', color: '#555' }}>{song.artist}</span>
                <span style={{ display: 'block', color: '#888', fontSize: '0.9em' }}>{song.genre || "Sin Género"}</span>
                
                <button onClick={() => handlePlay(song)} style={{ marginTop: '10px', width: '100%', padding: '8px' }}>
                  Reproducir
                </button>

                {user && playlists.length > 0 && (
                  <div style={{ marginTop: '10px' }}>
                    <select 
                      style={{ width: '100%', padding: '5px' }}
                      onChange={(e) => {
                        handleAddToPlaylist(e.target.value, song.id);
                        e.target.value = ""; 
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>Añadir a playlist...</option>
                      {playlists.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>No se encontraron canciones con esa búsqueda.</p>
        )}
      </div>
    </div>
  );
}
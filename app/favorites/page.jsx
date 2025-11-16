// app/favorites/page.jsx
"use client";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { playSong } from "../../store"; // (Ruta: subir 2 niveles)
import Link from "next/link";

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  // (1) Leemos los favoritos y el estado de login de Redux
  const { favorites } = useSelector((state) => state.music);
  const { user } = useSelector((state) => state.auth);

  // (2) Función para reproducir (igual que en Home)
  const handlePlay = (song) => {
    dispatch(playSong(song));
  };

  // --- (3) ¡Protección de Ruta! ---
  // (Si no hay usuario, redirigimos al login)
  if (!user) {
    // (Usamos un 'useEffect' para redirigir de forma segura en el cliente)
    if (typeof window !== "undefined") {
      router.push("/login");
    }
    // (Mostramos un 'cargando' mientras redirige)
    return <p>Redirigiendo al login...</p>;
  }

  // (4) Renderizamos la lista de favoritos
  return (
    <div>
      <h1>Mis Canciones Favoritas</h1>
      <p>Aquí están todas las canciones que has marcado con ❤️.</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px',
        marginTop: '20px'
      }}>
        {/* (5) Verificamos si la lista tiene canciones */}
        {favorites.length > 0 ? (
          favorites.map((song) => (
            <div
              key={song.id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              <img
                src={song.cover_art_url || 'https://via.placeholder.com/200'}
                alt={song.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '15px' }}>
                <strong style={{ display: 'block', fontSize: '1.1em' }}>{song.title}</strong>
                <span style={{ display: 'block', color: '#555' }}>{song.artist}</span>
                <span style={{ display: 'block', color: '#888', fontSize: '0.9em' }}>{song.genre}</span>
                <button onClick={() => handlePlay(song)} style={{ marginTop: '10px', width: '100%' }}>
                  Reproducir
                </button>
              </div>
            </div>
          ))
        ) : (
          // (Mensaje si no hay favoritos)
          <p>Aún no tienes canciones favoritas. ¡Ve al <Link href="/">Inicio</Link> y añade algunas!</p>
        )}
      </div>
    </div>
  );
}
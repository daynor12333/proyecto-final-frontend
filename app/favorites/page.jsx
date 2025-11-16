// app/favorites/page.jsx
"use client";
import { useEffect } from "react"; // (1) Importamos useEffect
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { playSong } from "../../store"; 
import Link from "next/link";
import { FaPlay } from "react-icons/fa"; // Icono de Play

export default function FavoritesPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { favorites } = useSelector((state) => state.music);
  const { user, token } = useSelector((state) => state.auth);

  // --- (2) CORRECCIÓN DEL ERROR ---
  // Movemos la redirección dentro de un useEffect
  useEffect(() => {
    if (!user && !token) {
      router.push("/login");
    }
  }, [user, token, router]);

  const handlePlay = (song) => {
    dispatch(playSong(song));
  };

  // Si no hay usuario, mostramos carga (el useEffect redirigirá)
  if (!user && !token) return <p style={{color:'white', padding:'20px'}}>Cargando...</p>;

  // --- Estilos Modo Oscuro ---
  const cardStyle = {
    backgroundColor: '#181818',
    padding: '16px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  };

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '10px' }}>Tus Me Gusta</h1>
      <p style={{ color: '#b3b3b3', marginBottom: '30px' }}>Canciones que has marcado como favoritas ❤️</p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '24px'
      }}>
        {favorites.length > 0 ? (
          favorites.map((song) => (
            <div
              key={song.id}
              style={cardStyle}
              // Efecto Hover simple
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#282828'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#181818'}
              onClick={() => handlePlay(song)} // Click en toda la tarjeta para reproducir
            >
              {/* Imagen */}
              <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1' }}>
                <img
                  src={song.cover_art_url || 'https://via.placeholder.com/200'}
                  alt={song.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}
                />
                 {/* Botón Play visual (decorativo) */}
                 <div style={{
                     position: 'absolute', bottom: '8px', right: '8px',
                     width: '40px', height: '40px', borderRadius: '50%',
                     backgroundColor: '#1ed760', display: 'flex', alignItems: 'center', justifyContent: 'center',
                     boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                 }}>
                     <FaPlay color="black" size={14} style={{ marginLeft: '2px' }}/>
                 </div>
              </div>

              {/* Info */}
              <div>
                <strong style={{ display: 'block', fontSize: '1rem', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {song.title}
                </strong>
                <span style={{ display: 'block', color: '#b3b3b3', fontSize: '0.9rem', marginTop: '4px' }}>
                    {song.artist}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '50px' }}>
            <p style={{ color: '#b3b3b3', fontSize: '1.2rem' }}>Aún no tienes canciones favoritas.</p>
            <Link href="/" style={{ color: 'white', textDecoration: 'underline', marginTop: '10px', display: 'inline-block' }}>
              Explorar canciones
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
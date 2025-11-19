// app/components/Sidebar.jsx
"use client";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { logOut } from "../../store"; 
import { useRouter } from "next/navigation";
import { FaHome, FaSearch, FaHeart, FaPlusSquare, FaUserShield, FaMusic, FaSignOutAlt } from "react-icons/fa";
import { BiLibrary } from "react-icons/bi";

export default function Sidebar() {
  const { user } = useSelector((state) => state.auth);
  const { playlists } = useSelector((state) => state.music); 
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logOut());
    router.push("/login");
  };

  const styles = {
    sidebar: {
      width: '240px',
      height: '100vh',
      backgroundColor: 'black',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 10,
      // --- AQUÍ ESTÁ EL ARREGLO ---
      // Antes tenías: padding: '24px'
      // Ahora lo separamos para dar mucho espacio abajo:
      paddingTop: '24px',
      paddingLeft: '24px',
      paddingRight: '24px',
      paddingBottom: '120px', // <-- ¡ESTO ES LA CLAVE! (90px del player + 30px de aire)
      // ---------------------------
    },
    logo: {
      color: 'white',
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '10px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    section: { display: 'flex', flexDirection: 'column', gap: '15px' },
    link: {
      color: '#b3b3b3',
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      fontSize: '16px',
      fontWeight: '500',
      transition: '0.3s',
      cursor: 'pointer'
    },
    divider: { borderTop: '1px solid #282828', margin: '10px 0' },
    playlistItem: { color: '#b3b3b3', fontSize: '14px', marginBottom: '8px', cursor: 'pointer', display: 'block' }
  };

  return (
    <div style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logo}>
        <FaMusic color="#1ed760" /> MySpotify
      </div>

      {/* Menú Principal */}
      <div style={styles.section}>
        <Link href="/" style={styles.link}><FaHome size={20}/> Inicio</Link>
        <Link href="/" style={styles.link}><FaSearch size={20}/> Buscar</Link>
        <Link href="/favorites" style={styles.link}><BiLibrary size={20}/> Tu Biblioteca</Link>
      </div>

      {/* Acciones */}
      <div style={{...styles.section, marginTop: '20px'}}>
         {user && (
           <>
             <Link href="/playlists" style={styles.link}><FaPlusSquare size={20}/> Crear Playlist</Link>
             <Link href="/favorites" style={styles.link}><FaHeart size={20} color="#aeb6ff"/> Tus Me Gusta</Link>
           </>
         )}
      </div>

      <div style={styles.divider}></div>

      {/* Lista de Playlists con Scroll */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {user && playlists.map((p) => (
           <Link key={p.id} href={`/playlists/${p.id}`} style={styles.playlistItem}>
             {p.name}
           </Link>
        ))}
      </div>

      {/* Enlace Admin/Artista */}
      {/* Ahora este enlace estará más arriba gracias al paddingBottom */}
      {user?.role === 'artista' && (
         <Link href="/upload-song" style={{...styles.link, color: '#1ed760', fontSize: '14px'}}>Subir Música</Link>
      )}
      {user?.role === 'admin' && (
         <Link href="/admin" style={{...styles.link, color: '#d32f2f', fontSize: '14px'}}><FaUserShield /> Panel Admin</Link>
      )}

      {/* Logout / Login */}
      {!user ? (
        <Link href="/login" style={{...styles.link, color: 'white', marginTop: 'auto'}}>
          Iniciar Sesión
        </Link>
      ) : (
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '10px', color: 'white' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#555', display:'flex', justifyContent:'center', alignItems:'center'}}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span style={{fontSize: '14px', fontWeight: 'bold'}}>{user.name}</span>
          <button onClick={handleLogout} style={{background:'transparent', border:'none', color:'#b3b3b3', cursor:'pointer', marginLeft:'auto'}}>
            <FaSignOutAlt size={18}/>
          </button>
        </div>
      )}
    </div>
  );
}
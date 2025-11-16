// app/components/Navbar.jsx
"use client";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { logOut } from "../../store";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logOut());
    router.push("/login");
  };

  const navStyle = {
    display: 'flex', gap: '15px', padding: '10px 20px',
    backgroundColor: '#f0f0f0', alignItems: 'center', borderBottom: '1px solid #ddd'
  };
  const loggedInStyle = {
    marginLeft: 'auto', display: 'flex', gap: '10px', alignItems: 'center', color: '#333'
  };
  const linkStyle = { color: '#333', textDecoration: 'none' };

  return (
    <nav style={navStyle}>
      <Link href="/" style={linkStyle}>Inicio</Link>
      <Link href="/about" style={linkStyle}>Acerca de</Link>
      <Link href="/contact" style={linkStyle}>Contacto</Link>
      <Link href="/tasks" style={linkStyle}>Agregar Tareas</Link>

      {user && (
        <>
          <Link href="/favorites" style={linkStyle}>Mis Favoritos</Link>
          <Link href="/playlists" style={linkStyle}>Mis Playlists</Link>
        </>
      )}

      {/* Enlace para Artistas */}
      {user && user.role === 'artista' && (
         <Link href="/upload-song" style={linkStyle}>Subir Canción</Link>
      )}

      {/* --- ¡NUEVO ENLACE PARA ADMIN! --- */}
      {user && user.role === 'admin' && (
         <Link href="/admin" style={{ ...linkStyle, fontWeight: 'bold', color: '#d32f2f' }}>Panel Admin</Link>
      )}

      {user ? (
        <div style={loggedInStyle}>
          <span>Bienvenido, <strong>{user.name}</strong> ({user.role})</span>
          <button onClick={handleLogout}>Cerrar Sesión</button>
        </div>
      ) : (
        <div style={loggedInStyle}>
          <Link href="/login" style={linkStyle}>Iniciar Sesión</Link>
          <Link href="/register" style={linkStyle}>Registrarse</Link>
        </div>
      )}
    </nav>
  );
}
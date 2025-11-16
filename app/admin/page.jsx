// app/admin/page.jsx
"use client";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

export default function AdminPanel() {
  const router = useRouter();
  const { user, token } = useSelector((state) => state.auth);

  const [users, setUsers] = useState([]);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- 1. Cargar Datos (Usuarios y Canciones) ---
  const fetchData = async () => {
    if (token) {
      try {
        // Cargar Usuarios (Solo Admin puede ver esto)
        const resUsers = await fetch("http://localhost:8000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (resUsers.ok) setUsers(await resUsers.json());

        // Cargar Canciones (Usamos la ruta pública, pero para borrar usaremos la de admin)
        const resSongs = await fetch("http://localhost:8000/api/songs");
        if (resSongs.ok) setSongs(await resSongs.json());

      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  // --- 2. Función para Eliminar Usuario ---
  const handleDeleteUser = async (userId) => {
    if (!window.confirm("¿Estás seguro de eliminar este usuario? Se borrarán sus playlists y favoritos.")) return;

    try {
      const res = await fetch(`http://localhost:8000/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        alert("Usuario eliminado.");
        fetchData(); // Recargar la lista
      } else {
        alert("Error al eliminar usuario.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // --- 3. Función para Eliminar Canción ---
  const handleDeleteSong = async (songId) => {
    if (!window.confirm("¿Estás seguro de eliminar esta canción de la plataforma?")) return;

    try {
      const res = await fetch(`http://localhost:8000/api/admin/songs/${songId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        alert("Canción eliminada.");
        fetchData(); // Recargar la lista
      } else {
        alert("Error al eliminar canción.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // --- 4. Protección de Ruta ---
  if (!user || user.role !== 'admin') {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Acceso Restringido</h1>
        <p>Esta página es solo para administradores.</p>
      </div>
    );
  }

  if (loading) return <p>Cargando panel...</p>;

  // --- 5. Renderizado ---
  const tableStyle = { width: '100%', borderCollapse: 'collapse', marginTop: '10px' };
  const thStyle = { borderBottom: '2px solid #ddd', padding: '10px', textAlign: 'left' };
  const tdStyle = { borderBottom: '1px solid #eee', padding: '10px' };
  const btnStyle = { backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' };

  return (
    <div>
      <h1>Panel de Administración</h1>
      <p>Bienvenido, Admin <strong>{user.name}</strong>.</p>

      <hr style={{ margin: '30px 0' }} />

      {/* SECCIÓN DE USUARIOS */}
      <h2>Gestión de Usuarios ({users.length})</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Nombre</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Rol</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td style={tdStyle}>{u.id}</td>
              <td style={tdStyle}>{u.name}</td>
              <td style={tdStyle}>{u.email}</td>
              <td style={tdStyle}>
                <span style={{ 
                  backgroundColor: u.role === 'admin' ? '#d1c4e9' : (u.role === 'artista' ? '#ffe0b2' : '#e0e0e0'),
                  padding: '2px 6px', borderRadius: '4px', fontSize: '0.8em' 
                }}>
                  {u.role}
                </span>
              </td>
              <td style={tdStyle}>
                {u.id !== user.sub && ( // No permitir borrarse a sí mismo
                  <button style={btnStyle} onClick={() => handleDeleteUser(u.id)}>Eliminar</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr style={{ margin: '30px 0' }} />

      {/* SECCIÓN DE CANCIONES */}
      <h2>Gestión de Canciones ({songs.length})</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Portada</th>
            <th style={thStyle}>Título</th>
            <th style={thStyle}>Artista</th>
            <th style={thStyle}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {songs.map((s) => (
            <tr key={s.id}>
              <td style={tdStyle}>{s.id}</td>
              <td style={tdStyle}>
                <img src={s.cover_art_url} alt="cover" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
              </td>
              <td style={tdStyle}>{s.title}</td>
              <td style={tdStyle}>{s.artist}</td>
              <td style={tdStyle}>
                <button style={btnStyle} onClick={() => handleDeleteSong(s.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
// app/dashboard/page.jsx
"use client";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Link from "next/link"; // (Importamos Link para el nav)

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    // (1) Si el usuario NO está logueado (user es null)
    // (2) O si el usuario ESTÁ logueado pero NO es 'artist'
    if (!user || user.role !== "artist") {
      // (Lo sacamos de aquí y lo mandamos al inicio)
      router.push("/");
    }
  }, [user, router]);

  // (3) Si el rol es incorrecto, no renderiza nada mientras redirige
  if (!user || user.role !== "artist") {
    return <p>Acceso denegado. Redirigiendo...</p>;
  }

  // (4) ¡SOLO EL ARTISTA VE ESTO!
  return (
    <div style={{ padding: "20px" }}>
      {/* (Opcional: un menú de navegación para artistas) */}
      <nav>
        <Link href="/">Ir al Inicio</Link> |
        <Link href="/dashboard">Dashboard</Link> |
        <Link href="/dashboard/upload">Subir Canción</Link> 
      </nav>
      <hr />
      
      <h1>Dashboard del Artista</h1>
      <p>Bienvenido, {user.name}. Aquí puedes administrar tus canciones.</p>
    </div>
  );
}
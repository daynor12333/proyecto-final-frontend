// app/login/page.jsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../store"; // (Ruta: subir 2 niveles)
import { jwtDecode } from "jwt-decode"; 
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const router = useRouter();
  const dispatch = useDispatch(); // (1) Gancho para despachar acciones

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // (2) Llamamos al backend (auth-api) que debe estar corriendo
      const res = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Credenciales inválidas");
      }

      // (3) Decodificamos el token para obtener el payload (name, role, etc.)
      const user = jwtDecode(data.token);

      // (4) ¡Magia de Redux! Despachamos la acción
      dispatch(
        setCredentials({
          token: data.token,
          user: user, // (El payload decodificado)
        })
      );

      // (5) Redirigimos al Inicio
      router.push("/");

    } catch (err) {
      setError(err.message);
    }
  };
  
  // (Estilos simples)
  const styles = {
    main: { padding: '20px', maxWidth: '400px', margin: 'auto' },
    div: { marginBottom: '10px' },
    label: { display: 'block', marginBottom: '5px' },
    input: { width: '100%', padding: '8px', boxSizing: 'border-box' },
    button: { padding: '10px 15px', marginTop: '10px', cursor: 'pointer' },
    error: { color: 'red' },
    link: { display: 'block', marginTop: '15px' }
  };

  return (
    <main style={styles.main}>
      <h1>Iniciar Sesión</h1>
      <form onSubmit={handleSubmit}>
        <div style={styles.div}>
          <label htmlFor="email" style={styles.label}>Email:</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
        </div>
        <div style={styles.div}>
          <label htmlFor="password" style={styles.label}>Contraseña:</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
        </div>
        {error && <p style={styles.error}>{error}</p>}
        <button type="submit" style={styles.button}>Entrar</button>
      </form>
      <Link href="/register" style={styles.link}>
        ¿No tienes cuenta? Regístrate
      </Link>
    </main>
  );
}
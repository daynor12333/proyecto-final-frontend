// app/login/page.jsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../store"; 
import { jwtDecode } from "jwt-decode"; 
import Link from "next/link";
import { FaMusic } from "react-icons/fa";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const router = useRouter();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Credenciales inválidas");
      }

      const user = jwtDecode(data.token);
      dispatch(setCredentials({ token: data.token, user: user }));
      router.push("/");

    } catch (err) {
      setError(err.message);
    }
  };
  
  // --- Estilos Dark Mode ---
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: 'black',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    },
    card: {
      backgroundColor: '#181818',
      padding: '40px',
      borderRadius: '10px',
      width: '100%',
      maxWidth: '450px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    },
    logo: {
      color: 'white',
      fontSize: '30px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      marginBottom: '20px'
    },
    label: { color: 'white', fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', display: 'block' },
    input: {
      width: '100%',
      padding: '14px',
      borderRadius: '4px',
      border: '1px solid #555',
      backgroundColor: '#121212',
      color: 'white',
      fontSize: '16px',
      outline: 'none'
    },
    button: {
      backgroundColor: '#1ed760',
      color: 'black',
      fontWeight: 'bold',
      fontSize: '16px',
      padding: '14px',
      borderRadius: '50px',
      border: 'none',
      cursor: 'pointer',
      marginTop: '10px',
      textTransform: 'uppercase',
      letterSpacing: '1px'
    },
    link: { color: '#b3b3b3', textAlign: 'center', marginTop: '10px', fontSize: '14px' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.logo}>
        <FaMusic size={40} /> MySpotify
      </div>
      
      <div style={styles.card}>
        <h1 style={{ color: 'white', textAlign: 'center', fontSize: '2rem', fontWeight: 'bold' }}>Inicia sesión</h1>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label htmlFor="email" style={styles.label}>Correo electrónico</label>
            <input 
                id="email" type="email" placeholder="nombre@dominio.com"
                value={email} onChange={(e) => setEmail(e.target.value)} required 
                style={styles.input} 
            />
          </div>
          
          <div>
            <label htmlFor="password" style={styles.label}>Contraseña</label>
            <input 
                id="password" type="password" placeholder="Contraseña"
                value={password} onChange={(e) => setPassword(e.target.value)} required 
                style={styles.input} 
            />
          </div>

          {error && <p style={{ color: '#f15e6c', fontSize: '14px', textAlign: 'center' }}>{error}</p>}
          
          <button type="submit" style={styles.button}>Entrar</button>
        </form>
        
        <div style={{ borderTop: '1px solid #333', marginTop: '20px', paddingTop: '20px' }}>
            <p style={styles.link}>
              ¿No tienes cuenta? <Link href="/register" style={{ color: 'white', textDecoration: 'underline' }}>Regístrate aquí</Link>
            </p>
        </div>
      </div>
    </div>
  );
}
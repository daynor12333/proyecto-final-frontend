// app/register/page.jsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    try {
      const res = await fetch('http://localhost:8000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        const errorMessages = Object.values(errorData).join(', ');
        throw new Error(errorMessages || 'Error al registrar');
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/login'); // Redirigir a la página de login
      }, 2000);

    } catch (err) {
      setError(err.message);
    }
  };

  // (Estilos)
  const styles = {
    main: { padding: '20px', maxWidth: '400px', margin: 'auto' },
    div: { marginBottom: '10px' },
    label: { display: 'block', marginBottom: '5px' },
    input: { width: '100%', padding: '8px', boxSizing: 'border-box' },
    button: { padding: '10px 15px', marginTop: '10px', cursor: 'pointer' },
    error: { color: 'red' },
    success: { color: 'green' },
    link: { display: 'block', marginTop: '15px' }
  };

  return (
    <main style={styles.main}>
      <h1>Crear Cuenta</h1>
      <form onSubmit={handleSubmit}>
        <div style={styles.div}>
          <label htmlFor="name" style={styles.label}>Nombre:</label>
          <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required style={styles.input} />
        </div>
        <div style={styles.div}>
          <label htmlFor="email" style={styles.label}>Email:</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />
        </div>
        <div style={styles.div}>
          <label htmlFor="password" style={styles.label}>Contraseña (mín. 8):</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />
        </div>
        
        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>¡Registro exitoso! Redirigiendo al login...</p>}
        
        <button type="submit" style={styles.button} disabled={success}>
          Registrarse
        </button>
      </form>
      <Link href="/login" style={styles.link}>
        ¿Ya tienes cuenta? Inicia sesión
      </Link>
    </main>
  );
}
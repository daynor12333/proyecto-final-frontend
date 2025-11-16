// app/dashboard/upload/page.jsx
"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { addSong } from "../../../store"; // (Importamos la acción de Redux)
import Link from "next/link";

// (Importamos componentes de MUI)
import { Box, TextField, Button, Typography, Container, Paper } from "@mui/material";

export default function UploadSong() {
  // (1) Estados para el formulario
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [url, setUrl] = useState(""); // (URL de la canción, ej: un .mp3)
  const [error, setError] = useState(null);

  const dispatch = useDispatch();
  const router = useRouter();

  // (2) Obtenemos el usuario y el token de Redux
  const { user, token } = useSelector((state) => state.auth);

  // --- (3) LÓGICA DE PROTECCIÓN (Ruta privada) ---
  useEffect(() => {
    // Si no hay usuario o el rol no es 'artist', lo sacamos.
    if (!user || user.role !== "artist") {
      router.push("/");
    }
  }, [user, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // (4) Llamamos al API (POST /api/songs)
      const res = await fetch("http://127.0.0.1:8000/api/songs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // ¡Importante! Enviamos el Token para la autorización
          Authorization: `Bearer ${token}`, 
        },
        body: JSON.stringify({ title, artist, album, url }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Error al subir la canción");
      }

      const data = await res.json();

      // (5) Si tiene éxito, guardamos la canción en Redux
      dispatch(addSong(data.song));

      // (6) Redirigimos al dashboard principal
      router.push("/dashboard");

    } catch (err) {
      setError(err.message);
    }
  };

  // (Si el rol es incorrecto, no renderiza nada mientras redirige)
  if (!user || user.role !== "artist") {
    return <p>Acceso denegado. Redirigiendo...</p>;
  }

  // --- (7) Renderizamos el formulario con MUI ---
  return (
    <Container component="main" maxWidth="md">
      <Paper elevation={6} sx={{ marginTop: 8, padding: 4 }}>
        <Typography component="h1" variant="h5" align="center">
          Subir Nueva Canción
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="title"
            label="Título de la Canción"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="artist"
            label="Artista"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="album"
            label="Álbum"
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="url"
            label="URL de la canción (ej: https://.../cancion.mp3)"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          
          {error && (
            <Typography color="error" align="center" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Subir Canción
          </Button>
          <Box textAlign="center">
            <Link href="/dashboard" style={{ textDecoration: 'none' }}>
              <Button variant="text">Cancelar</Button>
            </Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
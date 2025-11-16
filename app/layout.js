// app/layout.js
"use client" 
import "./globals.css";
import { store } from "../store"; 
import { Provider } from "react-redux";
import Sidebar from "./components/Sidebar"; // <-- Usamos el nuevo Sidebar
import AudioPlayer from "./components/AudioPlayer"; 

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <div style={{ display: 'flex' }}>
            {/* 1. Sidebar Fijo */}
            <Sidebar />
            
            {/* 2. Contenido Principal */}
            <main style={{ 
              marginLeft: '240px', // Dejamos espacio para el sidebar
              flex: 1, 
              minHeight: '100vh',
              // Un gradiente sutil de fondo muy estilo Spotify
              background: 'linear-gradient(to bottom, #202020 0%, #121212 40%)',
              padding: '20px 30px',
              paddingBottom: '100px', // Espacio para que el reproductor no tape el contenido
              color: 'white'
            }}>
              {children}
            </main>
          </div>
          
          {/* 3. Reproductor Global */}
          <AudioPlayer /> 
        </Provider>
      </body>
    </html>
  );
}
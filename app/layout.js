// app/layout.js
"use client" 
import "./globals.css";
import { store } from "../store"; 
import { Provider } from "react-redux";
import Navbar from "./components/Navbar"; 
import AudioPlayer from "./components/AudioPlayer"; // <-- (1) Importa el Reproductor

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <Navbar /> 
          <main style={{ padding: '20px' }}>
            {children}
          </main>
          
          {/* (2) Colócalo aquí, dentro del Provider pero fuera del main */}
          {/* (Así estará en todas las páginas, ¡incluso si navegas!) */}
          <AudioPlayer /> 

        </Provider>
      </body>
    </html>
  );
}
// store.js
import { configureStore, createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

// --- SLICE DEL CONTADOR ---
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
  },
});

// --- SLICE DE TAREAS ---
const tasksSlice = createSlice({
  name: "tasks",
  initialState: { items: [] },
  reducers: {
    addTask: (state, action) => { state.items.push(action.payload); },
    removeTask: (state, action) => {
      state.items = state.items.filter(task => task.id !== action.payload);
    }
  }
});

// --- SLICE DE AUTENTICACIÓN ---
const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: Cookies.get("token") || null, 
    user: null, 
  },
  reducers: {
    setCredentials: (state, action) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      Cookies.set("token", token, { expires: 1 }); 
    },
    logOut: (state) => {
      state.token = null;
      state.user = null;
      Cookies.remove("token"); 
    },
  },
});

// --- SLICE DE MÚSICA (MEJORADO) ---
const musicSlice = createSlice({
  name: "music",
  initialState: {
    songs: [], 
    nowPlaying: null, 
    isPlaying: false, 
    favorites: [], 
    playlists: [],
    // (1) NUEVO: Modo de repetición: 'off', 'all', 'one'
    repeatMode: 'off', 
  },
  reducers: {
    setSongs: (state, action) => { state.songs = action.payload; },
    addSong: (state, action) => { state.songs.push(action.payload); },
    playSong: (state, action) => {
      state.nowPlaying = action.payload; 
      state.isPlaying = true;
    },
    pauseSong: (state) => { state.isPlaying = false; },
    setFavorites: (state, action) => { state.favorites = action.payload; },
    setPlaylists: (state, action) => { state.playlists = action.payload; },
    addPlaylist: (state, action) => { state.playlists.push(action.payload); },

    // (2) NUEVO: Cambiar modo de repetición (Ciclo: off -> all -> one -> off)
    toggleRepeatMode: (state) => {
      if (state.repeatMode === 'off') state.repeatMode = 'all';
      else if (state.repeatMode === 'all') state.repeatMode = 'one';
      else state.repeatMode = 'off';
    },

    // (3) NUEVO: Lógica de Siguiente Canción
    playNextSong: (state) => {
        if (!state.nowPlaying || state.songs.length === 0) return;

        // Si el modo es 'one', no cambiamos de canción, solo nos aseguramos que suene
        // (Nota: La lógica de reproducir de nuevo se maneja en el componente AudioPlayer)
        // Pero si el usuario presiona "Siguiente" manualmente, generalmente sí quiere cambiar,
        // así que calculamos el índice.
        
        const currentIndex = state.songs.findIndex(s => s.id === state.nowPlaying.id);
        let nextIndex = currentIndex + 1;

        // Si llegamos al final
        if (nextIndex >= state.songs.length) {
            if (state.repeatMode === 'all') {
                nextIndex = 0; // Volver al inicio
            } else {
                // Si repeatMode es 'off' o 'one' (y se acabó la lista), paramos o nos quedamos en la última
                state.isPlaying = false;
                return;
            }
        }
        
        state.nowPlaying = state.songs[nextIndex];
        state.isPlaying = true;
    },

    // (4) NUEVO: Lógica de Canción Anterior
    playPrevSong: (state) => {
        if (!state.nowPlaying || state.songs.length === 0) return;
        
        const currentIndex = state.songs.findIndex(s => s.id === state.nowPlaying.id);
        let prevIndex = currentIndex - 1;

        if (prevIndex < 0) {
            prevIndex = state.songs.length - 1; // Ir a la última
        }
        
        state.nowPlaying = state.songs[prevIndex];
        state.isPlaying = true;
    }
  }
});

export const { increment, decrement } = counterSlice.actions;
export const { addTask, removeTask } = tasksSlice.actions;
export const { setCredentials, logOut } = authSlice.actions; 
export const { 
  setSongs, addSong, playSong, pauseSong, 
  setFavorites, setPlaylists, addPlaylist,
  toggleRepeatMode, playNextSong, playPrevSong // <-- Exportamos las nuevas acciones
} = musicSlice.actions;

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    tasks: tasksSlice.reducer,
    auth: authSlice.reducer, 
    music: musicSlice.reducer, 
  },
});
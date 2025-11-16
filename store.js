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

// --- SLICE DE MÚSICA (ACTUALIZADO) ---
const musicSlice = createSlice({
  name: "music",
  initialState: {
    songs: [], 
    nowPlaying: null, 
    isPlaying: false, 
    favorites: [], 
    playlists: [], // <-- (1) ¡NUEVO! Aquí guardaremos las playlists del usuario
  },
  reducers: {
    // Canciones
    setSongs: (state, action) => {
      state.songs = action.payload;
    },
    addSong: (state, action) => {
      state.songs.push(action.payload);
    },
    // Reproductor
    playSong: (state, action) => {
      state.nowPlaying = action.payload; 
      state.isPlaying = true;
    },
    pauseSong: (state) => {
      state.isPlaying = false;
    },
    // Favoritos
    setFavorites: (state, action) => {
      state.favorites = action.payload;
    },
    // (2) ¡NUEVAS ACCIONES DE PLAYLISTS!
    setPlaylists: (state, action) => {
      state.playlists = action.payload;
    },
    addPlaylist: (state, action) => {
      state.playlists.push(action.payload);
    }
  }
});


// --- Exportamos TODAS las acciones ---
export const { increment, decrement } = counterSlice.actions;
export const { addTask, removeTask } = tasksSlice.actions;
export const { setCredentials, logOut } = authSlice.actions; 
export const { 
  setSongs, 
  addSong, 
  playSong, 
  pauseSong, 
  setFavorites,
  setPlaylists, // <-- (3) Exportamos las nuevas acciones
  addPlaylist   // <--
} = musicSlice.actions;

// --- Configuramos el Store con TODOS (4) los reducers ---
export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    tasks: tasksSlice.reducer,
    auth: authSlice.reducer, 
    music: musicSlice.reducer, 
  },
});
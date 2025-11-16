// app/tasks/page.jsx
"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../../store"; // (Ruta: subir 2 niveles)
import { useRouter } from "next/navigation";

// (Este componente NO necesita el Nav, es solo para agregar tareas)

export default function AddTask() {
  const [taskText, setTaskText] = useState("");
  const dispatch = useDispatch();
  const router = useRouter(); // Para redirigir

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return; // No agregar tareas vacías

    // (1) Creamos un objeto de tarea con un ID único
    const newTask = {
      id: Date.now(), // (Usamos timestamp como ID simple)
      text: taskText,
    };

    // (2) Despachamos la acción 'addTask' con la nueva tarea
    dispatch(addTask(newTask));

    // (3) Limpiamos el input y volvemos al Inicio
    setTaskText("");
    router.push("/"); // Redirigir a la página de Inicio
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Agregar Nueva Tarea</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Escribe tu tarea..."
          style={{ padding: '8px' }}
        />
        <button type="submit" style={{ marginLeft: '10px', padding: '8px' }}>
          Agregar Tarea
        </button>
      </form>
    </div>
  );
}
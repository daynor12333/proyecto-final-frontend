// app/contact/page.jsx
"use client"; 
import Link from "next/link"; // (Lo dejamos por si acaso)
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../../store";

export default function Contact() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      {/* La <nav> de aquí se ha eliminado */}
      <h1>Página de Contacto</h1>
      
      <h2>Contador: {count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}
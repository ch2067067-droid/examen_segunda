

import React, { useState, useEffect } from 'react'; 
import './App.css'; 
import Menu from './componentes/Menu'; 
import Formulario from './componentes/Formulario'; 
import ListadoNotas from './componentes/ListadoNotas';

// Clave para guardar en localStorage
const LOCAL_STORAGE_KEY = 'notasApp:notas';

function App() {
  // 1. ESTADO INICIAL:  cargar notas de localStorage
  const [notas, setNotas] = useState(() => {
    const storedNotas = localStorage.getItem(LOCAL_STORAGE_KEY);
    return storedNotas ? JSON.parse(storedNotas) : [];
  });

  // 2. EFECTO: Guarda las notas en localStorage cada vez que el estado 'notas' cambia
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notas));
  }, [notas]); // Se ejecuta solo cuando 'notas' cambia

  // 3. FUNCIÓN PARA AGREGAR NOTAS (acepta título, contenido y estatus)
  const agregarNota = (titulo, contenido, calificacion) => {
    const nuevaNota = {
      id: Date.now(), 
      titulo: titulo,
      contenido: contenido,
      calificacion: calificacion,
      estatus: 'Pendiente', // Requisito: estatus por defecto
    };
    setNotas(prevNotas => [...prevNotas, nuevaNota]);
  };

  // 4. FUNCIÓN PARA ELIMINAR NOTAS (Sin cambios)
  const eliminarNota = (id) => {
    setNotas(prevNotas => prevNotas.filter(nota => nota.id !== id));
  };
  
  return (
    <div className="App-container">
      <Menu /> 
      <main className="main-content-layout">
        <div className="listado-area">
          <h3>LISTADO DE NOTAS</h3>
          <ListadoNotas 
            notas={notas} 
            eliminarNota={eliminarNota} 
          />
        </div>
        <div className="formulario-area">
          <h3>AGREGAR NOTA</h3>
          <Formulario 
            agregarNota={agregarNota} // La función ahora espera 3 parámetros
          />
        </div>
      </main>
    </div>
  );
}

export default App;
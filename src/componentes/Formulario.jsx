

import React, { useState } from 'react';

const Formulario = ({ agregarNota }) => {
  const [titulo, setTitulo] = useState(''); // Nuevo campo
  const [contenido, setContenido] = useState(''); // Nota (Contenido)
  const [calificacion, setCalificacion] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    // REQUISITO: Validación mínima (no permitir notas vacías)
    if (!titulo.trim() || !contenido.trim() || !calificacion.trim()) {
      alert("Todos los campos (Título, Contenido y Calificación) son obligatorios.");
      return;
    }

    // Enviamos el título, contenido y calificación
    agregarNota(titulo, contenido, calificacion); 
    
    // REQUISITO: Limpiar los campos automáticamente
    setTitulo('');
    setContenido('');
    setCalificacion('');
  };

  return (
    <form onSubmit={handleSubmit} className="formulario-agregar">
      
      {/* CAMPO DE TÍTULO (NUEVO REQUISITO) */}
      <input
        type="text"
        placeholder="Título de la Nota"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        className="input-titulo"
      />

      {/* CAMPO DE CONTENIDO (Anteriormente 'Nota') */}
      <textarea
        placeholder="Contenido de la nota (obligatorio)"
        value={contenido}
        onChange={(e) => setContenido(e.target.value)}
        className="input-contenido"
        rows="3"
      />
      
      {/* CAMPO DE CALIFICACIÓN */}
      <input
        type="number"
        placeholder="Calificación (obligatorio)"
        value={calificacion}
        onChange={(e) => setCalificacion(e.target.value)}
        className="input-calificacion"
      />
      
      <button type="submit" className="boton-agregar">
        Agregar Nota
      </button>
    </form>
  );
};

export default Formulario;
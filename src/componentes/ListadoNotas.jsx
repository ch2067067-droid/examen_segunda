

import React from 'react';

const ListadoNotas = ({ notas, eliminarNota }) => {
  if (notas.length === 0) {
    return <p className="mensaje-vacio">No hay notas registradas.</p>;
  }

  return (
    <div className="listado-contenedor">
      {notas.map((nota) => (
        <div key={nota.id} className="nota-item">
          <div className="nota-info">
            
            <h4 className="nota-titulo">{nota.titulo}</h4> {}
            <p className="nota-texto">{nota.contenido}</p> {}
            
            <p className="nota-calificacion">Calificación: 
              <span className="calificacion-valor">{nota.calificacion}</span>
            </p>
            <p className="nota-estatus">Estatus: 
              <span className={`estatus-${nota.estatus.toLowerCase()}`}>{nota.estatus}</span>
            </p>
          </div>
          <button 
            onClick={() => eliminarNota(nota.id)} 
            className="boton-eliminar"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
};

export default ListadoNotas;
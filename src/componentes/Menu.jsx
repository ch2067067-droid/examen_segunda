

import React from 'react';
import './Menu.css'; // Importar archivo de estilos

const Menu = () => {
  return (
    // <nav> es la etiqueta semántica correcta para navegación
    <nav className="navbar-menu">
      <div className="logo">
        <a href="/">GESTION DE NOTAS</a>
      </div>
      
    </nav>
  );
}

export default Menu;
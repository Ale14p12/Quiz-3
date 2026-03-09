import React from 'react';
import '../styles/Principal.css';
import { useNavigate } from "react-router-dom"





function Principal() {

  const navigate = useNavigate()
  const irsesion = () => {
    navigate("/Iniciar")
  }
  const ircuenta = () => {
    navigate("/Cuenta")
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">GameTack</div>
        <ul className="navbar-links">


        </ul>
        <div className="navbar-actions">
          <button onClick={ircuenta}>Crear Cuenta</button>
          <button onClick={irsesion}>Iniciar Sesion</button>
        </div>
      </nav>
      {/* El contenido de la página irá aquí */}
      <div className="principal-content" style={{ color: "black" }}>
        <h1 style={{ color: "black" }}>GameTack</h1>
        <p style={{ color: "black" }}>En nuestra tienda gamer encontrarás todo lo que necesitas para llevar tu experiencia de juego al siguiente nivel. Ofrecemos consolas de última generación, controles ergonómicos y una amplia variedad de periféricos diseñados para maximizar tu rendimiento y comodidad. Cada uno de nuestros productos cumple con los más altos estándares de calidad, garantizando durabilidad y desempeño óptimo para que disfrutes de tus juegos favoritos sin preocupaciones. Nuestro compromiso es brindarte tecnología confiable y un servicio profesional que haga de cada compra una experiencia satisfactoria.</p>
        <br />
        <br />
        <p style={{ color: "black" }}>
          Si quiere mas información de nuestro producos, si hay nuevas oferta o producto es necesario  iniciar sesión o crear una cuenta.
        </p>
      </div>
    </>
  );
}

export default Principal;
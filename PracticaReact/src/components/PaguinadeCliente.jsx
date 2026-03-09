import React, { useState, useEffect } from 'react'
import '../styles/PaguinadeCliente.css'
import { useNavigate } from "react-router-dom"
import ServiciosAdmin from '../services/ServiciosAdmin'

function PaguinadeCliente() {

  const navigate = useNavigate()
  const [productos, setProductos] = useState([])
  const [usuario, setUsuario] = useState(null)

  const cerrasesion = () => {
    localStorage.removeItem("usuarioActivo")
    navigate("/")
  }

  // Ejecutamos el GET al montar el componente
  useEffect(() => {
    // Leer el usuario almacenado
    const usuarioGuardado = localStorage.getItem("usuarioActivo")
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado))
    }

    const fetchProductos = async () => {
      const data = await ServiciosAdmin.getProductos()
      if (data) {
        setProductos(data)
      }
    }
    fetchProductos()
  }, [])

  const [comprandoId, setComprandoId] = useState(null)

  const comprarProducto = async (id) => {
    if (!id) {
      alert("Error: El producto no tiene un ID válido.");
      return;
    }

    const confirmacion = window.confirm("¿Estás seguro de que quieres comprar este producto?");
    if (confirmacion) {
      try {
        setComprandoId(id); // Iniciamos estado de carga para este ID
        console.log("Iniciando compra para ID:", id);

        const resp = await ServiciosAdmin.patchProductos({ comprado: true }, id);
        console.log("Respuesta del servidor:", resp);

        if (resp && resp.comprado === true) {
          alert(`¡Compra de "${resp.nombreProduct || id}" realizada con éxito!`);
          const data = await ServiciosAdmin.getProductos();
          if (data) setProductos(data);
        } else {
          alert("El servidor no confirmó la compra. Por favor, recarga la página.");
        }
      } catch (error) {
        console.error("Error crítico en la compra:", error);
        alert("Ocurrió un error al procesar la compra.");
      } finally {
        setComprandoId(null); // Limpiamos estado de carga
      }
    }
  }


  // Filtrado más robusto (insensible a mayúsculas/minúsculas)
  const consolas = productos.filter(p => p.tipoProduct?.toLowerCase().includes("consola"));
  const controles = productos.filter(p => p.tipoProduct?.toLowerCase().includes("control") || p.tipoProduct?.toLowerCase().includes("mando"));
  const perifericos = productos.filter(p => p.tipoProduct?.toLowerCase().includes("periferico") || p.tipoProduct?.toLowerCase().includes("periférico"));

  // Capturar productos que no entran en las categorías principales para que NO desaparezcan
  const otros = productos.filter(p =>
    !consolas.some(c => c.id === p.id) &&
    !controles.some(c => c.id === p.id) &&
    !perifericos.some(c => c.id === p.id)
  );

  const renderSection = (titulo, items) => (
    items.length > 0 && (
      <div style={{ marginBottom: "50px" }}>
        <h2 style={{ color: "#000", marginBottom: "20px", borderLeft: "5px solid #2563eb", paddingLeft: "15px" }}>{titulo}</h2>
        <div style={{
          display: "flex",
          flexWrap: "nowrap",
          overflowX: "auto",
          gap: "25px",
          paddingBottom: "15px",
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(0,0,0,0.3) transparent"
        }}>
          {items.map((producto) => {
            const isComprado = producto.comprado === true;
            return (
              <div
                key={producto.id || Math.random()}
                onClick={() => !isComprado && comprarProducto(producto.id)}
                style={{
                  flex: "0 0 300px",
                  backgroundColor: "rgba(255, 255, 255, 0.4)",
                  borderRadius: "15px",
                  color: "#000",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(0, 0, 0, 0.1)",
                  cursor: isComprado ? "default" : "pointer",
                  transition: "transform 0.3s"
                }}
                onMouseEnter={(e) => !isComprado && (e.currentTarget.style.transform = "translateY(-5px)")}
                onMouseLeave={(e) => !isComprado && (e.currentTarget.style.transform = "translateY(0)")}
              >
                <div style={{ width: "100%", height: "200px", backgroundColor: "#000" }}>
                  {producto.imagen ? (
                    <img src={producto.imagen} alt={producto.nombreProduct} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#666" }}>
                      Sin imagen
                    </div>
                  )}
                </div>
                <div style={{ padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                    <h3 style={{ margin: "0", fontSize: "18px", whiteSpace: "normal", color: "#000" }}>{producto.nombreProduct}</h3>
                    <span style={{ fontSize: "10px", backgroundColor: "rgba(0, 0, 0, 0.1)", padding: "4px 8px", borderRadius: "12px", color: "#000" }}>{producto.tipoProduct}</span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#000", marginBottom: "20px", minHeight: "40px", whiteSpace: "normal" }}>{producto.descripProduct}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
                    {isComprado ? (
                      <span style={{ backgroundColor: "#10b981", padding: "8px 15px", borderRadius: "8px", color: "#fff", fontWeight: "bold", fontSize: "14px" }}>Comprado</span>
                    ) : (
                      <button
                        disabled={comprandoId !== null}
                        onClick={(e) => {
                          e.stopPropagation();
                          comprarProducto(producto.id);
                        }}
                        style={{
                          backgroundColor: comprandoId === producto.id ? "#60a5fa" : "#2563eb",
                          color: "#fff",
                          border: "none",
                          padding: "10px 20px",
                          borderRadius: "8px",
                          cursor: comprandoId === producto.id ? "wait" : "pointer",
                          fontWeight: "bold",
                          fontSize: "14px",
                          opacity: comprandoId !== null && comprandoId !== producto.id ? 0.7 : 1
                        }}
                      >
                        {comprandoId === producto.id ? "Comprando..." : "Comprar"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )
  );

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">GameTack</div>
        <div className="navbar-actions">
          <button onClick={cerrasesion}>Cerrar sesión</button>
        </div>
      </nav>

      <div style={{ padding: "20px" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h2 style={{ color: "#000", margin: 0 }}>Catálogo de Productos</h2>
          <button
            onClick={async () => {
              const data = await ServiciosAdmin.getProductos();
              if (data) setProductos(data);
            }}
            style={{
              padding: "10px 20px",
              borderRadius: "10px",
              border: "1px solid #2563eb",
              color: "#2563eb",
              backgroundColor: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            🔄 Actualizar Tienda
          </button>
        </div>

        {/* Apartado de Perfil de Usuario */}
        {usuario && (
          <div style={{
            marginBottom: "40px",
            padding: "25px",
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            borderRadius: "16px",
            color: "#18181b",
            maxWidth: "400px",
            textAlign: "left",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            border: "1px solid #e4e4e7"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "15px" }}>
              <div style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "#18181b",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: "600"
              }}>
                {usuario.nombre.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 style={{ margin: "0", fontSize: "20px", color: "#18181b" }}>{usuario.nombre}</h2>
                <p style={{ margin: "0", color: "#71717a", fontSize: "14px" }}>{usuario.rol === 'admin' ? 'Administrador' : 'Cliente VIP'}</p>
              </div>
            </div>

            <div style={{ borderTop: "1px solid #e4e4e7", paddingTop: "15px" }}>
              <p style={{ margin: "5px 0", fontSize: "14px", color: "#000" }}><strong>Correo:</strong> {usuario.email}</p>
              <p style={{ margin: "5px 0", fontSize: "14px", color: "#000" }}><strong>Estado:</strong> Activo</p>
            </div>
          </div>
        )}

        <div style={{ padding: "0" }}>
          {productos.length > 0 ? (
            <>
              {renderSection("🎮 Consolas Destacadas", consolas)}
              {renderSection("🕹️ Mandos y Controles", controles)}
              {renderSection("🎧 Periféricos y Audio", perifericos)}
              {renderSection("📦 Otros Productos", otros)}
            </>
          ) : (
            <p style={{ color: "#000" }}>No hay productos disponibles por el momento.</p>
          )}
        </div>
      </div>
    </>
  )
}

export default PaguinadeCliente

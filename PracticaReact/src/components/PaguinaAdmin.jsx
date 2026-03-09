import React, { useState, useEffect } from 'react'
import '../styles/PaguinaAdmin.css'
import { useNavigate } from "react-router-dom"
import ServiciosAdmin from '../services/ServiciosAdmin'

function PaguinaAdmin() {

  const [NombreProduct, setNombreProduct] = useState("")
  const [TipoProducto, setTipoProducto] = useState("")
  const [DescripProducto, setDescripProducto] = useState("")
  const [ImagenProducto, setImagenProducto] = useState("")
  const [productos, setProductos] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    traerProductos()
  }, [])

  async function traerProductos() {
    const data = await ServiciosAdmin.getProductos()
    if (data) {
      setProductos(data)
    }
  }


  async function RegistroProducto() {

    if (NombreProduct === "" || TipoProducto === "" || DescripProducto === "" || ImagenProducto === "") {

      alert("Deben llenar todos los campos (incluyendo el link de la imagen)")
      return;

    }
    else {
      alert("Producto agregado")
    }


    const objProductos = {
      nombreProduct: NombreProduct,
      tipoProduct: TipoProducto,
      descripProduct: DescripProducto,
      imagen: ImagenProducto,
      comprado: false // Estado inicial
    }
    const ProductoAlmacenado = await ServiciosAdmin.postProductos(objProductos);

    console.log(ProductoAlmacenado);

    console.log(objProductos);

  }

  async function ActualizarProductoPach() {
    if (NombreProduct === "") {
      alert("Debes ingresar el nombre del producto que quieres actualizar");
      return;
    }

    // Buscar el producto por nombre para obtener su ID
    const productosList = await ServiciosAdmin.getProductos();
    const productoAActualizar = productosList.find(p => p.nombreProduct.toLowerCase() === NombreProduct.toLowerCase());

    if (!productoAActualizar) {
      alert("No se encontró ningún producto con ese nombre");
      return;
    }

    const objProductos = {};
    if (TipoProducto !== "Selecion de producto" && TipoProducto !== "") objProductos.tipoProduct = TipoProducto;
    if (DescripProducto !== "") objProductos.descripProduct = DescripProducto;
    if (ImagenProducto !== "") objProductos.imagen = ImagenProducto;

    if (Object.keys(objProductos).length === 0) {
      alert("Debes llenar algún campo para actualizar");
      return;
    }

    const ProductoActualizado = await ServiciosAdmin.patchProductos(objProductos, productoAActualizar.id);
    console.log(ProductoActualizado);
    alert("Producto actualizado correctamente");
  }

  async function EliminarProducto() {
    if (NombreProduct === "") {
      alert("Debes ingresar el nombre del producto que quieres eliminar");
      return;
    }

    const productosListDelete = await ServiciosAdmin.getProductos();
    const productoAEliminar = productosListDelete.find(p => p.nombreProduct.toLowerCase() === NombreProduct.toLowerCase());

    if (!productoAEliminar) {
      alert("No se encontró ningún producto con ese nombre");
      return;
    }

    const confirmacion = window.confirm(`¿Estás seguro de que quieres eliminar "${productoAEliminar.nombreProduct}"?`);
    if (confirmacion) {
      await ServiciosAdmin.deleteProductos(productoAEliminar.id);
      alert("Producto eliminado correctamente");
      setNombreProduct("");
      setTipoProducto("");
      setDescripProducto("");
      setImagenProducto("");
    }
  }


  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo">GameTack</div>
        <ul className="navbar-links">


        </ul>
        <div className="navbar-actions">

          <button onClick={() => { navigate("/") }}>Cerrar sesión</button>
        </div>
      </nav>
      {/* El contenido de la página irá aquí */}
      <div style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>

        {/* Contenedor del Formulario con Estilo Premium */}
        <div style={{
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          marginBottom: "50px"
        }}>
          <h2 style={{ color: "#000", marginBottom: "30px", fontSize: "28px", textAlign: "center", fontWeight: "700" }}>Gestión de Productos</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ color: "#000", fontWeight: "600", fontSize: "14px" }}>Nombre del Producto</label>
              <input
                type="text"
                value={NombreProduct}
                onChange={(evento) => setNombreProduct(evento.target.value)}
                style={{ padding: "12px", borderRadius: "10px", border: "1px solid #ddd", fontSize: "16px", outline: "none", transition: "border-color 0.3s" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ color: "#000", fontWeight: "600", fontSize: "14px" }}>Link de la Imagen</label>
              <input
                type="text"
                value={ImagenProducto}
                onChange={(evento) => setImagenProducto(evento.target.value)}
                placeholder="https://ejemplo.com/imagen.jpg"
                style={{ padding: "12px", borderRadius: "10px", border: "1px solid #ddd", fontSize: "16px", outline: "none" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ color: "#000", fontWeight: "600", fontSize: "14px" }}>Tipo de producto</label>
              <select
                onChange={(evento) => setTipoProducto(evento.target.value)}
                style={{ padding: "12px", borderRadius: "10px", border: "1px solid #ddd", fontSize: "16px", backgroundColor: "#fff", cursor: "pointer" }}
              >
                <option >Selección de producto</option>
                <option value="Consola">Consola</option>
                <option value="Controles">Controles</option>
                <option value="Periféricos">Periféricos</option>
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <label style={{ color: "#000", fontWeight: "600", fontSize: "14px" }}>Descripción del producto</label>
              <input
                type="text"
                value={DescripProducto}
                onChange={(evento) => setDescripProducto(evento.target.value)}
                style={{ padding: "12px", borderRadius: "10px", border: "1px solid #ddd", fontSize: "16px", outline: "none" }}
              />
            </div>
          </div>

          <div style={{ marginTop: '30px', display: 'flex', gap: '15px', justifyContent: "center" }}>
            <button
              onClick={async () => { await RegistroProducto(); traerProductos(); }}
              style={{ backgroundColor: "#2563eb", color: "white", border: "none", padding: "12px 25px", borderRadius: "10px", fontWeight: "700", cursor: "pointer", transition: "transform 0.2s" }}
            >
              Registrar Producto
            </button>
            <button
              onClick={async () => { await ActualizarProductoPach(); traerProductos(); }}
              style={{ backgroundColor: "#10b981", color: "white", border: "none", padding: "12px 25px", borderRadius: "10px", fontWeight: "700", cursor: "pointer" }}
            >
              Actualizar
            </button>
            <button
              onClick={async () => { await EliminarProducto(); traerProductos(); }}
              style={{ backgroundColor: "#ef4444", color: "white", border: "none", padding: "12px 25px", borderRadius: "10px", fontWeight: "700", cursor: "pointer" }}
            >
              Eliminar
            </button>
          </div>
        </div>

        <div style={{ marginTop: "40px", borderTop: "2px solid rgba(0,0,0,0.1)", paddingTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h3 style={{ color: "#000", fontSize: "24px", fontWeight: "700", margin: 0 }}>Productos Registrados</h3>
            <button
              onClick={traerProductos}
              style={{ padding: "8px 15px", borderRadius: "8px", border: "1px solid #ddd", cursor: "pointer", backgroundColor: "#fff" }}
            >
              🔄 Recargar Lista
            </button>
          </div>
          <div style={{
            display: "flex",
            flexWrap: "nowrap",
            overflowX: "auto",
            gap: "20px",
            marginTop: "20px",
            paddingBottom: "15px"
          }}>
            {productos.map((prod) => (
              <div key={prod.id} style={{
                flex: "0 0 250px",
                padding: "15px",
                border: "1px solid #ddd",
                borderRadius: "12px",
                backgroundColor: "#fff",
                color: "#18181b",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
              }}>
                {prod.imagen && <img src={prod.imagen} alt={prod.nombreProduct} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }} />}
                <p style={{ fontSize: "11px", color: "#666", margin: 0 }}><strong>ID:</strong> {prod.id}</p>
                <p style={{ margin: "5px 0", fontWeight: "bold" }}>{prod.nombreProduct}</p>
                <p style={{ margin: "0", fontSize: "12px", color: "#555" }}>{prod.tipoProduct}</p>

                <div style={{ marginTop: "10px" }}>
                  {prod.comprado ? (
                    <div style={{ display: "inline-block", backgroundColor: "#059669", color: "#fff", padding: "5px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "bold" }}>
                      ✓ COMPRADO
                    </div>
                  ) : (
                    <div style={{ display: "inline-block", backgroundColor: "#2563eb", color: "#fff", padding: "5px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "bold" }}>
                      Disponible
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  )
}
export default PaguinaAdmin
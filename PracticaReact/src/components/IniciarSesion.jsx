import React from 'react'
import '../styles/IniciarSesion.css'
import { useState } from 'react'
import Servicios from '../services/Servicios'
import { useEffect } from 'react'
import { useNavigate } from "react-router-dom";

function IniciarSesion() {

    const [Nombre, setNombre] = useState("")
    const [Contrasena, setContrasena] = useState("")
    const [Admin, setAdmin] = useState("")
    const [Inicio, setcambioEstado] = useState("Iniciar Sesion")
    const navigate = useNavigate()
    const [usuarios, setUsuarios] = useState([])
    useEffect(() => {
        async function traerUsuarios() {
            const lista = await Servicios.getUsuarios()
            setUsuarios(lista)
        }
        traerUsuarios()
    }, [])

    function validarInicio() {
        const usuarioValido = usuarios.find((usuario) => usuario.nombre == Nombre && usuario.contraseña === Contrasena && usuario.rol === Admin)

        if (usuarioValido) {
            alert("Ingreso Exitoso")
            // Guardamos el usuario en LocalStorage
            localStorage.setItem("usuarioActivo", JSON.stringify(usuarioValido));

            if (usuarioValido.rol === "admin") {
                navigate("/Admin")
            } else {
                if (usuarioValido.rol === "cliente")
                    navigate("/Cliente")
            }
        } else {
            alert("el usuario no existe o credenciales incorrectas")
        }
    }




    return (
        <div style={{ color: "black" }}>
            <h2 style={{ color: "black" }}>Iniciar Sesion</h2>

            <div>
                <h4 style={{ color: "black" }}>Nombre</h4>
                <input type="text" value={Nombre} onChange={(evento) => setNombre(evento.target.value)} />
                <h4 style={{ color: "black" }}>Contraseña</h4>
                <input type="password" value={Contrasena} onChange={(evento) => setContrasena(evento.target.value)} />
                <h4 style={{ color: "black" }}>Tipo de Usuario</h4>
                <select onChange={(e) => setAdmin(e.target.value)}>
                    <option value="">Seleccione un rol</option>
                    <option value="admin">Admin</option>
                    <option value="cliente">Cliente</option>
                </select>

                <button onClick={validarInicio}>{Inicio}</button>
            </div>

        </div>
    )
}

export default IniciarSesion
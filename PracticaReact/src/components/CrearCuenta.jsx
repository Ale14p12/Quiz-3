import { useState } from 'react'
import '../styles/CrearCuenta.css'
import Servicios from '../services/Servicios'
import { useNavigate } from "react-router-dom"



function CrearCuenta() {
    const [Nombre, setNombre] = useState("")
    const [CorreoElectronico, setCorreoElectronico] = useState("")
    const [Contrasena, setContrasena] = useState("")
    const [Admin, setAdmin] = useState("")
    const navigate = useNavigate()



    async function RegistroUsuarios() {

        if (Nombre === "" || CorreoElectronico === "" || Contrasena === "" || Admin === "") {


            alert("Debe llenar todos los campos");
            return;


        } else {
            alert("Registro exitoso ")
            navigate("/Iniciar")
        }



        const objUsuarios = {
            nombre: Nombre,
            email: CorreoElectronico,
            contraseña: Contrasena,
            rol: Admin

        }
        const UsuarioAlmacenado = await Servicios.postUsuarios(objUsuarios);
        console.log(UsuarioAlmacenado);
    }




    return (
        <div style={{ color: "black" }}>

            <h2 style={{ color: "black" }}>Crear Cuenta</h2>
            <div>
                <h4 style={{ color: "black" }}>Nombre</h4>
                <input type="text" value={Nombre} onChange={(evento) => setNombre(evento.target.value)} />
                <h4 style={{ color: "black" }}>Correo electronico</h4>
                <input type="email" value={CorreoElectronico} onChange={(evento) => setCorreoElectronico(evento.target.value)} />
                <h4 style={{ color: "black" }}>Contraseña</h4>
                <input type="password" value={Contrasena} onChange={(evento) => setContrasena(evento.target.value)} />
                <h4 style={{ color: "black" }}>Tipo de Usuario</h4>
                <select onChange={(e) => setAdmin(e.target.value)}>
                    <option value="" >Seleccione un rol</option>
                    <option value="admin" >Admin</option>
                    <option value="cliente">Cliente</option>
                </select>

                <button onClick={RegistroUsuarios}>Crear Cuenta</button>



            </div>




        </div>



    )
}

export default CrearCuenta
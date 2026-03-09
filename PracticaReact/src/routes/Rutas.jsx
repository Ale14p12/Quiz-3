import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Inicio from '../Pages/inicio'
import Iniciar from '../Pages/Iniciar'
import Cuenta from '../Pages/Cuenta'
import AdminPaguina from '../Pages/Adminpaguina'
import ClientePaguina from '../Pages/ClientePaguina'






const Rutas = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Inicio />}></Route>
                
                 <Route path="/Iniciar" element={<Iniciar />}></Route>
                
                 <Route path="/Cuenta" element={<Cuenta />}></Route>

                  <Route path="/Cliente" element={<ClientePaguina />}></Route>

                  <Route path="/Admin" element={< AdminPaguina/>}></Route>

            </Routes>
        </Router>






    )
}

export default Rutas
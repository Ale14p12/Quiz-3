// GET USUARIOS funcion que consulta al endpoint a traves de un fetch,conuslta al API al Endpoint


async function getUsuarios() {

    try {

        const respuestaServidor = await fetch("http://localhost:1212/Usuarios")
      
        
        const datosUsuarios= await respuestaServidor.json();
   
        
        return datosUsuarios;
        
    } catch (error) {
        
        console.error("Error al obtener los Usuarios", error);
    }


}



//

//POST USUARIOS AQUI S EVA A CREAR LA FUNCION PARA GUARDAR UN NUEVO USUARIO


async function postUsuarios(Usuario){

       try {

        const respuesta = await fetch("http://localhost:1212/Usuarios",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(Usuario)

        })

        const datosUsuarios= await respuesta.json();

        return datosUsuarios;
        
    } catch (error) {
        
        console.error("Error al obtener los producto", error);
    }



}




//PUT


async function putUsuarios(usuario,id){

       try {

        const respuesta = await fetch("http://localhost:1212/Usuarios/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(usuario)

        })

        const datosUsuarios= await respuesta.json();

        return datosUsuarios;
        
    } catch (error) {
        
        console.error("Error al actualizar los cambios", error);
    }
}



//DELETE



async function deleteUsuarios(id){

       try {

        const respuesta = await fetch("http://localhost:1212/Usuarios/"+id,{
            method:"DELETE",
        })

        const datosUsuarios= await respuesta.json();

        return datosUsuarios;
        
    } catch (error) {
        
        console.error("Error al Eliminar el registro", error);
    }
}


export default {postUsuarios,getUsuarios,putUsuarios,deleteUsuarios}
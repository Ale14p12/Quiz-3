// GET USUARIOS funcion que consulta al endpoint a traves de un fetch,conuslta al API al Endpoint


async function getProductos() {
    try {
        const respuestaServidor = await fetch("http://localhost:1212/Productos")
        if (!respuestaServidor.ok) throw new Error("Error fetching products");
        const datosProductos = await respuestaServidor.json();
        return datosProductos;
    } catch (error) {
        console.error("Error en getProductos:", error);
        return null;
    }
}

async function postProductos(Productos) {
    try {
        const respuesta = await fetch("http://localhost:1212/Productos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Productos)
        })
        if (!respuesta.ok) throw new Error("Error creating product");
        return await respuesta.json();
    } catch (error) {
        console.error("Error en postProductos:", error);
        return null;
    }
}

async function putProductos(Productos, id) {
    try {
        const respuesta = await fetch("http://localhost:1212/Productos/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Productos)
        })
        if (!respuesta.ok) throw new Error("Error updating product (PUT)");
        return await respuesta.json();
    } catch (error) {
        console.error("Error en putProductos:", error);
        return null;
    }
}

async function deleteProductos(id) {
    try {
        const respuesta = await fetch("http://localhost:1212/Productos/" + id, {
            method: "DELETE",
        })
        if (!respuesta.ok) throw new Error("Error deleting product");
        return await respuesta.json();
    } catch (error) {
        console.error("Error en deleteProductos:", error);
        return null;
    }
}

async function patchProductos(Productos, id) {
    try {
        console.log("Haciendo PATCH a ID:", id, "con datos:", Productos);
        const respuesta = await fetch("http://localhost:1212/Productos/" + id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Productos)
        })
        if (!respuesta.ok) {
            const errorText = await respuesta.text();
            throw new Error(`Error en PATCH: ${respuesta.status} - ${errorText}`);
        }
        return await respuesta.json();
    } catch (error) {
        console.error("Error detallado en patchProductos:", error);
        return null;
    }
}

export default { postProductos, getProductos, putProductos, deleteProductos, patchProductos }
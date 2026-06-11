import { API_CATEGORIAS, USUARIO_ID } from "../constants/api"

// Obtiene todas las categorias del usuario configurado.
export async function obtenerCategorias() {
  const respuesta = await fetch(`${API_CATEGORIAS}?usuario_id=${USUARIO_ID}`)

  if (!respuesta.ok) {
    throw new Error("Error al obtener las categorías")
  }

  const data = await respuesta.json()
  return Array.isArray(data.data) ? data.data : []
}

// Crea una categoria nueva en la API.
export async function crearCategoria(categoria) {
  const nombre = typeof categoria === "string" ? categoria : categoria.nombre
  const imagen = typeof categoria === "string" ? "" : categoria.imagen

  const respuesta = await fetch(API_CATEGORIAS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario_id: USUARIO_ID,
      nombre,
      imagen
    }),
  })

  if (!respuesta.ok) {
    throw new Error("Error al crear la categoría")
  }

  const data = await respuesta.json()
  return data.data || {}
}

// Modifica una categoria existente en la API.
export async function modificarCategoria(idCategoria, categoria) {
  const respuesta = await fetch(`${API_CATEGORIAS}${idCategoria}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario_id: USUARIO_ID,
      nombre: categoria.nombre,
      orden: categoria.orden,
      imagen: categoria.imagen
    }),
  })

  if (!respuesta.ok) {
    throw new Error("Error al modificar la categoría")
  }

  const data = await respuesta.json()
  return data.data || {}
}

// Elimina una categoria existente en la API.
export async function eliminarCategoria(idCategoria) {
  const respuesta = await fetch(`${API_CATEGORIAS}${idCategoria}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario_id: USUARIO_ID,
    }),
  })

  if (!respuesta.ok) {
    throw new Error("Error al eliminar la categoría")
  }

  return true
}

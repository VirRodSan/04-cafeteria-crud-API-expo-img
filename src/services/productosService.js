import { API_PRODUCTOS, USUARIO_ID } from "../constants/api"

// Obtiene los productos asociados a una categoria.
export async function obtenerProductosPorCategoria(idCategoria) {
  const respuesta = await fetch(
    `${API_PRODUCTOS}${idCategoria}?usuario_id=${USUARIO_ID}`
  )

  if (!respuesta.ok) {
    throw new Error("Error al obtener los productos")
  }

  const data = await respuesta.json()
  return Array.isArray(data.data) ? data.data : []
}

// Crea un producto nuevo dentro de una categoria.
export async function crearProducto(idCategoria, producto) {
  const respuesta = await fetch(`${API_PRODUCTOS}${idCategoria}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario_id: USUARIO_ID,
      nombre: producto.nombre,
      precio: producto.precio,
      orden: producto.orden,
    }),
  })

  if (!respuesta.ok) {
    throw new Error("Error al crear el producto")
  }

  const data = await respuesta.json()
  return data.data || {}
}

// Modifica un producto existente en la API.
export async function modificarProducto(idProducto, producto) {
  const respuesta = await fetch(`${API_PRODUCTOS}${idProducto}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario_id: USUARIO_ID,
      nombre: producto.nombre,
      precio: producto.precio,
      orden: producto.orden,
    }),
  })

  if (!respuesta.ok) {
    throw new Error("Error al modificar el producto")
  }

  const data = await respuesta.json()
  return data.data || {}
}

// Elimina un producto existente en la API.
export async function eliminarProducto(idProducto) {
  const respuesta = await fetch(`${API_PRODUCTOS}${idProducto}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      usuario_id: USUARIO_ID,
    }),
  })

  if (!respuesta.ok) {
    throw new Error("Error al eliminar el producto")
  }

  return true
}

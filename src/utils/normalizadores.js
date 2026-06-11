// Devuelve el identificador de una categoria aunque la API cambie el nombre del campo.
export const obtenerIdCategoria = (categoria = {}) =>
  categoria.id ??
  categoria.id_categoria ??
  categoria.categoria_id ??
  categoria.idCategoria

// Devuelve el nombre de una categoria usando los nombres de campo aceptados.
export const obtenerNombreCategoria = (categoria = {}) =>
  categoria.nombre ?? categoria.nameCategoria ?? ""

// Devuelve la imagen de una categoria usando los nombres de campo aceptados.
export const obtenerImagenCategoria = (categoria = {}) =>
  categoria.imagen ??
  categoria.imagen_url ??
  categoria.image ??
  categoria.foto ??
  ""

// Devuelve el identificador de un producto aunque la API cambie el nombre del campo.
export const obtenerIdProducto = (producto = {}) =>
  producto.id ??
  producto.id_producto ??
  producto.producto_id ??
  producto.idProduct

// Devuelve el nombre de un producto usando los nombres de campo aceptados.
export const obtenerNombreProducto = (producto = {}) =>
  producto.nombre ?? producto.name ?? ""

// Devuelve el precio de un producto usando los nombres de campo aceptados.
export const obtenerPrecioProducto = (producto = {}) =>
  producto.precio ?? producto.price ?? ""

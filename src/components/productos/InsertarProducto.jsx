import { useState } from "react"
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"
import { crearProducto } from "../../services/productosService"
import { USUARIO_ID } from "../../constants/api"
import { globalStyles } from "../../styles/globalStyles"

// Formulario para crear un producto dentro de una categoria. Solo se muestra en modo edicion.
export default function InsertarProducto({
  idCategoria,
  ordenProducto,
  setProductos,
  onProductoInsertado,
}) {
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    precio: "",
  })
  const [guardando, setGuardando] = useState(false)

  // Crea el producto en la API y lo anade al estado local de la categoria.
  async function incluirProducto() {
    const nombre = nuevoProducto.nombre.trim()
    const precio = parseFloat(String(nuevoProducto.precio).replace(",", "."))

    if (!nombre || isNaN(precio) || precio <= 0 || guardando) return

    try {
      setGuardando(true)

      const datosProducto = await crearProducto(idCategoria, {
        nombre,
        precio,
        orden: ordenProducto,
      })

      const producto = {
        id:
          datosProducto.id ??
          datosProducto.id_producto ??
          datosProducto.producto_id ??
          datosProducto.idProduct ??
          Date.now(),
        nombre: datosProducto.nombre ?? datosProducto.name ?? nombre,
        precio: datosProducto.precio ?? datosProducto.price ?? precio,
        usuario_id: datosProducto.usuario_id ?? USUARIO_ID,
        categoria_id: datosProducto.categoria_id ?? idCategoria,
        orden: datosProducto.orden ?? ordenProducto,
      }

      setProductos((productosActuales) => [...productosActuales, producto])
      setNuevoProducto({ nombre: "", precio: "" })

      if (onProductoInsertado) {
        onProductoInsertado()
      }
    } catch (error) {
      console.log("Error al insertar producto:", error)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <View style={styles.formulario}>
      <TextInput
        style={globalStyles.input}
        placeholder="Producto..."
        placeholderTextColor="#777"
        value={nuevoProducto.nombre}
        onChangeText={(texto) =>
          setNuevoProducto((productoActual) => ({
            ...productoActual,
            nombre: texto,
          }))
        }
      />

      <TextInput
        style={globalStyles.input}
        placeholder="Precio"
        placeholderTextColor="#777"
        keyboardType="decimal-pad"
        value={nuevoProducto.precio}
        onChangeText={(texto) =>
          setNuevoProducto((productoActual) => ({
            ...productoActual,
            precio: texto,
          }))
        }
      />

      <Pressable
        style={globalStyles.boton}
        onPress={incluirProducto}
        disabled={guardando}
      >
        <Text style={globalStyles.textoBoton}>
          {guardando ? "Guardando..." : "Añadir producto"}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: {
    marginTop: 10,
    marginBottom: 10,
    gap: 8,
  },
})

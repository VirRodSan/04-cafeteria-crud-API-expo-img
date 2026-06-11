import { useState } from "react"
import { View, Text, Pressable, StyleSheet } from "react-native"
import { Feather } from "@expo/vector-icons"
import { colors } from "../../styles/colors"
import { eliminarProducto } from "../../services/productosService"
import {
  obtenerIdProducto,
  obtenerNombreProducto,
  obtenerPrecioProducto,
} from "../../utils/normalizadores"
import ModificarProducto from "./ModificarProducto"

// Muestra un producto de la carta y, en modo edicion, sus acciones de modificar/eliminar.
export default function Producto({ producto, setProductos, modoEdicion }) {
  const [mostrarModificarProducto, setMostrarModificarProducto] =
    useState(false)

  const [eliminandoProducto, setEliminandoProducto] = useState(false)

  const idProducto = obtenerIdProducto(producto)
  const nombreProducto = obtenerNombreProducto(producto)
  const precioProducto = obtenerPrecioProducto(producto)

  // Elimina el producto en la API y lo quita del estado local.
  async function borrarProducto() {
    if (!idProducto || eliminandoProducto) return

    try {
      setEliminandoProducto(true)

      await eliminarProducto(idProducto)

      setProductos((productosActuales) =>
        productosActuales.filter(
          (prod) => obtenerIdProducto(prod) !== idProducto
        )
      )
    } catch (error) {
      console.log("Error al eliminar producto:", error)
    } finally {
      setEliminandoProducto(false)
    }
  }

  return (
    <View style={styles.producto}>
      <View style={styles.filaProducto}>
        <Text style={styles.nombreProducto}>{nombreProducto}</Text>

        <Text style={styles.precioProducto}>
          {Number(precioProducto).toFixed(2)} €
        </Text>

        {modoEdicion && (
          <View style={styles.acciones}>
            <Pressable
              style={styles.botonIcono}
              onPress={() =>
                setMostrarModificarProducto(!mostrarModificarProducto)
              }
            >
              <Feather name="edit-2" size={18} color={colors.texto} />
            </Pressable>

            <Pressable
              style={styles.botonIcono}
              onPress={borrarProducto}
              disabled={eliminandoProducto}
            >
              <Feather name="trash-2" size={18} color={colors.texto} />
            </Pressable>
          </View>
        )}
      </View>

      {modoEdicion && mostrarModificarProducto && (
        <ModificarProducto
          producto={producto}
          setProductos={setProductos}
          onProductoModificado={() => setMostrarModificarProducto(false)}
          onCancelar={() => setMostrarModificarProducto(false)}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  producto: {
    marginTop: 8,
  },

  filaProducto: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  nombreProducto: {
    flex: 1,
    fontSize: 16,
    color: colors.texto,
  },

  precioProducto: {
    fontSize: 16,
    color: colors.texto,
    fontWeight: "600",
  },

  acciones: {
    flexDirection: "row",
    gap: 6,
  },

  botonIcono: {
    padding: 6,
  },
})

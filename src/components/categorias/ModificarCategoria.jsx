import { useState } from "react"
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"
import { modificarCategoria } from "../../services/categoriasService"
import { globalStyles } from "../../styles/globalStyles"
import {
  obtenerIdCategoria,
  obtenerNombreCategoria,
  obtenerImagenCategoria,
} from "../../utils/normalizadores"
import SelectorImagenCategoria from "./SelectorImagenCategoria"

// Formulario para editar una categoria existente. Solo se muestra en modo edicion.
export default function ModificarCategoria({
  categoria,
  setCategorias,
  onCategoriaModificada,
  onCancelar,
}) {
  const idCategoria = obtenerIdCategoria(categoria)
  const [nombreCategoria, setNombreCategoria] = useState(
    obtenerNombreCategoria(categoria)
  )
  const [imagenCategoria, setImagenCategoria] = useState(
    obtenerImagenCategoria(categoria)
  )
  const [guardando, setGuardando] = useState(false)

  // Guarda los cambios en la API y actualiza la categoria correspondiente en el estado local.
  async function guardarCambios() {
    const nombre = nombreCategoria.trim()

    if (!nombre || guardando) return

    try {
      setGuardando(true)

      const datosCategoria = await modificarCategoria(idCategoria, {
        nombre,
        orden: categoria.orden,
        imagen: imagenCategoria
      })

      setCategorias((categoriasActuales) =>
        categoriasActuales.map((cat) =>
          obtenerIdCategoria(cat) === idCategoria
            ? {
                ...cat,
                id: obtenerIdCategoria(datosCategoria) ?? idCategoria,
                nombre:
                  obtenerNombreCategoria(datosCategoria) || nombre,
                imagen: obtenerImagenCategoria(datosCategoria) || imagenCategoria,
                orden: datosCategoria.orden ?? cat.orden
              }
            : cat
        )
      )

      if (onCategoriaModificada) {
        onCategoriaModificada()
      }
    } catch (error) {
      console.log("Error al modificar categoría:", error)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <View style={styles.formulario}>
      <TextInput
        style={globalStyles.input}
        value={nombreCategoria}
        onChangeText={setNombreCategoria}
        placeholder="Nombre de categoría"
        placeholderTextColor="#777"
      />
      <SelectorImagenCategoria
        imagen={imagenCategoria}
        onCambiarImagen={setImagenCategoria}
      />
      <View style={styles.botones}>
        <Pressable
          style={globalStyles.boton}
          onPress={guardarCambios}
          disabled={guardando}
        >
          <Text style={globalStyles.textoBoton}>
            {guardando ? "Guardando..." : "Guardar"}
          </Text>
        </Pressable>

        <Pressable style={globalStyles.boton} onPress={onCancelar}>
          <Text style={globalStyles.textoBoton}>Cancelar</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: {
    marginTop: 10,
    gap: 8,
  },

  botones: {
    flexDirection: "row",
    gap: 8,
  },
})

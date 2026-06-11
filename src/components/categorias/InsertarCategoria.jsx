import { useState } from "react"
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"
import { crearCategoria } from "../../services/categoriasService"
import { USUARIO_ID } from "../../constants/api"
import { globalStyles } from "../../styles/globalStyles"
import SelectorImagenCategoria from "./SelectorImagenCategoria"

// Formulario para crear una categoria nueva. Solo se muestra en modo edicion.
export default function InsertarCategoria({ setCategorias }) {
  const [nuevaCategoria, setNuevaCategoria] = useState("")
  const [imagenCategoria, setImagenCategoria] = useState("")
  const [guardando, setGuardando] = useState(false)

  // Crea la categoria en la API y la anade al estado local.
  async function incluirCategoria() {
    const nombre = nuevaCategoria.trim()

    if (!nombre || guardando) return

    try {
      setGuardando(true)

      const datosCategoria = await crearCategoria({
        nombre,
        imagen: imagenCategoria
      })

      const categoria = {
        id:
          datosCategoria.id ??
          datosCategoria.id_categoria ??
          datosCategoria.categoria_id ??
          datosCategoria.idCategoria ??
          Date.now(),
        nombre: datosCategoria.nombre ?? datosCategoria.nameCategoria ?? nombre,
        imagen: datosCategoria.imagen ?? imagenCategoria,
        usuario_id: datosCategoria.usuario_id ?? USUARIO_ID,
        orden: datosCategoria.orden,
      }

      setCategorias((categoriasActuales) => [...categoriasActuales, categoria])
      setNuevaCategoria("")
      setImagenCategoria("")
    } catch (error) {
      console.log("Error al insertar categoría:", error)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <View style={styles.formulario}>
      <TextInput
        style={globalStyles.input}
        placeholder="Categoría..."
        placeholderTextColor="#777"
        value={nuevaCategoria}
        onChangeText={setNuevaCategoria}
      />

      <SelectorImagenCategoria
        imagen={imagenCategoria}
        onCambiarImagen={setImagenCategoria}
      />

      <Pressable
        style={globalStyles.boton}
        onPress={incluirCategoria}
        disabled={guardando}
      >
        <Text style={globalStyles.textoBoton}>
          {guardando ? "Guardando..." : "Añadir categoría"}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  formulario: {
    width: "100%",
    marginTop: 12,
    gap: 8,
  },
})

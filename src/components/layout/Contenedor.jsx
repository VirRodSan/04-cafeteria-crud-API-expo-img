import { useEffect, useState } from "react"
import { View, Text, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"
import { globalStyles } from "../../styles/globalStyles"
import { obtenerCategorias } from "../../services/categoriasService"
import Header from "./Header"
import Spacer from "./Spacer"
import Footer from "./Footer"
import Body from "./Body"

// Componente principal de la carta: carga categorias y controla el modo edicion.
export default function Contenedor() {
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [modoEdicion, setModoEdicion] = useState(false)

  useEffect(() => {
    // Carga inicial de categorias desde la API.
    async function cargarCategorias() {
      try {
        const categoriasApi = await obtenerCategorias()
        setCategorias(categoriasApi)
      } catch (error) {
        console.log("Error al cargar categorías:", error)
        setError("No se pudieron cargar las categorías")
      } finally {
        setCargando(false)
      }
    }

    cargarCategorias()
  }, [])

  return (
    <View style={styles.contenedor}>
      {cargando && <Text style={globalStyles.mensaje}>Cargando carta...</Text>}

      {error && <Text style={globalStyles.error}>{error}</Text>}

      {!cargando && !error && (
        <>
          <Header
            modoEdicion={modoEdicion}
            onCambiarModo={() => setModoEdicion(!modoEdicion)}
            setCategorias={setCategorias}
          />
          <Spacer />

          <Body
            categorias={categorias}
            setCategorias={setCategorias}
            modoEdicion={modoEdicion}
          />

          <Spacer />

          <Footer />
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: colors.papel,
    padding: 18,
    borderRadius: 4,
    width: "100%",
  },
})

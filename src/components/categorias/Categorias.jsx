import { useEffect, useState } from "react"
import { Image, View, Text, StyleSheet, Pressable } from "react-native"
import { Feather } from "@expo/vector-icons"
import { colors } from "../../styles/colors"
import { eliminarCategoria } from "../../services/categoriasService"
import { obtenerProductosPorCategoria } from "../../services/productosService"
import { obtenerIdCategoria, obtenerIdProducto } from "../../utils/normalizadores"
import Producto from "../productos/Producto"
import InsertarProducto from "../productos/InsertarProducto"
import ModificarCategoria from "./ModificarCategoria"

// Renderiza una categoria concreta, sus productos y sus acciones CRUD en modo edicion.
export default function Categorias({
  idCategoria,
  nameCategoria,
  imagenCategoria,
  ordenCategoria,
  setCategorias,
  modoEdicion,
}) {
  const [productos, setProductos] = useState([])
  const [cargandoProductos, setCargandoProductos] = useState(true)
  const [errorProductos, setErrorProductos] = useState(null)
  const [mostrarModificarCategoria, setMostrarModificarCategoria] =
    useState(false)
  const [mostrarInsertarProducto, setMostrarInsertarProducto] = useState(false)
  const [eliminandoCategoria, setEliminandoCategoria] = useState(false)

  useEffect(() => {
    // Cada categoria carga sus propios productos al montarse o al cambiar su id.
    async function cargarProductos() {
      try {
        const productosApi = await obtenerProductosPorCategoria(idCategoria)
        setProductos(productosApi)
      } catch (error) {
        console.log("Error al cargar productos:", error)
        setErrorProductos("No se pudieron cargar los productos")
      } finally {
        setCargandoProductos(false)
      }
    }

    cargarProductos()
  }, [idCategoria])

  const categoriaActual = {
    id: idCategoria,
    nombre: nameCategoria,
    imagen: imagenCategoria,
    orden: ordenCategoria,
  }

  // Elimina la categoria en la API y la quita del estado local.
  async function borrarCategoria() {
    if (!idCategoria || eliminandoCategoria) return

    try {
      setEliminandoCategoria(true)

      await eliminarCategoria(idCategoria)

      setCategorias((categoriasActuales) =>
        categoriasActuales.filter(
          (cat) => obtenerIdCategoria(cat) !== idCategoria
        )
      )
    } catch (error) {
      console.log("Error al eliminar categoría:", error)
    } finally {
      setEliminandoCategoria(false)
    }
  }

  return (
    <View style={styles.categoria}>
      {imagenCategoria ? (
        <Image source={{ uri: imagenCategoria }} style={styles.imagenCategoria} />
      ) : null}
      <View style={styles.cabeceraCategoria}>
        <Text style={styles.tituloCategoria}>{nameCategoria}</Text>
        {modoEdicion && (
          <View style={styles.acciones}>
            <Pressable
              style={styles.botonIcono}
              onPress={borrarCategoria}
              disabled={eliminandoCategoria}
            >
              <Feather name="trash-2" size={20} color={colors.texto} />
            </Pressable>

            <Pressable
              style={styles.botonIcono}
              onPress={() =>
                setMostrarModificarCategoria(!mostrarModificarCategoria)
              }
            >
              <Feather name="edit-2" size={20} color={colors.texto} />
            </Pressable>

            <Pressable
              style={styles.botonIcono}
              onPress={() =>
                setMostrarInsertarProducto(!mostrarInsertarProducto)
              }
            >
              <Feather name="plus" size={20} color={colors.texto} />
            </Pressable>
          </View>
        )}
      </View>

      {modoEdicion && mostrarModificarCategoria && (
        <ModificarCategoria
          categoria={categoriaActual}
          setCategorias={setCategorias}
          onCategoriaModificada={() => setMostrarModificarCategoria(false)}
          onCancelar={() => setMostrarModificarCategoria(false)}
        />
      )}

      {modoEdicion && mostrarInsertarProducto && (
        <InsertarProducto
          idCategoria={idCategoria}
          ordenProducto={productos.length + 1}
          setProductos={setProductos}
          onProductoInsertado={() => setMostrarInsertarProducto(false)}
        />
      )}

      {cargandoProductos && (
        <Text style={styles.mensajeProductos}>Cargando productos...</Text>
      )}

      {errorProductos && (
        <Text style={styles.errorProductos}>{errorProductos}</Text>
      )}

      {!cargandoProductos &&
        !errorProductos &&
        productos.map((producto, index) => (
          <Producto
            key={obtenerIdProducto(producto) ?? `producto-${index}`}
            producto={producto}
            setProductos={setProductos}
            modoEdicion={modoEdicion}
          />
        ))}
    </View>
  )
}

const styles = StyleSheet.create({
  categoria: {
    marginBottom: 20,
  },

  imagenCategoria: {
    width: "100%",
    height: 140,
    borderRadius: 8,
    marginBottom: 8,
  },

  cabeceraCategoria: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  tituloCategoria: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.texto,
    flex: 1,
  },

  acciones: {
    flexDirection: "row",
    gap: 8,
  },

  botonIcono: {
    padding: 6,
  },

  mensajeProductos: {
    color: colors.texto,
    textAlign: "center",
    fontSize: 14,
  },

  errorProductos: {
    color: colors.error,
    textAlign: "center",
    fontSize: 14,
  },
})

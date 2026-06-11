import { View, StyleSheet } from "react-native"
import Categorias from "../categorias/Categorias"
import {
  obtenerIdCategoria,
  obtenerNombreCategoria,
  obtenerImagenCategoria,
} from "../../utils/normalizadores"

// Cuerpo de la carta: recorre las categorias y renderiza cada bloque de productos.
export default function Body({ categorias, setCategorias, modoEdicion }) {
  return (
    
    <View style={styles.body}>
      {categorias.map((categoria, index) => {
        const idCategoria = obtenerIdCategoria(categoria)

        return (
          <Categorias
            key={idCategoria ?? `categoria-${index}`}
            idCategoria={idCategoria}
            nameCategoria={obtenerNombreCategoria(categoria)}
            imagenCategoria={obtenerImagenCategoria(categoria)}
            ordenCategoria={categoria.orden}
            setCategorias={setCategorias}
            modoEdicion={modoEdicion}
          />
          
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  body: {
    gap: 8,
  },
})

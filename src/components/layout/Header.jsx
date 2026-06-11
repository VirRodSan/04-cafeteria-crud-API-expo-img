import { View, Text, StyleSheet, Pressable } from "react-native"
import { colors } from "../../styles/colors"
import InsertarCategoria from "../categorias/InsertarCategoria"

// Cabecera de la carta: muestra el titulo y permite alternar entre carta y edicion.
export default function Header({ setCategorias, modoEdicion, onCambiarModo }) {
  return (
    <View style={styles.header}>
      <Text style={styles.titulo}>CAMPER CAFE</Text>
      <Text style={styles.subtitulo}>Est. 2020</Text>
        <Pressable style={styles.boton} onPress={onCambiarModo}>
          <Text style={styles.textoBoton}>
            {modoEdicion ? "Ver carta" : "Modificar"}
          </Text>
        </Pressable>
       
      {modoEdicion && <InsertarCategoria setCategorias={setCategorias} />}
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
  },

  titulo: {
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
    color: colors.texto,
  },

  subtitulo: {
    fontSize: 16,
    fontStyle: "italic",
    marginTop: 4,
    color: colors.texto,
  },
  boton: {
    alignSelf: "flex-end",
    marginTop: 12,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  textoBoton: {
    color: "#000000",
    fontWeight: "700",
  },
})

import { StyleSheet } from "react-native"
import { colors } from "./colors"

export const globalStyles = StyleSheet.create({
  input: {
    backgroundColor: colors.textoClaro,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: 4,
    padding: 10,
  },

  boton: {
    backgroundColor: colors.boton,
    padding: 10,
    borderRadius: 4,
    alignItems: "center",
  },

  textoBoton: {
    color: colors.textoClaro,
    fontWeight: "bold",
  },

  mensaje: {
    color: colors.textoClaro,
    textAlign: "center",
    marginTop: 40,
  },

  error: {
    color: colors.error,
    textAlign: "center",
    marginTop: 40,
    fontWeight: "bold",
  },
})
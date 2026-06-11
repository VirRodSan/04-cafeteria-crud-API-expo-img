import { View, Text, Pressable, StyleSheet, Linking } from "react-native"
import { colors } from "../../styles/colors"
import MapaCafeteria from "./MapaCafeteria"

export default function Footer() {
  const abrirWeb = () => {
    Linking.openURL("https://www.freecodecamp.org")
  }

  return (
    <View style={styles.footer}>
      <Pressable onPress={abrirWeb}>
        <Text style={styles.enlace}>Visit our website</Text>
      </Pressable>

      <Text style={styles.direccion}>123 Free Code Camp Drive</Text>
      <MapaCafeteria />
    </View>
  )
}

const styles = StyleSheet.create({
  footer: {
    alignItems: "center",
  },

  enlace: {
    color: colors.texto,
    textDecorationLine: "underline",
    marginBottom: 8,
  },

  direccion: {
    color: colors.texto,
    fontSize: 14,
  },
})
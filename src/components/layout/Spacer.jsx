import { View, StyleSheet } from "react-native"
import { colors } from "../../styles/colors"

export default function Spacer() {
  return <View style={styles.linea} />
}

const styles = StyleSheet.create({
  linea: {
    height: 2,
    backgroundColor: colors.linea,
    marginVertical: 18,
  },
})
import { ScrollView, StyleSheet } from "react-native"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { colors } from "./src/styles/colors"
import Contenedor from "./src/components/layout/Contenedor"

// Componente raiz: solo define el marco seguro, el scroll y delega la app en Contenedor.
export default function App() {
  return (
    <SafeAreaProvider style={styles.provider}>
      <SafeAreaView style={styles.fondo}>
        <ScrollView contentContainerStyle={styles.contenidoScroll}>
          <Contenedor />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  provider: {
    flex: 1,
  },

  fondo: {
    flex: 1,
    backgroundColor: colors.fondo,
  },

  contenidoScroll: {
    flexGrow: 1,
    padding: 18,
    alignItems: "center",
    justifyContent: "flex-start",
  },
})

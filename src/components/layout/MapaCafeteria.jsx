import { View, Text, StyleSheet } from "react-native"
import MapView, { Marker } from "react-native-maps"
import { colors } from "../../styles/colors"

// Ubicacion propuesta para la cafeteria. Cambia estos datos por la ubicacion elegida.
const ubicacionCafeteria = {
  latitude: 28.1407,
  longitude: -15.4319,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
}

export default function MapaCafeteria() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Dónde pondríamos la cafetería</Text>

      <MapView style={styles.mapa} initialRegion={ubicacionCafeteria}>
        <Marker
          coordinate={{
            latitude: ubicacionCafeteria.latitude,
            longitude: ubicacionCafeteria.longitude,
          }}
          title="Camper Cafe"
          description="Ubicación propuesta para la cafetería"
        />
      </MapView>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    width: "100%",
    marginTop: 18,
    gap: 8,
  },

  titulo: {
    color: colors.texto,
    fontWeight: "bold",
    textAlign: "center",
  },

  mapa: {
    width: "100%",
    height: 220,
    borderRadius: 8,
  },
})

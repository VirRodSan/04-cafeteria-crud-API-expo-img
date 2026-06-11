import { useRef, useState } from "react"
import { Image, View, Text, Pressable, StyleSheet } from "react-native"
import * as ImagePicker from "expo-image-picker"
import { CameraView, useCameraPermissions } from "expo-camera"
import { colors } from "../../styles/colors"
import { globalStyles } from "../../styles/globalStyles"

// Permite asignar una imagen a una categoria desde galeria o desde la camara.
export default function SelectorImagenCategoria({ imagen, onCambiarImagen }) {
  const [mostrandoCamara, setMostrandoCamara] = useState(false)
  const [permission, requestPermission] = useCameraPermissions()
  const cameraRef = useRef(null)

  async function seleccionarDesdeGaleria() {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!permiso.granted) {
      alert("Se necesita permiso para acceder a la galería")
      return
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    })

    if (!resultado.canceled) {
      onCambiarImagen(resultado.assets[0].uri)
    }
  }

  async function abrirCamara() {
    if (!permission?.granted) {
      const permiso = await requestPermission()
      if (!permiso.granted) {
        alert("Se necesita permiso para usar la cámara")
        return
      }
    }

    setMostrandoCamara(true)
  }

  async function tomarFoto() {
    if (!cameraRef.current) return

    const foto = await cameraRef.current.takePictureAsync({ quality: 0.8 })
    onCambiarImagen(foto.uri)
    setMostrandoCamara(false)
  }

  if (mostrandoCamara) {
    return (
      <View style={styles.camaraContenedor}>
        <CameraView ref={cameraRef} style={styles.camara} facing="back" />

        <View style={styles.botonesCamara}>
          <Pressable style={globalStyles.boton} onPress={tomarFoto}>
            <Text style={globalStyles.textoBoton}>Tomar foto</Text>
          </Pressable>

          <Pressable
            style={globalStyles.boton}
            onPress={() => setMostrandoCamara(false)}
          >
            <Text style={globalStyles.textoBoton}>Cancelar</Text>
          </Pressable>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.contenedor}>
      {imagen ? (
        <Image source={{ uri: imagen }} style={styles.imagen} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.textoPlaceholder}>Sin imagen</Text>
        </View>
      )}

      <View style={styles.botones}>
        <Pressable style={globalStyles.boton} onPress={seleccionarDesdeGaleria}>
          <Text style={globalStyles.textoBoton}>Galería</Text>
        </Pressable>

        <Pressable style={globalStyles.boton} onPress={abrirCamara}>
          <Text style={globalStyles.textoBoton}>Cámara</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    gap: 8,
  },

  imagen: {
    width: "100%",
    height: 140,
    borderRadius: 8,
  },

  placeholder: {
    height: 90,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.textoClaro,
  },

  textoPlaceholder: {
    color: colors.texto,
  },

  botones: {
    flexDirection: "row",
    gap: 8,
  },

  camaraContenedor: {
    gap: 8,
  },

  camara: {
    width: "100%",
    height: 260,
    borderRadius: 8,
    overflow: "hidden",
  },

  botonesCamara: {
    flexDirection: "row",
    gap: 8,
  },
})
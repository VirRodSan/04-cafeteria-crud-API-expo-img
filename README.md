# 04-cafeteria-crud-API-expo-img

Aplicación móvil desarrollada con **React Native y Expo** para gestionar una carta de cafetería mediante categorías y productos.

El proyecto parte de una aplicación CRUD conectada a una API y se ha ampliado incorporando imágenes en las categorías y una ubicación de cafetería mediante mapa.

---

## Índice

1. [Descripción del proyecto](#descripción-del-proyecto)
2. [Funcionalidades principales](#funcionalidades-principales)
3. [Modificaciones realizadas](#modificaciones-realizadas)
4. [Tecnologías utilizadas](#tecnologías-utilizadas)
5. [Librerías Expo integradas](#librerías-expo-integradas)
6. [Instalación del proyecto](#instalación-del-proyecto)
7. [Ejecución](#ejecución)
8. [Estructura principal](#estructura-principal)
9. [Observaciones importantes](#observaciones-importantes)
10. [Repositorio](#repositorio)
11. [Trabajo futuro](#trabajo-futuro)

---

## Descripción del proyecto

Este proyecto consiste en una aplicación de cafetería en la que se pueden gestionar categorías y productos.

La aplicación permite crear, modificar, eliminar y visualizar categorías y productos asociados a una carta digital.

En esta versión se ha ampliado la funcionalidad para permitir que cada categoría pueda tener una imagen, seleccionada desde la galería del dispositivo o tomada directamente con la cámara. Además, se ha integrado un mapa para mostrar una ubicación propuesta para la cafetería.

---

## Funcionalidades principales

La aplicación permite:

- Consultar las categorías de la cafetería.
- Insertar nuevas categorías.
- Modificar categorías existentes.
- Eliminar categorías.
- Consultar productos asociados a una categoría.
- Insertar productos.
- Modificar productos.
- Eliminar productos.
- Asociar una imagen a una categoría.
- Seleccionar imagen desde la galería.
- Tomar una foto usando la cámara del dispositivo.
- Mostrar una ubicación de la cafetería en un mapa.

---

## Modificaciones realizadas

### 1. Integración de imágenes en categorías

Se ha añadido la posibilidad de incluir una imagen en las categorías.

Para ello se ha creado un componente específico encargado de gestionar la selección de imagen.

La imagen puede obtenerse de dos formas:

- Desde la galería del dispositivo.
- Tomando una fotografía con la cámara.

Esta funcionalidad se ha integrado tanto en la creación como en la modificación de categorías.

Archivos modificados o añadidos:

```text
src/components/categorias/SelectorImagenCategoria.jsx
src/components/categorias/InsertarCategoria.jsx
src/components/categorias/ModificarCategoria.jsx
src/components/categorias/Categorias.jsx
src/services/categoriasService.js
src/utils/normalizadores.js
```

---

### 2. Selección de imagen desde galería

Se ha utilizado la librería `expo-image-picker` para permitir al usuario seleccionar una imagen almacenada en el dispositivo.

La aplicación solicita permisos de acceso a la galería y, si el usuario selecciona una imagen, se guarda su URI para mostrarla en pantalla y enviarla junto con los datos de la categoría.

---

### 3. Captura de imagen con cámara

Se ha utilizado la librería `expo-camera` para permitir la toma de fotografías desde la propia aplicación.

La aplicación solicita permisos de cámara y permite capturar una imagen que posteriormente se asocia a la categoría.

---

### 4. Visualización de imagen en categorías

La lista de categorías se ha adaptado para mostrar la imagen asociada a cada categoría, siempre que exista.

De esta forma, cada categoría puede mostrarse con una representación visual, mejorando la apariencia de la carta y haciendo la aplicación más completa.

---

### 5. Modificación del servicio de categorías

El servicio de categorías se ha actualizado para enviar también el campo `imagen` al crear o modificar una categoría.

Esto permite que la API reciba la información de la imagen junto con el resto de datos de la categoría.

> Importante: para que la imagen se conserve después de cerrar o recargar la aplicación, la API debe aceptar, guardar y devolver el campo `imagen`.

---

### 6. Integración del mapa de la cafetería

Se ha añadido un componente de mapa para mostrar una ubicación propuesta de la cafetería.

Archivo añadido:

```text
src/components/layout/MapaCafeteria.jsx
```

Este componente utiliza `react-native-maps` para mostrar un mapa con un marcador en la ubicación seleccionada.

---

### 7. Integración del mapa en el layout

El mapa se ha incorporado dentro de la estructura visual de la aplicación, concretamente en la zona inferior mediante el componente `Footer`.

Archivos modificados:

```text
src/components/layout/Footer.jsx
src/components/layout/Body.jsx
```

---

## Tecnologías utilizadas

- React Native
- Expo
- JavaScript
- API REST
- Fetch API
- Git
- GitHub

---

## Librerías Expo integradas

Para esta ampliación se han instalado las siguientes librerías:

```bash
npx expo install expo-image-picker expo-camera react-native-maps
```

### expo-image-picker

Permite seleccionar imágenes desde la galería del dispositivo.

Documentación utilizada:

```text
https://docs.expo.dev/tutorial/image-picker/
```

### expo-camera

Permite acceder a la cámara del dispositivo y tomar fotografías.

Documentación utilizada:

```text
https://docs.expo.dev/versions/latest/sdk/camera/
```

### react-native-maps

Permite integrar mapas dentro de una aplicación React Native.

Documentación utilizada:

```text
https://docs.expo.dev/versions/latest/sdk/map-view/
```

---

## Instalación del proyecto

Para recuperar el proyecto desde GitHub:

```bash
git clone https://github.com/VirRodSan/04-cafeteria-crud-API-expo-img.git
```

Entrar en la carpeta del proyecto:

```bash
cd 04-cafeteria-crud-API-expo-img
```

Instalar dependencias:

```bash
npm install
```

Instalar las dependencias específicas de Expo si fuese necesario:

```bash
npx expo install expo-image-picker expo-camera react-native-maps
```

---

## Ejecución

Para iniciar la aplicación:

```bash
npx expo start
```

Después se puede abrir la aplicación:

- En móvil, escaneando el código QR con **Expo Go**.
- En Android Emulator, si está configurado.
- En navegador web, pulsando `w`.

---

## Estructura principal

```text
src/
├── components/
│   ├── categorias/
│   │   ├── Categorias.jsx
│   │   ├── InsertarCategoria.jsx
│   │   ├── ModificarCategoria.jsx
│   │   └── SelectorImagenCategoria.jsx
│   ├── layout/
│   │   ├── Body.jsx
│   │   ├── Contenedor.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── MapaCafeteria.jsx
│   └── productos/
│       ├── InsertarProducto.jsx
│       ├── ModificarProducto.jsx
│       └── Producto.jsx
├── services/
│   ├── categoriasService.js
│   └── productosService.js
├── styles/
│   ├── colors.js
│   └── globalStyles.js
└── utils/
    └── normalizadores.js
```

---

## Observaciones importantes

La aplicación funciona correctamente en móvil mediante Expo Go.

Durante las pruebas en web se ha detectado que `react-native-maps` puede provocar un error de compatibilidad con Metro, ya que importa módulos nativos internos de React Native que no están soportados en navegador.

Error detectado:

```text
Importing native-only module "react-native/Libraries/Utilities/codegenNativeCommands" on web
```

Por este motivo, en esta versión se mantiene la integración del mapa orientada principalmente a móvil, que es el objetivo principal del uso de Expo y React Native.

Una posible solución futura sería separar el componente de mapa en dos versiones:

```text
MapaCafeteria.jsx
MapaCafeteria.web.jsx
```

De esta manera, Expo usaría el mapa nativo en móvil y una alternativa compatible con navegador en web.

---

## Repositorio

Repositorio de GitHub:

```text
https://github.com/VirRodSan/04-cafeteria-crud-API-expo-img
```

---

## Trabajo futuro

Como posibles mejoras futuras se plantean:

- Adaptar el mapa para que funcione correctamente también en web.
- Guardar las imágenes en el backend de forma persistente.
- Utilizar almacenamiento remoto para imágenes.
- Permitir editar la ubicación de la cafetería desde la interfaz.
- Añadir validaciones más completas en los formularios.
- Mejorar el diseño responsive.
- Añadir una pantalla específica de información de la cafetería con dirección, horario y contacto.

---

## Estado actual

La aplicación incluye:

- CRUD de categorías.
- CRUD de productos.
- Selección de imagen desde galería.
- Captura de imagen con cámara.
- Visualización de imagen asociada a categorías.
- Integración de mapa de ubicación.
- Proyecto subido a GitHub.

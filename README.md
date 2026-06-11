# carta-expo

Aplicacion Expo React Native para mostrar y administrar la carta de una cafeteria.

La app arranca en modo carta normal. Al pulsar **Modificar** se activa el modo edicion, donde aparecen los formularios y botones para crear, modificar y eliminar categorias y productos.

## Requisitos

- Node.js instalado.
- npm instalado.
- Expo Go instalado en el movil si se quiere probar en Android/iOS.
- Conexion a internet para consumir la API remota configurada en `src/constants/api.js`.

## Instalacion

Desde la carpeta del proyecto:

```bash
cd carta-expo
npm install
```

En Windows PowerShell, si `npm` esta bloqueado por la politica de ejecucion, usa:

```bash
npm.cmd install
```

## Ejecucion

### Expo Go

```bash
npm start
```

O en Windows:

```bash
npm.cmd start
```

Despues escanea el QR con Expo Go. El ordenador y el movil deben estar en la misma red.

### Web

```bash
npm run web
```

O en Windows:

```bash
npm.cmd run web
```

Expo abrira la version web en el navegador o mostrara la URL local en consola.

## Scripts disponibles

```bash
npm start
npm run android
npm run ios
npm run web
npm run lint
```

## Configuracion de API

La configuracion esta en:

```text
src/constants/api.js
```

Valores actuales:

- `USUARIO_ID`: usuario usado para filtrar categorias y productos.
- `API_CATEGORIAS`: endpoint de categorias.
- `API_PRODUCTOS`: endpoint de productos.

Si se cambia de API o de usuario, revisa ese archivo.

## Estructura principal

```text
App.jsx
src/
  components/
    layout/
      Contenedor.jsx
      Header.jsx
      Body.jsx
      Footer.jsx
      Spacer.jsx
    categorias/
      Categorias.jsx
      InsertarCategoria.jsx
      ModificarCategoria.jsx
    productos/
      Producto.jsx
      InsertarProducto.jsx
      ModificarProducto.jsx
  constants/
    api.js
  services/
    categoriasService.js
    productosService.js
  styles/
    colors.js
    globalStyles.js
  utils/
    normalizadores.js
```

## Flujo de componentes

- `App.jsx`: mantiene el marco general con `SafeAreaProvider`, `SafeAreaView`, `ScrollView` y `Contenedor`.
- `Contenedor.jsx`: carga categorias, gestiona carga/error y controla `modoEdicion`.
- `Header.jsx`: muestra titulo, subtitulo y boton **Modificar / Ver carta**.
- `Body.jsx`: recorre las categorias y renderiza `Categorias`.
- `Categorias.jsx`: carga productos por categoria y muestra acciones CRUD solo en modo edicion.
- `Producto.jsx`: muestra el producto en la carta y acciones CRUD solo en modo edicion.

## Modo carta y modo edicion

Al abrir la app se muestra la carta normal:

- Sin `TextInput`.
- Sin formularios.
- Sin botones de crear, editar o eliminar.

Al pulsar **Modificar**:

- Aparece el formulario para insertar categorias.
- Aparecen acciones para editar/eliminar categorias.
- Aparece la accion para insertar productos dentro de cada categoria.
- Cada producto muestra acciones para modificar/eliminar.

Al pulsar **Ver carta**, se vuelve a la vista normal.

## Normalizadores

`src/utils/normalizadores.js` centraliza la lectura de IDs, nombres y precios porque la API puede devolver campos con distintos nombres, por ejemplo:

- `id`, `id_categoria`, `categoria_id`, `idCategoria`.
- `id`, `id_producto`, `producto_id`, `idProduct`.
- `nombre`, `name`, `nameCategoria`.
- `precio`, `price`.

Esto evita duplicar comprobaciones en cada componente.

## Verificacion recomendada antes de commit

```bash
npm run lint
```

Despues probar manualmente:

- Expo Go.
- Web.
- Vista inicial sin formularios.
- Boton **Modificar / Ver carta**.
- CRUD de categorias.
- CRUD de productos.

## Notas

- No hay variables de entorno configuradas actualmente.
- La app depende de que la API remota responda correctamente.
- Si Expo no arranca en PowerShell con `npm`, usar `npm.cmd`.

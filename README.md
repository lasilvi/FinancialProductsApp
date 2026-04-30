# FinancialProductsApp

## Descripción

FinancialProductsApp es una aplicación Expo con Expo Router para gestionar productos financieros. El frontend consume una API REST que expone los endpoints de productos en la ruta `/bp/products`.

## Estructura principal

- `App.tsx`: entrada de Expo Router.
- `app/_layout.tsx`: layout raíz de rutas.
- `app/(tabs)/index.tsx`: pantalla principal de lista de productos.
- `app/(tabs)/form.tsx`: formulario de registro de producto.
- `app/(tabs)/form/[id].tsx`: edición de producto existente.
- `app/(tabs)/product/[id].tsx`: vista de detalle de producto.
- `screens/`: componentes de UI para lista, detalle y formulario.
- `services/productService.ts`: cliente API con host dinámico.
- `app.config.js`: configura `extra.apiHost` para el backend.

## Configuración local

1. Instalar dependencias:

```powershell
npm install
```

2. Ejecutar Expo:

```powershell
npx expo start
```

3. Si pruebas desde un dispositivo físico en la misma red Wi-Fi, define la IP de tu máquina local:

```powershell
$Env:API_HOST="192.168.1.45"
npx expo start
```

> Cambia `192.168.1.45` por la IP de tu equipo en la red local.

## Backend / API

La aplicación espera consumir el backend en `http://<host>:3002/bp/products`.

### Endpoints principales

- **GET** `/bp/products`
  - Lista todos los productos.
- **GET** `/bp/products/:id`
  - Obtiene un producto por su ID.
- **POST** `/bp/products`
  - Crea un nuevo producto.
  - Cuerpo esperado: `{ id, name, credit_card, description, logo, date_release, date_revision }`.
- **PUT** `/bp/products/:id`
  - Actualiza un producto existente.
  - Cuerpo esperado: `{ name, credit_card, description, logo, date_release, date_revision }`.
- **DELETE** `/bp/products/:id`
  - Elimina un producto.
- **GET** `/bp/products/verification/:id`
  - Verifica si un ID ya existe.

## Host dinámico

El cliente API usa `app.config.js` para leer `extra.apiHost` desde la variable de entorno `API_HOST`.

- En web, se utiliza `localhost:3002` por defecto cuando la app se abre desde `localhost`.
- Si la app web se abre desde una IP local (`192.168.x.x`), el frontend también usará esa IP.
- En Android emulador, se utiliza `10.0.2.2:3002`.
- En iOS simulador, se utiliza `localhost:3002`.
- En dispositivo real, define `API_HOST` con la IP de tu máquina en la red local.
- No establezcas `API_HOST` en tu terminal si estás ejecutando Expo Web en `localhost`; puede forzar el uso de una IP que no sea accesible desde el navegador.

## Problemas comunes en red local

1. **CORS**: React Native Web ejecutado en navegador necesita que el backend devuelva el header `Access-Control-Allow-Origin`.
   - En desarrollo, una configuración segura es `Access-Control-Allow-Origin: *`.
   - Alternativamente permite específicamente el origen del navegador `http://localhost:8081` o la IP de Expo.

2. **Servidor no expuesto**: Si el backend solo escucha en `127.0.0.1`, no se alcanza desde `192.168.x.x`.
   - Asegúrate de arrancar el backend en `0.0.0.0:3002` para exponerlo en la red local.

3. **Firewall**: Windows puede bloquear el puerto `3002`.
   - Abre el puerto en el firewall o crea una regla entrante para permitir conexiones TCP a `3002`.

4. **IP local correcta**: Usa la IP real de tu equipo en la red Wi-Fi.
   - Ejemplo: `192.168.78.168`

5. **Metro desconectado**: Si Metro falla, reinicia Expo y vuelve a escanear el QR o recarga la app.

## Notas de diseño

- UI enfocada en un estilo corporativo limpio con blanco, grises suaves y azul primario.
- Componente de lista con búsqueda y botón flotante `Agregar`.
- Vista de detalle con información completa y acciones `Editar` / `Eliminar`.
- Formulario con validación visible y mensajes de error cerca de cada campo.
- Modal de confirmación para eliminación.

## Scripts útiles

- `npm start` — inicia Expo.
- `npm run android` — inicia Expo en Android.
- `npm run ios` — inicia Expo en iOS.
- `npm test` — ejecuta pruebas con Jest.

## Recomendaciones

- Asegura que el backend escuche en el puerto `3002`.
- Verifica el firewall de Windows si usas un dispositivo externo.
- Usa `http://localhost:3002/bp/products` para desarrollo en web.


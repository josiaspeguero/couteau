# ToolboxApp

Esta es una aplicación multipropósito construida con Expo y React Native. Incluye varias herramientas como predicción de género y edad, búsqueda de universidades, clima, información de Pokémon y noticias.

## Requisitos Previos

- Node.js instalado.
- Cuenta en Expo (https://expo.dev).
- EAS CLI instalado (`npm install -g eas-cli`).

## Estructura de Carpetas

Asegúrate de tener la siguiente estructura de archivos y carpetas:

```
ToolboxApp/
├── assets/                  <-- ¡IMPORTANTE! Debes colocar tus imágenes aquí
│   ├── icon.png             (1024x1024)
│   ├── splash.png           (1242x2436)
│   ├── adaptive-icon.png    (1024x1024)
│   └── favicon.png          (48x48)
├── src/
│   ├── components/
│   ├── screens/
│   └── services/
├── App.js
├── app.json
├── babel.config.js
├── eas.json
├── package.json
└── README.md
```

**Nota:** Como el proyecto se generó manualmente, la carpeta `assets` puede estar vacía. Debes copiar imágenes PNG con esos nombres en la carpeta `assets` para que la compilación funcione correctamente. Puedes usar cualquier imagen PNG temporalmente.

## Instalación

1.  Abre una terminal en la carpeta del proyecto.
2.  Instala las dependencias:

```bash
npm install
```

## Ejecución en Desarrollo

Para probar la aplicación en tu dispositivo o emulador:

```bash
npx expo start
```

- Escanea el código QR con la app **Expo Go** en tu dispositivo Android/iOS.
- O presiona `a` para abrir en un emulador de Android.

## Generación del APK (Android)

Esta aplicación está configurada para usar **EAS Build** para generar el APK sin necesidad de Android Studio.

### Pasos:

1.  **Login en Expo:**
    Si no te has logueado en tu terminal, ejecuta:
    ```bash
    eas login
    ```
    Ingresa tus credenciales de Expo.

2.  **Configurar el Proyecto (Solo la primera vez):**
    Si el proyecto no está vinculado a tu cuenta de Expo, ejecuta:
    ```bash
    eas build:configure
    ```
    Selecciona `android` cuando te pregunte.

3.  **Generar el APK:**
    Ejecuta el siguiente comando para generar un build con el perfil `preview`:
    ```bash
    eas build -p android --profile preview
    ```

4.  **Descargar:**
    - EAS subirá el código a los servidores de Expo.
    - Espera a que termine el proceso en la nube.
    - Al finalizar, te dará un enlace directo para descargar el archivo `.apk`.
    - Descárgalo e instálalo en tu dispositivo Android.

## APIs Utilizadas

- Genderize.io (Género)
- Agify.io (Edad)
- Hipolabs / Adamix (Universidades)
- Open-Meteo (Clima)
- PokeAPI (Pokémon)
- WordPress API (Noticias)

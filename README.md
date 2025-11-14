# 🎭 Improruleta

Una aplicación divertida para shows de improvisación que permite recopilar respuestas del público y crear ruletas interactivas para usar durante las presentaciones.

## 🚀 Características

- **Formulario interactivo**: Recopila respuestas del público con campos personalizables
- **Ruletas animadas**: Crea ruletas para cada campo del formulario
- **Efectos de celebración**: Modal con confetti y efectos de streamers cuando se obtiene un resultado
- **Base de datos en la nube**: Los datos se guardan en Firebase Firestore
- **Diseño moderno**: UI colorida, minimalista y divertida con animaciones suaves

## 🛠️ Stack Tecnológico

- **React** - Framework de UI
- **Vite** - Build tool y dev server
- **Framer Motion** - Animaciones y efectos
- **React Router** - Navegación entre páginas
- **TailwindCSS** - Estilos y diseño
- **Firebase Firestore** - Base de datos en la nube

## 📦 Instalación

1. Instala las dependencias:
```bash
nvm use v22.17.0
npm install
```

2. Configura Firebase:
   - Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
   - Habilita Firestore Database en modo de prueba
   - Obtén las credenciales de tu proyecto
   - Copia `.env.example` a `.env` y completa las variables de entorno con tus credenciales de Firebase:
     ```
     VITE_FIREBASE_API_KEY=tu_api_key
     VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
     VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
     VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
     VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
     VITE_FIREBASE_APP_ID=tu_app_id
     ```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Construye para producción:
```bash
npm run build
```

## 🎯 Uso

### Formulario
- Completa todos los campos del formulario
- Los datos se guardan automáticamente en Firebase Firestore
- Puedes navegar a la página de ruletas en cualquier momento

### Ruletas
- Cada campo del formulario tiene su propia ruleta
- Haz clic en "¡Girar la Ruleta!" para activar la animación
- El resultado se muestra en un modal con efectos de celebración

## 📝 Campos del Formulario

- **Título**: Título para la improvisación
- **Vínculo para dos personas**: Relación entre dos personajes
- **Profesión**: Profesión del personaje
- **Situación**: Situación o contexto de la escena

## 🚀 Despliegue en Netlify

1. Conecta tu repositorio a Netlify
2. Configura el build command: `npm run build`
3. Configura el publish directory: `dist`
4. Agrega las variables de entorno de Firebase en la configuración de Netlify (Settings > Environment variables)
5. ¡Listo! La app está conectada a Firebase Firestore

## 🎨 Personalización

Puedes modificar los colores y estilos editando:
- `tailwind.config.js` - Configuración de Tailwind
- `src/index.css` - Estilos globales
- Componentes individuales para ajustar animaciones y efectos

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.


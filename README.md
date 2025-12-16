📚 Matemáticas Kids 🎒

Aplicación educativa para niños – Aprendizaje divertido de matemáticas

Matemáticas Kids es una aplicación móvil educativa desarrollada con React Native + Expo, pensada para niños en edad escolar.
Su objetivo es reforzar el aprendizaje de sumas, restas, multiplicaciones y divisiones de forma interactiva, visual y divertida, adaptando automáticamente la dificultad según la edad del niño.

link de descarga de APK:
https://expo.dev/accounts/majin9901/projects/matematicas-kids/builds/e569fe80-0ae7-4c91-ac91-700cefa8e52f

🖼️ Capturas de pantalla
A continuación se muestran algunas vistas actuales de la app:
<p align="center">
  <img src="./src/screenshots/1.jpg" width="250" />
  <img src="./src/screenshots/2.jpg" width="250" />
  <img src="./src/screenshots/3.jpg" width="250" />
  <img src="./src/screenshots/4.jpg" width="250" />
  <img src="./src/screenshots/5.jpg" width="250" />
  <img src="./src/screenshots/6.jpg" width="250" />
  <img src="./src/screenshots/7.jpg" width="250" />
  <img src="./src/screenshots/8.jpg" width="250" />
  <img src="./src/screenshots/9.jpg" width="250" />
  <img src="./src/screenshots/10.jpg" width="250" />
      
</p>

> 💬 Estas imágenes corresponden a la versión actual en desarrollo de **MatematicasKids**.


🎯 Características principales

✅ Operaciones matemáticas:

➕ Sumas

➖ Restas

✖️ Multiplicaciones

➗ Divisiones

🧠 Dificultad automática según edad:

4–6 años → Fácil

7–8 años → Media

9–10 años → Difícil

✍️ Pizarrón interactivo para escribir operaciones

🏆 Sistema de progreso:

Correctas

Incorrectas

Intentos

Precisión

💾 Progreso guardado localmente (funciona sin internet)

🎨 Interfaz colorida y amigable para niños

📱 APK instalable en cualquier dispositivo Android

🛠️ Tecnologías utilizadas

-------React Native

-------Expo

-------Expo Linear Gradient

-------React Navigation

-------AsyncStorage (almacenamiento local)

-------EAS Build (generación del APK)

-------NativeWind / Tailwind (opcional en estilos)

-------JavaScript

🧩 Estructura del proyecto

MatematicasKids/
│
├── apk/
│   └── MatematicasKids.apk        # APK generado
│
├── assets/
│   ├── icon.png                   # Ícono principal de la app
│   ├── adaptive-icon.png          # Ícono adaptativo Android
│   ├── icon2.png                  # Logo personalizado
│   ├── splash-icon.png            # Splash (opcional)
│   └── favicon.png
│
├── components/
│   ├── Chalkboard.js              # Pizarrón interactivo
│   ├── ArcadeButton.js
│   └── FunButton.js
│
├── src/
│   ├── api/
│   │   └── client.js              # API local (AsyncStorage)
│   │
│   ├── context/
│   │   ├── AgeContext.js          # Manejo de edad
│   │   ├── ProgressContext.js     # Progreso del usuario
│   │   ├── SessionContext.js      # Sesión local
│   │   └── ThemeContext.js        # Temas visuales
│   │
│   ├── navigations/
│   │   ├── BottomTabNavigation/
│   │   ├── stacks/
│   │   │   ├── HomeNavigation.js
│   │   │   ├── PracticeNavigation.js
│   │   │   ├── ProgressNavigation.js
│   │   │   └── SettingsNavigation.js
│   │   └── AppNavigation.js
│   │
│   ├── screens/
│   │   ├── Home/
│   │   │   └── HomeScreen.js
│   │   │
│   │   ├── Practice/
│   │   │   ├── PracticeMenuScreen.js
│   │   │   ├── AdditionScreen.js
│   │   │   ├── SubtractionScreen.js
│   │   │   ├── MultiplicationScreen.js
│   │   │   └── DivisionScreen.js
│   │   │
│   │   ├── Progress/
│   │   │   └── ProgressScreen.js
│   │   │
│   │   └── Settings/
│   │       └── SettingsScreen.js
│   │
│   ├── storage/
│   │   └── session.js             # Persistencia local
│   │
│   └── utils/
│       ├── recordAttempt.js
│       └── screens.js
│
├── App.js                         # Entrada principal
├── app.json                       # Configuración Expo
├── eas.json                       # Configuración EAS Build
├── babel.config.js
├── metro.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
├── package-lock.json
├── yarn.lock
└── README.md                      # 📄 ESTE ARCHIVO


👶 Funcionamiento por edad

La dificultad de las operaciones se adapta automáticamente:

Edad	Nivel	Ejemplo
4–6	Fácil	3 + 2
7–8	Medio	25 − 8
9–10	Difícil	72 ÷ 6

Esto permite que cada niño practique de acuerdo a su nivel.

💾 Progreso y almacenamiento

El progreso se guarda localmente en el dispositivo

No requiere conexión a internet

Cada dispositivo guarda su propio progreso

Ideal para uso escolar o familiar

📦 Generar APK (Android)

Para generar el APK se utilizó EAS Build:

----  npx expo prebuild
----  eas build -p android --profile preview

El APK generado puede instalarse directamente en cualquier teléfono Android.

🎨 Ícono y nombre de la app

Ícono personalizado visible:

En el instalador

En el launcher del teléfono

Nombre visible: Matemáticas Kids

Configurado desde app.json

🚀 Estado del proyecto

✅ Aplicación finalizada
✅ APK funcional
✅ Lista para distribución
✅ Lista para uso escolar

👨‍💻 Autor

Desarrollado por [Jesus Majin Santamaria / Majin9901]
Proyecto educativo con fines escolares 🎓

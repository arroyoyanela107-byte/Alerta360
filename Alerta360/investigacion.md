# Investigación Guiada — Alerta 360

**Proyecto:** Alerta 360 — Aplicación móvil de prevención y alerta ante desastres naturales  
**Responsable:** González Arroyo Yanela María  
**Institución:** Instituto Superior Tecnológico Alberto Enriquez · Desarrollo de Software  
**Base:** *Guía de investigación y aprendizaje autónomo: App móvil multiplataforma con React Native y Expo (Expo SDK 58 / React Native 0.88)*

---

## Bloque A: Fundamentos

### 1. ¿Qué problema resuelve el desarrollo multiplataforma para una empresa pequeña o una institución educativa?
El desarrollo multiplataforma permite escribir una sola base de código para ejecutarse tanto en Android como en iOS, evitando mantener dos proyectos independientes (por ejemplo, uno en Kotlin y otro en Swift). Para una institución educativa o una empresa pequeña con presupuesto y equipo reducidos, esto reduce tiempos de desarrollo, costos de mantenimiento y facilita que las actualizaciones lleguen simultáneamente a todos los usuarios sin duplicar esfuerzos.

- **Fuente oficial:** [React Native — Core Concepts](https://reactnative.dev/docs/intro-react-native-components) y [Expo Documentation](https://docs.expo.dev/)

### 2. Compara React Native con Flutter en tres aspectos: lenguaje, comunidad y apps conocidas.

| Aspecto | React Native | Flutter |
| :--- | :--- | :--- |
| **Lenguaje** | JavaScript y TypeScript (aprovecha conocimientos web de HTML/CSS/React). | Dart (lenguaje orientado a objetos creado por Google). |
| **Comunidad** | Ecosistema muy amplio impulsado por Meta y la comunidad React/npm, con miles de paquetes reutilizables y soporte oficial de Expo. | Comunidad grande y en crecimiento mantenida por Google, con paquetes centralizados en pub.dev. |
| **Apps conocidas** | Instagram, Discord, Microsoft (varias apps) y Shopify. | Google Ads, Nubank y Alibaba (Xianyu). |

- **Fuentes oficiales:** [React Native Showcase](https://reactnative.dev/showcase) y [Flutter Showcase](https://flutter.dev/showcase)

### 3. ¿Qué diferencia hay entre usar Expo Go y una *development build*? ¿Cuándo necesitas la segunda?
- **Expo Go** es una aplicación precompilada gratuita disponible en Play Store y App Store que permite ejecutar proyectos de Expo al instante escaneando un código QR durante el desarrollo, usando los módulos nativos ya incluidos en su paquete base.
- Una **development build** es una compilación personalizada de tu propia aplicación (generada localmente o con EAS Build) que incluye un entorno de desarrollo adaptado a las dependencias específicas del proyecto.
- Se necesita una **development build** cuando la aplicación incorpora código nativo personalizado o librerías de terceros que no vienen incluidas en Expo Go (por ejemplo, ciertas configuraciones nativas avanzadas, notificaciones push remotas en versiones recientes del SDK o SDKs propietarios de hardware).

- **Fuente oficial:** [Expo — Development builds vs. Expo Go](https://docs.expo.dev/develop/development-builds/introduction/)

---

## Bloque B: Componentes y Estado

### 4. ¿Qué hacen `View`, `Text`, `Pressable`, `FlatList` e `Image`? Da un ejemplo de uso de cada uno.
- **`View`:** Contenedor fundamental de diseño (equivalente al `<div>` en web) que organiza la estructura mediante Flexbox y se traduce en vistas nativas (`UIView` en iOS / `ViewGroup` en Android). *Ejemplo en Alerta 360:* agrupar la tarjeta de una alerta activa o un panel del botón SOS.
- **`Text`:** Único componente destinado a mostrar texto en pantalla y aplicar estilos tipográficos. *Ejemplo en Alerta 360:* mostrar el título `"Alerta de Inundación"` o las recomendaciones de seguridad.
- **`Pressable`:** Contenedor interactivo que detecta pulsaciones del usuario (`onPress`, estados presionados) con mejor personalización que un botón básico. *Ejemplo en Alerta 360:* el botón rojo **SOS** o el botón verde **"Estoy a salvo"**.
- **`FlatList`:** Lista optimizada que renderiza solo los elementos visibles en pantalla (virtualización), ideal para colecciones dinámicas. *Ejemplo en Alerta 360:* listar el historial de reportes ciudadanos o las guías por desastre.
- **`Image`:** Renderiza imágenes locales o remotas (incluyendo URIs tomadas con la cámara). *Ejemplo en Alerta 360:* mostrar la fotografía capturada en un reporte ciudadano de incidente.

- **Fuente oficial:** [React Native — Core Components and Native Components](https://reactnative.dev/docs/intro-react-native-components)

### 5. Explica `useState` y `useEffect` con un ejemplo de contador.
- **`useState`** permite declarar una variable de estado dentro de un componente funcional; cada vez que se actualiza con su función *setter*, React vuelve a renderizar la interfaz para reflejar el nuevo valor.
- **`useEffect`** permite ejecutar efectos secundarios (como solicitar permisos de GPS, leer almacenamiento local o sincronizar cambios) después del renderizado, controlando cuándo se ejecuta mediante su arreglo de dependencias.

```tsx
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export function ContadorEjemplo() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    console.log(`El contador cambió a: ${contador}`);
  }, [contador]);

  return (
    <View>
      <Text>Alertas revisadas: {contador}</Text>
      <Pressable onPress={() => setContador((prev) => prev + 1)}>
        <Text>Incrementar</Text>
      </Pressable>
    </View>
  );
}
```

- **Fuente oficial:** [React — Aprende React (useState y useEffect)](https://es.react.dev/learn)

### 6. ¿Por qué en React Native se usa `StyleSheet` y Flexbox en lugar de CSS tradicional?
React Native no renderiza un navegador web ni un DOM HTML, sino componentes nativos reales de Android e iOS. Por ello no existe un motor CSS tradicional con hojas externas o selectores en cascada. `StyleSheet.create(...)` define objetos de estilo tipados y validados que se optimizan al comunicarse con la capa nativa, mientras que **Flexbox** (con `flexDirection: 'column'` por defecto en móvil) ofrece un sistema consistente y responsivo para adaptar pantallas de distintos tamaños y densidades.

- **Fuente oficial:** [React Native — Style](https://reactnative.dev/docs/style) y [React Native — Layout with Flexbox](https://reactnative.dev/docs/flexbox)

---

## Bloque C: Funciones del Dispositivo

### 7. ¿Cómo pide permisos una app para usar la cámara y la ubicación? ¿Qué pasa si el usuario los niega?
En Expo, los permisos se declaran primero en `app.json` dentro de `plugins` (explicando al usuario el motivo) y se solicitan en tiempo de ejecución desde la app:
- **Cámara (`expo-camera`):** mediante el hook `useCameraPermissions()`, que entrega el estado `permiso` y la función `pedirPermiso()`.
- **Ubicación (`expo-location`):** mediante `Location.requestForegroundPermissionsAsync()`.

Si el usuario niega un permiso (`!permiso.granted` o `status !== 'granted'`), la app **no puede acceder al hardware** (de lo contrario mostraría error o pantalla vacía). Por buenas prácticas y UX, la app debe mostrar un mensaje claro explicando para qué necesita el permiso, ofrecer un botón para reintentar o ir a **Ajustes** del teléfono (`Linking.openSettings()`) y mantener operativas las funciones que no dependen de ese sensor (en Alerta 360: guías offline, plan familiar y botón SOS).

- **Fuentes oficiales:** [Expo Camera](https://docs.expo.dev/versions/v58.0.0/sdk/camera/) y [Expo Location](https://docs.expo.dev/versions/v58.0.0/sdk/location/)

### 8. ¿Qué es `AsyncStorage` y qué tipo de datos conviene guardar ahí?
`@react-native-async-storage/async-storage` es un sistema de almacenamiento local persistente, asíncrono y basado en pares clave-valor que guarda cadenas de texto en el dispositivo (convirtiendo estructuras a texto con `JSON.stringify` y `JSON.parse`).

Conviene guardar datos ligeros que deban persistir sin conexión a internet: preferencias del usuario, configuraciones, historial local de registros (como los reportes ciudadanos de Alerta 360), contactos de emergencia, plan familiar y la marca de confirmación *"Estoy a salvo"*. No debe usarse para contraseñas sensibles sin cifrar ni grandes volúmenes binarios.

- **Fuente oficial:** [Expo — Using AsyncStorage](https://docs.expo.dev/develop/user-interface/store-data/)

### 9. Lee la página de `expo-camera` y anota los componentes y funciones principales.
En **Expo SDK 58**, `expo-camera` expone principalmente:
- **`CameraView`:** componente visual que muestra la vista previa de la cámara en pantalla (admite propiedades como `facing="back" | "front"` y `ref`).
- **`useCameraPermissions`:** hook de React para consultar y solicitar permisos de cámara al usuario.
- **`takePictureAsync(options)`:** método de la referencia de `CameraView` que captura una fotografía (por ejemplo con `{ quality: 0.5 }`) y devuelve un objeto con su `uri` temporal y dimensiones.
- **Configuración en `app.json`:** plugin `"expo-camera"` con `cameraPermission` para personalizar el texto del cuadro de diálogo del sistema.

- **Fuente oficial:** [Expo Camera API Reference](https://docs.expo.dev/versions/v58.0.0/sdk/camera/)

---

## Bloque D: Publicación

### 10. ¿Qué diferencia hay entre un APK y un AAB?
- **APK (*Android Package*):** archivo instalable directamente en dispositivos Android mediante descarga o transferencia directa (ideal para pruebas internas y entrega académica con `eas build -p android --profile preview`).
- **AAB (*Android App Bundle*):** formato de publicación exigido por Google Play Store; no se instala directamente de forma convencional, sino que Google Play lo usa para generar y distribuir APKs optimizados según la arquitectura y pantalla de cada dispositivo.

- **Fuente oficial:** [Expo — Building APKs for Android](https://docs.expo.dev/build-reference/apk/)

### 11. ¿Qué requisitos y costos tiene publicar en Google Play y en App Store?
- **Google Play Store:** requiere una cuenta de desarrollador en Google Play Console con un **pago único de $25 USD**, cumplir políticas de privacidad/permisos, íconos, capturas de pantalla, clasificación de contenido y subir el paquete en formato **AAB** (además de pruebas cerradas obligatorias para cuentas personales nuevas).
- **Apple App Store:** requiere membresía en el **Apple Developer Program con un costo anual de $99 USD**, certificados de firma de Apple, cumplimiento de las *App Store Review Guidelines*, capturas por tamaño de pantalla y revisión manual de Apple antes de publicar.

- **Fuentes oficiales:** [Expo — Submit to the Google Play Store](https://docs.expo.dev/submit/android/) y [Expo — Submit to the Apple App Store](https://docs.expo.dev/submit/ios/)

### 12. ¿Qué son las actualizaciones OTA (*over the air*) con EAS Update?
Las actualizaciones **OTA** mediante **EAS Update** permiten enviar correcciones de JavaScript/TypeScript, estilos, textos y recursos de interfaz directamente a los usuarios que ya tienen instalada la app, sin necesidad de volver a compilar un APK/AAB/IPA ni esperar una nueva aprobación de las tiendas (siempre que no se agreguen o modifiquen módulos nativos).

- **Fuente oficial:** [Expo — EAS Update](https://docs.expo.dev/eas-update/introduction/)

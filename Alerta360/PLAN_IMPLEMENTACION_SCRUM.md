# Plan de Implementación Scrum — Alerta 360

**Proyecto:** Alerta 360 — Aplicación móvil de prevención y alerta ante desastres naturales  
**Institución:** Instituto Superior Tecnológico Alberto Enriquez  
**Carrera:** Desarrollo de Software  
**Responsable:** González Arroyo Yanela María  
**Metodología:** Scrum (4 Sprints de 2 semanas · 8 semanas totales)  
**Base técnica:** Guía de investigación y aprendizaje autónomo (*React Native 0.88 + Expo SDK 58 + Expo Router + TypeScript*)

---

## 1. Resumen Ejecutivo y Adaptación Tecnológica

Este plan adapta la propuesta de desarrollo **Alerta 360** al stack tecnológico, arquitectura de 3 capas, flujo paso a paso, entregables y rúbrica establecidos en la *Guía de investigación y aprendizaje autónomo: App móvil multiplataforma con React Native y Expo*.

### 1.1 Mapeo de Tecnologías (Propuesta Original → Stack de la Guía)

El proyecto ya se encuentra inicializado en `Alerta360/` con **Expo SDK 58** (`~58.1.1`), **React Native 0.88** (`0.88.1`), **Expo Router** (`~58.0.34`) y **TypeScript** (`~6.0.3` en modo `strict`).

| Componente de la propuesta | Propuesta inicial | Tecnología equivalente según la Guía | Paquete / Implementación en `Alerta360` |
| :--- | :--- | :--- | :--- |
| Lenguaje y tipado | Dart | **TypeScript / JavaScript** | `typescript ~6.0.3` (`strict: true`, alias `@/*`) |
| Framework móvil | Flutter | **React Native 0.88 + Expo SDK 58** | `react-native 0.88.1`, `expo ~58.1.1` (Nueva Arquitectura) |
| Navegación | Rutas Flutter | **Expo Router** (basado en archivos) | `src/app/_layout.tsx` y `src/app/(tabs)/` |
| Mapas y ubicación | Google Maps API | **react-native-maps + expo-location** | `MapView`, `Marker`, `requestForegroundPermissionsAsync`, `getCurrentPositionAsync`, fórmula Haversine (`distanciaKm`) |
| Reportes con evidencia | Formulario/Backend | **expo-camera + expo-haptics** | `CameraView`, `useCameraPermissions`, `takePictureAsync`, `Haptics` |
| Persistencia y modo offline | Firebase Firestore | **AsyncStorage + módulos estáticos en `src/data/`** | `@react-native-async-storage/async-storage` (JSON local para reportes, contactos, plan familiar y estado "Estoy a salvo") |
| Alertas y ayuda rápida (SOS) | FCM / Cloud Functions | **Alertas locales por ubicación + `expo-haptics` + `expo-linking`** | Banners/modales de alerta por proximidad y severidad, vibración háptica y enlace directo a llamada/SMS (`Linking.openURL`) |
| Iconografía e interfaz | Material / Cupertino | **@expo/vector-icons (Ionicons) + StyleSheet + Flexbox** | Paleta accesible: Azul, Naranja, Rojo y Verde |
| Compilación y distribución | Android Studio / APK | **EAS Build** en la nube | `eas.json` (`profile: preview` → APK Android) + `android.config.googleMaps.apiKey` en `app.json` |

> **Nota técnica sobre Expo Go y notificaciones:** Según `AGENTS.md` y la guía, `Expo Go` incluye los módulos nativos de `expo-camera`, `expo-location`, `expo-haptics`, `react-native-maps` y `@react-native-async-storage/async-storage`. Las alertas internas por ubicación y feedback háptico funcionan directamente en Expo Go; si en una fase posterior se desean notificaciones push remotas (FCM), se requerirá un *Development Build* (`eas build --profile development`).

---

## 2. Arquitectura del Proyecto (3 Capas)

Siguiendo la arquitectura de la guía, **las pantallas nunca acceden directamente al hardware ni al almacenamiento**; consumen funciones y tipos desde `src/data/` y `src/lib/`.

```text
Alerta360/
├── investigacion.md                 # Respuestas de los 4 bloques (12 preguntas + fuentes oficiales)
├── BITACORA_ERRORES.md              # Registro de errores encontrados, causa y solución
├── PLAN_IMPLEMENTACION_SCRUM.md     # Este documento
├── README.md                        # Guía de instalación, ejecución y arquitectura
├── app.json                         # Permisos de cámara, ubicación y Google Maps API Key
├── eas.json                         # Perfiles de compilación (preview APK / production AAB)
└── src/
    ├── app/                         # CAPA 1: Pantallas y navegación (Expo Router)
    │   ├── _layout.tsx              # Navegación raíz (Stack)
    │   └── (tabs)/
    │       ├── _layout.tsx          # Barra de pestañas inferior
    │       ├── index.tsx            # Alertas, nivel de riesgo, botón SOS y "Estoy a salvo"
    │       ├── mapa.tsx             # Mapa de zonas de riesgo, lugares seguros y distancia
    │       ├── prevenir.tsx         # Guías offline (antes, durante y después) por desastre
    │       ├── reportar.tsx         # Reportes ciudadanos con cámara + GPS + historial
    │       └── familia.tsx          # Contactos de emergencia y plan familiar
    ├── data/                        # CAPA 2A: Catálogos y lógica offline
    │   ├── desastres.ts             # Inundaciones, terremotos, incendios, deslizamientos y consejos
    │   └── zonas.ts                 # Zonas de riesgo, lugares seguros y función distanciaKm()
    └── lib/                         # CAPA 2B: Persistencia local y utilidades del dispositivo
        └── storage.ts               # Lectura/escritura JSON en AsyncStorage (reportes, contactos, estado seguro)
```

> **CAPA 3 (Módulos del dispositivo):** `expo-camera`, `expo-location`, `expo-haptics`, `expo-linking` y `react-native-maps`, encapsulados o consumidos mediante `src/lib/` y hooks de React (`useState`, `useEffect`, `useFocusEffect`).

### 2.1 Paleta de Colores e Interfaz Accesible

De acuerdo con la sección *9. Diseño de la Interfaz* de la propuesta, la UI usará botones grandes, íconos claros (`Ionicons`) y colores semánticos:

- **Azul (`#1E88E5`):** Información preventiva, recomendaciones y guías educativas.
- **Naranja (`#F57C00`):** Precaución, alerta moderada y zonas de riesgo medio.
- **Rojo (`#C62828`):** Emergencia activa, riesgo alto, botón **SOS** y acciones destructivas.
- **Verde (`#2E7D32`):** Lugares seguros / albergues y confirmación **"Estoy a salvo"**.

---

## 3. Marco de Trabajo Scrum

### 3.1 Roles
- **Product Owner (PO):** Docente de la asignatura / representante comunitario (valida criterios de aceptación y rúbrica).
- **Scrum Master & Developer:** González Arroyo Yanela María (gestiona el backlog, ejecuta los Sprints, documenta impedimentos en la bitácora de errores y verifica calidad).

### 3.2 Ceremonias por Sprint (Ciclos de 2 semanas)
1. **Sprint Planning (Inicio del Sprint):** Selección de Historias de Usuario, desglose en tareas técnicas y verificación de dependencias.
2. **Seguimiento Diario / Bitácora (Diario / cada sesión de trabajo):** Revisión de avance, bloqueos y registro de fallos en `BITACORA_ERRORES.md`.
3. **Sprint Review (Fin del Sprint):** Demostración funcional en **Expo Go** sobre dispositivo físico (Android o iOS) con evidencia en capturas de pantalla.
4. **Sprint Retrospective (Fin del Sprint):** Revisión de lecciones aprendidas, ajustes de estimación y limpieza de deuda técnica.

### 3.3 Definition of Ready (DoR) y Definition of Done (DoD)
- **DoR:** Historia con objetivo claro, datos de prueba definidos y dependencias instaladas con `npx expo install`.
- **DoD:**
  - Código tipado en TypeScript sin errores (`npx tsc --noEmit`).
  - Linter aprobado (`npx expo lint`).
  - Separación respetada en 3 capas (`src/app/`, `src/data/`, `src/lib/`).
  - Probado en Expo Go en teléfono real (`npx expo start -c`), incluyendo manejo de permisos denegados y funcionamiento offline cuando aplique.
  - Cambios versionados en Git/GitHub con mensaje descriptivo.

---

## 4. Product Backlog Priorizado

| ID | Historia de Usuario (como ciudadano/estudiante...) | Prioridad | Story Points | Sprint |
| :--- | :--- | :---: | :---: | :---: |
| **HU-01** | Completar investigación guiada (`investigacion.md`) y configurar entorno Expo SDK 58 + dependencias | Alta | 5 | Sprint 1 |
| **HU-02** | Contar con navegación por pestañas clara y paleta de colores accesible (Azul, Naranja, Rojo, Verde) | Alta | 3 | Sprint 1 |
| **HU-03** | Consultar recomendaciones de seguridad (antes, durante y después) por tipo de desastre **sin internet** | Alta | 5 | Sprint 2 |
| **HU-04** | Presionar un **Botón SOS** grande para acceder rápido a ayuda (llamada de emergencia / SMS con ubicación y vibración) | Alta | 5 | Sprint 2 |
| **HU-05** | Confirmar que **Estoy a salvo** y registrar fecha/hora para tranquilidad familiar | Media | 3 | Sprint 2 |
| **HU-06** | Guardar **contactos de emergencia** y un **plan familiar** (punto de encuentro y mochila de emergencia) en el teléfono | Alta | 5 | Sprint 2 |
| **HU-07** | Visualizar un **mapa** con mi ubicación GPS, zonas de riesgo y lugares seguros ordenados por cercanía | Alta | 8 | Sprint 3 |
| **HU-08** | Recibir **alertas de emergencia** visuales y hápticas según proximidad a zonas de riesgo o nivel de alerta | Alta | 5 | Sprint 3 |
| **HU-09** | Crear **reportes ciudadanos** de incidentes tomando una foto con cámara, etiquetando el desastre y guardándolos localmente | Alta | 8 | Sprint 3 |
| **HU-10** | Consultar el historial local de reportes y alertas sin conexión y poder depurarlo | Media | 3 | Sprint 3 |
| **HU-11** | Ejecutar pruebas integrales en dispositivo, corregir errores y documentar `BITACORA_ERRORES.md` + `README.md` | Alta | 5 | Sprint 4 |
| **HU-12** | Configurar `eas.json` y Google Maps API Key para generar APK con **EAS Build**, grabar video y presentar | Alta | 5 | Sprint 4 |

**Total:** 60 Story Points distribuidos en 4 Sprints (13–16 pts por Sprint).

---

## 5. Planificación Detallada por Sprints (8 Semanas)

### Correspondencia con el Cronograma Tentativo de la Propuesta

| Cronograma de la propuesta (8 semanas) | Sprint Scrum equivalente |
| :--- | :--- |
| Planificación e investigación (1 sem) + Diseño de interfaz (1 sem) | **Sprint 1 (Semanas 1–2)** |
| Desarrollo de funcionalidades (semanas 3–4) | **Sprint 2 (Semanas 3–4)** |
| Desarrollo de funcionalidades (semana 5) + Integración de mapas y alertas (semana 6) | **Sprint 3 (Semanas 5–6)** |
| Pruebas y corrección de errores (1 sem) + Presentación final (1 sem) | **Sprint 4 (Semanas 7–8)** |

---

### Sprint 1 (Semanas 1–2): Investigación, Entorno, Arquitectura y Diseño UI Base ✅ *(Completado)*

**Objetivo del Sprint:** Completar la base teórica exigida por la guía, dejar el proyecto `Alerta360` configurado con todos los módulos compatibles con Expo SDK 58 y construir la estructura visual y de navegación por pestañas.

- **Historias incluidas:** `HU-01`, `HU-02` (8 Story Points)
- **Tareas técnicas:**
  1. [x] **Investigación guiada (4 h):** Crear `investigacion.md` respondiendo los 4 bloques (12 preguntas sobre multiplataforma, React Native vs. Flutter, Expo Go vs. Development Build, componentes/`useState`/`useEffect`, `StyleSheet`/Flexbox, permisos/`AsyncStorage`/`expo-camera`, APK vs. AAB, tiendas y `eas update`), citando `docs.expo.dev`, `reactnative.dev` y `es.react.dev`.
  2. [x] **Instalación de módulos compatibles con SDK 58:** Ejecutar en `Alerta360/`:
     ```bash
     npx expo install expo-camera expo-location expo-haptics react-native-maps @react-native-async-storage/async-storage
     ```
  3. [x] **Permisos en `app.json`:** Agregar en `plugins` las configuraciones de `expo-camera` y `expo-location` con textos descriptivos para Alerta 360.
  4. [x] **Arquitectura base y diseño UI:**
     - Crear carpetas `src/data/`, `src/lib/`, `src/constants/`, `src/components/` y `src/app/(tabs)/`.
     - Eliminar `src/app/index.tsx` inicial una vez creado `src/app/(tabs)/index.tsx`.
     - Configurar `src/app/_layout.tsx` (`<Stack screenOptions={{ headerShown: false }} />`) y `src/app/(tabs)/_layout.tsx` con 5 pestañas (`Alertas`, `Mapa`, `Prevenir`, `Reportar`, `Familia`) e íconos `Ionicons`.
     - Definir constantes de diseño en `src/constants/theme.ts` (colores azul, naranja, rojo, verde y tipografía legible para todo público) y componente reutilizable `src/components/TarjetaSeccion.tsx`.
- **Entregable del Sprint (Incremento):** `investigacion.md` completo y app navegable con las 5 pestañas funcionando.

---

### Sprint 2 (Semanas 3–4): Prevención Offline, Botón SOS, "Estoy a salvo" y Plan Familiar

**Objetivo del Sprint:** Implementar las funcionalidades críticas de prevención, ayuda inmediata y organización familiar operando 100% sin necesidad de conexión a internet.

- **Historias incluidas:** `HU-03`, `HU-04`, `HU-05`, `HU-06` (18 Story Points)
- **Tareas técnicas:**
  1. **Catálogo offline (`src/data/desastres.ts`):**
     - Definir tipo `Desastre` (`id`, `nombre`, `emoji`, `color`, `nivelRiesgo`, `antes[]`, `durante[]`, `despues[]`).
     - Poblar datos para **Inundación**, **Terremoto**, **Incendio** y **Deslizamiento** (disponibles sin internet).
  2. **Capa de persistencia (`src/lib/storage.ts`):**
     - Definir tipos `ContactoEmergencia`, `PlanFamiliar`, `EstadoSalvo` y `ReporteIncidente`.
     - Implementar funciones con `AsyncStorage` (`leerContactos`, `guardarContacto`, `eliminarContacto`, `leerPlanFamiliar`, `guardarPlanFamiliar`, `guardarEstadoSalvo`, `leerEstadoSalvo`).
  3. **Pantalla `Prevenir` (`src/app/(tabs)/prevenir.tsx`):**
     - Tarjetas por tipo de desastre con selector de fase (*Antes*, *Durante*, *Después*), íconos grandes y código de color.
  4. **Pantalla `Alertas` (`src/app/(tabs)/index.tsx`) — núcleo SOS y estado:**
     - Botón **SOS** prominente (rojo) con confirmación háptica (`Haptics.notificationAsync`), menú de llamada rápida (ej. 911 o contacto principal vía `Linking.openURL('tel:...')`) y opción de enviar mensaje con coordenadas GPS si hay señal.
     - Botón verde **"Estoy a salvo"** que registra marca temporal en `AsyncStorage` y permite compartir estado por SMS/WhatsApp.
  5. **Pantalla `Familia` (`src/app/(tabs)/familia.tsx`):**
     - CRUD de contactos de emergencia locales y formulario persistente de plan familiar (punto de encuentro, responsable, kit de emergencia).
- **Entregable del Sprint (Incremento):** Módulo completo de prevención offline, botón SOS funcional, confirmación "Estoy a salvo" y plan familiar persistente tras cerrar y reabrir la app.

---

### Sprint 3 (Semanas 5–6): Mapa de Riesgos/Lugares Seguros, Alertas por Ubicación y Reportes con Cámara

**Objetivo del Sprint:** Integrar los sensores del dispositivo (GPS y cámara) y mapas interactivos para alertar al usuario según su ubicación y permitir reportes ciudadanos de incidentes.

- **Historias incluidas:** `HU-07`, `HU-08`, `HU-09`, `HU-10` (24 Story Points)
- **Tareas técnicas:**
  1. **Datos geográficos y Haversine (`src/data/zonas.ts`):**
     - Definir tipo `ZonaMapa` (`id`, `nombre`, `categoria: 'riesgo' | 'segura'`, `tipoDesastre`, `nivel: 'alto' | 'medio' | 'bajo'`, `descripcion`, `lat`, `lng`).
     - Registrar zonas reales o representativas de la localidad/cantón (al menos 5 puntos verificados, combinando zonas de riesgo y puntos seguros/albergues).
     - Reutilizar la función `distanciaKm(lat1, lng1, lat2, lng2)` (fórmula de Haversine de la guía).
  2. **Pantalla `Mapa` (`src/app/(tabs)/mapa.tsx`):**
     - Solicitar permiso en `useEffect` con `Location.requestForegroundPermissionsAsync()`; manejar estado de permiso denegado con mensaje claro y botón para reintentar/ajustes.
     - Renderizar `<MapView showsUserLocation>` con `<Marker>` diferenciados por color (rojo/naranja para zonas de riesgo, verde para lugares seguros).
     - Tarjeta flotante inferior mostrando el **lugar seguro más cercano** y la **alerta de proximidad** si el usuario está cerca de una zona de riesgo.
  3. **Alertas dinámicas por ubicación en `src/app/(tabs)/index.tsx`:**
     - Calcular alertas activas ordenadas por distancia al usuario usando `expo-location` y `zonas.ts` (ej. alerta roja si distancia < 1 km a zona de riesgo alto, naranja si riesgo medio), con respaldo offline si el GPS no está disponible.
  4. **Pantalla `Reportar` (`src/app/(tabs)/reportar.tsx`):**
     - Flujo de 3 estados inspirado en la pantalla *Escanear* de la guía:
       1. Solicitud de permiso y cámara (`CameraView` con `takePictureAsync({ quality: 0.5 })`).
       2. Selección del tipo de incidente (`Inundación`, `Terremoto`, `Incendio`, `Deslizamiento`), descripción breve y captura automática de coordenadas GPS si el permiso está activo.
       3. Guardado en `AsyncStorage` (`guardarReporte`) + vibración de éxito (`expo-haptics`) + listado con `FlatList` usando `useFocusEffect` y opción de limpiar historial.
- **Entregable del Sprint (Incremento):** Mapa interactivo con GPS, alertas geolocalizadas y módulo de reportes ciudadanos con foto, GPS e historial persistente.

---

### Sprint 4 (Semanas 7–8): Pruebas Integrales, Compilación EAS Build y Presentación Final

**Objetivo del Sprint:** Validar el funcionamiento completo en dispositivos reales, generar el paquete instalable Android (APK) mediante EAS Build, consolidar la documentación y preparar la entrega y defensa final.

- **Historias incluidas:** `HU-11`, `HU-12` (10 Story Points)
- **Tareas técnicas:**
  1. **Pruebas integrales y calidad técnica:**
     - Ejecutar `npx tsc --noEmit`, `npx expo lint` y `npx expo-doctor`.
     - Ejecutar `npx expo start -c` (y `--tunnel` si se prueba en redes distintas) y validar el flujo completo en teléfono físico: permisos aceptados y denegados, modo avión (offline), SOS, mapa, reportes con cámara y persistencia de `AsyncStorage`.
     - Documentar cada fallo encontrado, su causa raíz y solución en `BITACORA_ERRORES.md`.
  2. **Configuración de mapa en APK y EAS Build:**
     - Obtener API Key de Google Maps en Google Cloud Console y configurarla en `app.json` (`android.config.googleMaps.apiKey`) para que el mapa funcione fuera de Expo Go.
     - Instalar/ejecutar EAS CLI (`npx eas-cli@latest login`, `npx eas-cli@latest build:configure`).
     - Configurar `eas.json` con perfil `preview` (`"distribution": "internal"`, `"android": { "buildType": "apk" }`).
     - Generar APK con `npx eas-cli@latest build -p android --profile preview` y probar la instalación en Android.
  3. **Documentación y entregables de evaluación:**
     - Actualizar `README.md` con descripción de Alerta 360, arquitectura de 3 capas, requisitos, pasos de ejecución y captura de pantallas.
     - Capturar pantallas de todas las pestañas funcionando en el celular.
     - Grabar video demostrativo (máximo 3 minutos) explicando el uso de la app, decisiones técnicas (arquitectura 3 capas, modo offline) y mejora implementada.
- **Entregable del Sprint (Incremento):** APK instalable generado con EAS Build, repositorio en GitHub al día y presentación final lista.

---

## 6. Gestión de Riesgos Técnicos

| Riesgo | Impacto | Mitigación (según la Guía y `AGENTS.md`) |
| :--- | :---: | :--- |
| Error `"Project is incompatible with this version of Expo Go"` | Alto | Mantener Expo SDK 58 y actualizar Expo Go en el teléfono a la versión compatible; instalar paquetes siempre con `npx expo install`. |
| Mapa en blanco al compilar el APK propio | Alto | Configurar `android.config.googleMaps.apiKey` en `app.json` antes de correr `eas build` (en Expo Go funciona sin clave, en APK no). |
| Usuario niega permisos de cámara o GPS | Medio | Implementar pantallas de respaldo amigables que expliquen el porqué del permiso e inviten a activarlo en Ajustes; las guías y plan familiar siguen funcionando. |
| El QR de Expo no conecta en la red del instituto | Medio | Iniciar con `npx expo start --tunnel`. |
| Usuario sin conexión a internet durante una emergencia | Alto | Diseño *offline-first*: guías de prevención, contactos, plan familiar, zonas base y reportes en `AsyncStorage` operan sin red. |

---

## 7. Matriz de Entregables y Rúbrica (10 Puntos)

| Criterio de la Guía | Puntos | Cómo lo cumple Alerta 360 |
| :--- | :---: | :--- |
| **Investigación** | 2 | `investigacion.md` con las 12 preguntas respondidas con palabras propias y fuentes oficiales (`docs.expo.dev`, `reactnative.dev`). |
| **Funcionamiento** | 3 | Todas las pestañas (`Alertas`, `Mapa`, `Prevenir`, `Reportar`, `Familia`) operan sin errores en celular físico. |
| **Mejora propia** | 2 | Adaptación completa al dominio de prevención de desastres: Botón SOS, "Estoy a salvo", Plan Familiar offline, reportes con cámara+GPS y zonas reales de la localidad. |
| **Código y orden** | 1 | Arquitectura estricta en 3 capas (`src/app/`, `src/data/`, `src/lib/`), TypeScript estricto y `README.md` completo. |
| **Presentación** | 1 | Video ≤ 3 min + capturas de pantalla explicando arquitectura y decisiones técnicas. |
| **Bitácora de errores** | 1 | `BITACORA_ERRORES.md` documentando error, causa y solución durante los 4 Sprints. |
| **Extra opcional** | + | Enlace del APK generado con `eas build -p android --profile preview`. |

# Alerta 360 — Aplicación Móvil de Prevención y Alerta ante Desastres Naturales

**Institución:** Instituto Superior Tecnológico Alberto Enriquez  
**Carrera:** Desarrollo de Software  
**Responsable:** González Arroyo Yanela María  
**Repositorio:** `https://github.com/arroyoyanela107-byte/Alerta360.git`

---

## Descripción

**Alerta 360** es una aplicación móvil multiplataforma (Android e iOS) desarrollada con **React Native 0.88**, **Expo SDK 58**, **Expo Router** y **TypeScript**, orientada a informar, alertar y orientar a las personas ante desastres naturales (inundaciones, terremotos, incendios y deslizamientos).

El desarrollo sigue la metodología ágil **Scrum** en 4 Sprints de 2 semanas (8 semanas en total) y una arquitectura en **3 capas** basada en la *Guía de investigación y aprendizaje autónomo: App móvil multiplataforma con React Native y Expo*.

---

## Tecnologías Utilizadas

- **Framework y motor:** React Native `0.88.1` + Expo SDK `58` (`~58.1.1`)
- **Lenguaje:** TypeScript (`~6.0.3`, modo estricto)
- **Navegación:** Expo Router (`~58.0.34`) con pestañas en `src/app/(tabs)/`
- **Cámara y respuesta háptica:** `expo-camera` (`~58.0.14`), `expo-haptics` (`~58.0.8`)
- **Ubicación y mapas:** `expo-location` (`~58.0.24`), `react-native-maps` (`1.29.11`)
- **Almacenamiento offline:** `@react-native-async-storage/async-storage` (`2.2.0`)
- **Iconografía:** `@expo/vector-icons/Ionicons`

---

## Arquitectura de 3 Capas

```text
Alerta360/
├── PLAN_IMPLEMENTACION_SCRUM.md   # Plan de implementación ágil por Sprints
├── investigacion.md               # Investigación guiada (12 preguntas + fuentes)
├── BITACORA_ERRORES.md            # Registro de fallos, causas y soluciones
├── app.json                       # Configuración de Expo y permisos nativos
└── src/
    ├── app/                       # Capa 1: Pantallas y navegación (Expo Router)
    │   ├── _layout.tsx            # Stack raíz
    │   └── (tabs)/
    │       ├── _layout.tsx        # Barra inferior de 5 pestañas
    │       ├── index.tsx          # Alertas, SOS y estado "Estoy a salvo"
    │       ├── mapa.tsx           # Mapa de zonas de riesgo y lugares seguros
    │       ├── prevenir.tsx       # Guías offline (antes, durante y después)
    │       ├── reportar.tsx       # Reportes ciudadanos con cámara y GPS
    │       └── familia.tsx        # Contactos de emergencia y plan familiar
    ├── components/                # Componentes de interfaz reutilizables
    │   └── TarjetaSeccion.tsx
    ├── constants/                 # Paleta semántica (Azul, Naranja, Rojo, Verde)
    │   └── theme.ts
    ├── data/                      # Capa 2A: Catálogos estáticos y lógica Haversine
    │   ├── desastres.ts
    │   └── zonas.ts
    └── lib/                       # Capa 2B: Persistencia local en AsyncStorage
        └── storage.ts
```

---

## Requisitos e Instalación

1. **Node.js LTS** (v22 o superior) y **npm**.
2. **Expo Go** instalado en un teléfono Android o iPhone (en la misma red Wi-Fi que la computadora).
3. Instalar dependencias desde la carpeta `Alerta360/`:

```bash
cd Alerta360
npm install
```

> Para agregar nuevos módulos de Expo compatibles con el SDK 58, usa siempre `npx expo install <paquete>`.

---

## Ejecución y Validación

Iniciar el servidor de desarrollo de Expo (limpiando caché):

```bash
npx expo start -c
```

Si la red bloquea la conexión del código QR:

```bash
npx expo start --tunnel
```

Comandos de verificación técnica:

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
```

---

## Estado de Avance (Scrum)

- [x] **Sprint 1 (Semanas 1–2):** Investigación guiada (`investigacion.md`), instalación de dependencias SDK 58, permisos en `app.json`, arquitectura de 3 capas, paleta accesible y navegación con 5 pestañas.
- [ ] **Sprint 2 (Semanas 3–4):** Guías offline detalladas (antes/durante/después), Botón SOS funcional, confirmación *"Estoy a salvo"* y gestión persistente de contactos/plan familiar.
- [ ] **Sprint 3 (Semanas 5–6):** Mapa interactivo con GPS y Haversine, alertas por proximidad y reportes ciudadanos con cámara e historial.
- [ ] **Sprint 4 (Semanas 7–8):** Pruebas integrales en dispositivo, configuración de Google Maps API Key, compilación de APK con EAS Build y presentación final.

---

## Documentación del Proyecto

- [Plan de Implementación Scrum](./PLAN_IMPLEMENTACION_SCRUM.md)
- [Investigación Guiada](./investigacion.md)
- [Bitácora de Errores](./BITACORA_ERRORES.md)

# Educa Academic — Plataforma de Educación Digital Multidisciplinaria

**Educa Academic** es una plataforma web educativa tipo LMS (*Learning Management System*) construida con **React**, **Vite** y **Tailwind CSS**. Está diseñada como un entorno independiente y multidisciplinario (Tecnología, Diseño y Creatividad, Ciencia de Datos, Idiomas y Negocios) con cursos gratuitos y especializados, diseño **Glassmorphism** y soporte completo de accesibilidad **WCAG 2.1 AA**.

## Tecnologías principales

| Tecnología | Versión | Propósito |
| --- | --- | --- |
| React | `18.3.1` | Construcción de interfaz por componentes y manejo de estado |
| Vite | `5.4.11` | Entorno de desarrollo rápido y empaquetador de producción |
| Tailwind CSS | `3.4.15` | Sistema de utilidades CSS y diseño responsive |
| Lucide React | `0.460.0` | Iconografía consistente en navegación, tarjetas y controles |
| Context API + Hooks | ES6+ | Estado global de tema, menú colapsable y accesibilidad |

## Estructura del proyecto

```text
react/
├── index.html                  # Documento HTML raíz y carga de fuentes (Nunito, Varela Round, JetBrains Mono)
├── package.json                # Dependencias y scripts (dev, build, preview)
├── tailwind.config.js          # Tokens de color y familias tipográficas
├── postcss.config.js           # Configuración de PostCSS para Tailwind
├── vite.config.js              # Configuración de Vite
└── src/
    ├── main.jsx                # Punto de entrada que monta <App /> en #root
    ├── App.jsx                 # Layout principal, navegación por pestañas (activeTab) e IntersectionObserver
    ├── index.css               # Variables CSS, Glassmorphism, curvas de movimiento y reglas WCAG 2.1 AA
    ├── context/
    │   └── AccessibilityContext.jsx  # Provider global (tema, sidebar, 14 ajustes WCAG y localStorage)
    ├── data/
    │   └── mockData.js         # Datos simulados de usuario, cursos, lecciones, tareas, mensajes, foros y certificados
    ├── components/
    │   ├── BrandLogo.jsx       # Logotipo geométrico y tipográfico de Educa Academic (normal y compacto)
    │   ├── Sidebar.jsx         # Panel lateral colapsable con soporte ARIA y drawer móvil
    │   ├── Header.jsx          # Barra superior con buscador global, tema claro/oscuro y notificaciones
    │   ├── Footer.jsx          # Pie de página institucional de la plataforma
    │   └── AccessibilitySettings.jsx # Panel de configuración de accesibilidad WCAG 2.1 AA
    └── pages/
        ├── Dashboard.jsx       # Panel principal con métricas, cursos en progreso y agenda
        ├── Cursos.jsx          # Catálogo multidisciplinario con filtros por estado, precio y categoría
        ├── AulaVirtual.jsx     # Reproductor de lecciones, subtítulos CC, transcripción y sala en vivo
        ├── Tareas.jsx          # Gestión de actividades y modal de entrega con validación
        ├── Mensajes.jsx        # Bandeja de mensajería interna y respuestas rápidas
        ├── Foros.jsx           # Debates comunitarios y modal para crear nuevos hilos
        ├── Certificaciones.jsx # Certificados digitales verificables con vista previa modal
        ├── Perfil.jsx          # Configuración de cuenta y pestaña de Accesibilidad y Tema
        ├── Usuarios.jsx        # Directorio de estudiantes y mentores con búsqueda y filtro por rol
        └── Supervision.jsx     # Analítica académica e hitos de calidad de la plataforma
```

## Sistema visual y diseño

El sistema visual centraliza todas las variables en `src/index.css` y `tailwind.config.js`:

- **Paleta oficial:**
  - **Blanco humo (`#E7F2FB`):** Fondos principales y superficies en modo claro (`#182027` en modo oscuro).
  - **Plata (`#B9BDC3`):** Bordes, divisores y elementos secundarios.
  - **Cempasúchil (`#F19D21`):** Único acento funcional (botones primarios, ítem activo, barras de progreso y foco).
  - **Gris oscuro (`#4E5B68`):** Navegación, textos secundarios y contenedores estructurales.
  - **Antracita (`#222C35`):** Textos principales, encabezados y barra lateral.
- **Geometría y Glassmorphism:** Tarjetas y banners con radio de `28px` y `backdrop-filter: blur(12px)`, botones e ítems de navegación en píldora (`999px`) y etiquetas técnicas en `6px`.
- **Tipografía:** `Varela Round` para títulos, `Nunito` para lectura general y `JetBrains Mono` (`tabular-nums`) para códigos, métricas y fechas.
- **Movimiento táctil:** Curvas `cubic-bezier(0.16, 1, 0.3, 1)` y entradas escalonadas mediante `[data-reveal]` e `IntersectionObserver`, respetando `prefers-reduced-motion` y dispositivos táctiles (`@media (hover: hover)`).

## Accesibilidad (WCAG 2.1 AA)

El módulo `AccessibilityContext.jsx` aplica atributos globales en `<html>` y guarda automáticamente todas las preferencias en `localStorage` bajo la clave `educa_academic_preferences_v1`:

- **Navegación y Tema:** Alternancia entre Modo Claro y Modo Oscuro (`data-theme`) y barra lateral colapsable con `aria-expanded`, `aria-current="page"` y `aria-label`.
- **Visual:** Modo de alto contraste, escalado de fuente (`100%` a `200%`), mayor espaciado de texto y anuncios en vivo (`aria-live="polite"`) para lectores de pantalla.
- **Auditiva:** Subtítulos automáticos (`CC`) y transcripción interactiva en el Aula Virtual, además de alertas visuales flotantes.
- **Motriz:** Indicadores de foco reforzados, áreas de clic ampliadas, desactivación de temporizadores y alternativa sin *drag & drop*.
- **Cognitiva y Neurodivergencia:** Modo de lectura enfocada (`.ea-distraction`), tipografía legible para dislexia, fondos de bajo deslumbramiento y desactivación global de animaciones.

## Instalación y ejecución

1. Ingresa a la carpeta del proyecto React (donde se encuentra `package.json`):

```bash
cd react
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

### Otros scripts disponibles

```bash
npm run build    # Genera la compilación de producción en dist/
npm run preview  # Previsualiza la compilación de producción localmente
```

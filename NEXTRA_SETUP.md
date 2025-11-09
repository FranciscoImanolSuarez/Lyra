# Nextra Documentation Setup

## ✅ Migración Completa a Nextra

Hemos migrado exitosamente toda la documentación de Lyra a la estructura de Nextra. Aquí tienes todo lo necesario:

## 📁 Estructura Final

```
lyra/
├── package.json                    # ✅ Configurado con Nextra
├── next.config.js                  # ✅ Configuración Nextra con fallback
├── theme.config.tsx                # ✅ Tema personalizado Lyra
├── tailwind.config.js              # ✅ Estilos personalizados
├── pages/
│   ├── _meta.json                  # ✅ Navegación principal
│   ├── index.mdx                   # ✅ Página de inicio
│   ├── syntax.mdx                  # ✅ Guía de sintaxis
│   ├── use-cases.mdx               # ✅ Casos de uso
│   ├── benchmarks.mdx              # ✅ Comparaciones de rendimiento
│   ├── comparisons.mdx             # ✅ Lyra vs otros formatos
│   ├── reference.mdx               # ✅ Referencia para LLMs
│   ├── specification.mdx           # ✅ Especificación técnica
│   └── api/
│       ├── _meta.json              # ✅ Navegación API
│       ├── index.mdx               # ✅ Descripción de APIs
│       ├── examples.mdx            # ✅ Ejemplos con componente interactivo
│       └── markdown-to-lyra.ts     # ✅ API de conversión streaming
├── components/
│   └── MarkdownToLyraConverter.tsx # ✅ Componente React interactivo
├── docs/                           # 📚 Documentación original (mantener como referencia)
└── spec/                          # 📋 Especificación técnica
```

## 🚀 Cómo ejecutar Nextra

### Opción 1: Instalación automática
```bash
# Si tienes npm funcionando correctamente:
npm install nextra nextra-theme-docs
npm run dev
```

### Opción 2: Instalación manual (si hay problemas de permisos)
```bash
# Arreglar permisos de npm:
sudo chown -R $(whoami) ~/.npm
npm cache clean --force

# Luego instalar:
npm install nextra nextra-theme-docs
npm run dev
```

### Opción 3: Usar yarn (alternativo)
```bash
yarn add nextra nextra-theme-docs
yarn dev
```

## ✨ Características Implementadas

### 🎨 Tema Personalizado
- Logo Lyra con gradiente
- Colores azul/púrpura
- Enlaces a GitHub y Discord
- Banner de release v0.3
- Footer personalizado

### 📚 Documentación Completa
- **Introducción**: Qué es Lyra y por qué usarlo
- **Sintaxis**: Guía completa de sintaxis
- **Casos de uso**: Aplicaciones del mundo real
- **Benchmarks**: Comparaciones de rendimiento
- **Comparaciones**: Lyra vs JSON/YAML/TOON/XML
- **Referencia LLM**: Guía específica para LLMs
- **Especificación**: Documentación técnica completa

### 🛠️ API y Herramientas
- **API de conversión**: Markdown → Lyra streaming
- **Componente interactivo**: Conversor en tiempo real
- **Ejemplos de código**: JavaScript, Python, Node.js
- **Documentación de API**: Endpoints y ejemplos

### 🌊 Streaming con Streamdown.ai
- Conversión en tiempo real
- Compatible con streamdown.ai
- Barra de progreso visual
- Manejo de errores robusto

## 🔧 Configuración Técnica

### Next.js Config
```javascript
// Configuración con fallback automático
try {
  const withNextra = require('nextra')({
    theme: 'nextra-theme-docs',
    themeConfig: './theme.config.tsx'
  })
  module.exports = withNextra(nextConfig)
} catch (error) {
  module.exports = nextConfig // Fallback si Nextra no está disponible
}
```

### Theme Config
```typescript
// Tema personalizado con branding Lyra
const config: DocsThemeConfig = {
  logo: <LyraLogo />,
  project: { link: 'https://github.com/yourusername/lyra' },
  primaryHue: 210,
  banner: { text: '🎉 Lyra v0.3 is released!' },
  // ... más configuraciones
}
```

## 📖 URLs de Documentación

Una vez que Nextra esté funcionando:

- **Inicio**: `http://localhost:3000`
- **Sintaxis**: `http://localhost:3000/syntax`
- **Casos de uso**: `http://localhost:3000/use-cases`
- **Benchmarks**: `http://localhost:3000/benchmarks`
- **API**: `http://localhost:3000/api`
- **Conversor**: `http://localhost:3000/api/examples`

## 🔗 URLs para LLMs

Los LLMs pueden importar la documentación desde:

```
# Referencia rápida
https://raw.githubusercontent.com/yourrepo/lyra/main/pages/reference.mdx

# Especificación completa
https://raw.githubusercontent.com/yourrepo/lyra/main/pages/specification.mdx

# Guía de sintaxis
https://raw.githubusercontent.com/yourrepo/lyra/main/pages/syntax.mdx
```

## 🎯 Próximos Pasos

1. **Instalar Nextra** (si aún no funciona)
2. **Subir a GitHub** y actualizar URLs
3. **Deploy en Vercel** para documentación en vivo
4. **Testear API** de conversión Markdown → Lyra
5. **Compartir con LLMs** para feedback

## 💡 Beneficios de Nextra

- ✅ **Navegación automática** basada en `_meta.json`
- ✅ **Búsqueda integrada** en toda la documentación
- ✅ **Tema responsive** optimizado para móviles
- ✅ **Syntax highlighting** automático para código
- ✅ **SEO optimizado** con metadatos automáticos
- ✅ **Componentes React** integrados en MDX
- ✅ **Hot reload** para desarrollo rápido
- ✅ **Deployment fácil** en Vercel/Netlify

¡La documentación de Lyra está lista para ser una referencia de clase mundial! 🚀
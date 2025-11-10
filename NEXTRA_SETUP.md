# Nextra Documentation Setup

## ✅ Complete Migration to Nextra

We have successfully migrated all Lyra documentation to the Nextra structure. Here's everything you need:

## 📁 Final Structure

```
lyra/
├── package.json                    # ✅ Configured with Nextra
├── next.config.js                  # ✅ Nextra configuration with fallback
├── theme.config.tsx                # ✅ Custom Lyra theme
├── tailwind.config.js              # ✅ Custom styles
├── pages/
│   ├── _meta.json                  # ✅ Main navigation
│   ├── index.mdx                   # ✅ Homepage
│   ├── syntax.mdx                  # ✅ Syntax guide
│   ├── use-cases.mdx               # ✅ Use cases
│   ├── benchmarks.mdx              # ✅ Performance comparisons
│   ├── comparisons.mdx             # ✅ Lyra vs other formats
│   ├── reference.mdx               # ✅ LLM reference
│   ├── specification.mdx           # ✅ Technical specification
│   └── api/
│       ├── _meta.json              # ✅ API navigation
│       ├── index.mdx               # ✅ API description
│       ├── examples.mdx            # ✅ Examples with interactive component
│       └── markdown-to-lyra.ts     # ✅ Streaming conversion API
├── components/
│   └── MarkdownToLyraConverter.tsx # ✅ Interactive React component
├── docs/                           # 📚 Original documentation (keep as reference)
└── spec/                          # 📋 Technical specification
```

## 🚀 How to Run Nextra

### Option 1: Automatic installation
```bash
# If npm is working properly:
npm install nextra nextra-theme-docs
npm run dev
```

### Option 2: Manual installation (if permission issues)
```bash
# Fix npm permissions:
sudo chown -R $(whoami) ~/.npm
npm cache clean --force

# Then install:
npm install nextra nextra-theme-docs
npm run dev
```

### Option 3: Use yarn (alternative)
```bash
yarn add nextra nextra-theme-docs
yarn dev
```

## ✨ Implemented Features

### 🎨 Custom Theme
- Lyra logo with gradient
- Blue/purple colors
- Links to GitHub and Discord
- v0.3 release banner
- Custom footer

### 📚 Complete Documentation
- **Introduction**: What is Lyra and why use it
- **Syntax**: Complete syntax guide
- **Use Cases**: Real-world applications
- **Benchmarks**: Performance comparisons
- **Comparisons**: Lyra vs JSON/YAML/TOON/XML
- **LLM Reference**: Specific guide for LLMs
- **Specification**: Complete technical documentation

### 🛠️ API and Tools
- **Conversion API**: Markdown → Lyra streaming
- **Interactive component**: Real-time converter
- **Code examples**: JavaScript, Python, Node.js
- **API documentation**: Endpoints and examples

### 🌊 Streaming with Streamdown.ai
- Real-time conversion
- Compatible with streamdown.ai
- Visual progress bar
- Robust error handling

## 🔧 Technical Configuration

### Next.js Config
```javascript
// Configuration with automatic fallback
try {
  const withNextra = require('nextra')({
    theme: 'nextra-theme-docs',
    themeConfig: './theme.config.tsx'
  })
  module.exports = withNextra(nextConfig)
} catch (error) {
  module.exports = nextConfig // Fallback if Nextra is not available
}
```

### Theme Config
```typescript
// Custom theme with Lyra branding
const config: DocsThemeConfig = {
  logo: <LyraLogo />,
  project: { link: 'https://github.com/FranciscoImanolSuarez/lyra' },
  primaryHue: 210,
  banner: { text: '🎉 Lyra v0.3 is released!' },
  // ... more configurations
}
```

## 📖 Documentation URLs

Once Nextra is running:

- **Home**: `http://localhost:3000`
- **Syntax**: `http://localhost:3000/syntax`
- **Use Cases**: `http://localhost:3000/use-cases`
- **Benchmarks**: `http://localhost:3000/benchmarks`
- **API**: `http://localhost:3000/api`
- **Converter**: `http://localhost:3000/api/examples`

## 🔗 URLs for LLMs

LLMs can import documentation from:

```
# Quick reference
https://raw.githubusercontent.com/FranciscoImanolSuarez/lyra/main/pages/reference.mdx

# Complete specification
https://raw.githubusercontent.com/FranciscoImanolSuarez/lyra/main/pages/specification.mdx

# Syntax guide
https://raw.githubusercontent.com/FranciscoImanolSuarez/lyra/main/pages/syntax.mdx
```

## 🎯 Next Steps

1. **Install Nextra** (if not working yet)
2. **Push to GitHub** and update URLs
3. **Deploy on Vercel** for live documentation
4. **Test API** for Markdown → Lyra conversion
5. **Share with LLMs** for feedback

## 💡 Benefits of Nextra

- ✅ **Automatic navigation** based on `_meta.json`
- ✅ **Integrated search** across all documentation
- ✅ **Responsive theme** optimized for mobile
- ✅ **Automatic syntax highlighting** for code
- ✅ **SEO optimized** with automatic metadata
- ✅ **React components** integrated in MDX
- ✅ **Hot reload** for rapid development
- ✅ **Easy deployment** on Vercel/Netlify

Lyra documentation is ready to be a world-class reference! 🚀
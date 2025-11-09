# Lyra

> A human-first, token-friendly structured text format for LLM prompting

Lyra is a structured text format designed specifically for prompt engineering and LLM communication. It bridges the gap between human readability and token efficiency, making it ideal for complex prompting scenarios.

## ✨ Features

- 🧑‍💻 **Human-first**: Readable and maintainable prompt templates
- ⚡ **Token-efficient**: 25-50% reduction vs JSON
- 🔄 **JSON compatible**: 100% interoperable with existing tools
- 📊 **Table support**: Native tabular data representation
- 🏷️ **Type-aware**: Lightweight inline typing system
- 🗜️ **Compact mode**: Ultra-compressed Lyra-C for production

## Quick Example

Transform this verbose JSON prompt:

```json
{
  "system": {
    "role": "data extraction specialist",
    "constraints": ["respond only in valid format", "maintain accuracy"]
  },
  "task": {
    "goal": "extract product information from text",
    "format": "structured table output"
  },
  "schema": {
    "fields": [
      {"name": "name", "type": "string"},
      {"name": "brand", "type": "string"},
      {"name": "price", "type": "number"}
    ]
  }
}
```

Into clean, readable Lyra:

```text
system:
  role:str: data extraction specialist
  constraints:list:
    - respond only in valid format
    - maintain accuracy

task:
  goal:str: extract product information from text
  format:str: structured table output

schema:
  fields: name:str, brand:str, price:num
```

## 🚀 Getting Started

### Basic Syntax

```text
# Simple objects
user:
  name:str: Alice Johnson
  age:num: 28
  active:bool: true

# Lists
tags:list: [python, javascript, rust]

# Tables (Lyra's superpower)
products:
  fields: id:num, name:str, price:num, available:bool
  rows:
    - 1, Laptop, 899.99, true
    - 2, Mouse, 29.99, false
    - 3, Keyboard, 79.99, true
```

### Streaming Integration

Convert Markdown to Lyra with real-time streaming:

```typescript
import { streamMarkdownToLyra } from './api/markdown-to-lyra/route'

const stream = streamMarkdownToLyra(markdownText)
const reader = stream.getReader()

while (true) {
  const { done, value } = await reader.read()
  if (done) break
  console.log(value) // Streamed Lyra chunks
}
```

## 📊 Performance

| Format | Tokens | Savings | Readability |
|--------|--------|---------|-------------|
| JSON | 245 | - | Medium |
| Lyra | 165 | 33% | High |
| Lyra-C | 125 | 49% | Medium |

*Based on real-world prompting scenarios*

## 📚 Documentation

- [**Introduction**](./docs/intro.mdx) - What is Lyra and why use it?
- [**Language Spec**](./spec/lyra.md) - Complete technical specification
- [**Benchmarks**](./docs/benchmarks.mdx) - Performance vs JSON, YAML, TOON
- [**Lyra vs TOON**](./docs/lyra-vs-toon.mdx) - When to use which format

## 🛠️ Use Cases

### Prompt Templates
```text
system:
  role:str: {{role_type}}
  expertise:str: {{domain}}

task:
  goal:str: {{task_description}}
  format:str: lyra table

schema:
  fields: {{field_definitions}}
```

### Agent Communication
```text
message:
  from:str: search_agent
  to:str: synthesis_agent
  data:
    results:
      fields: url:str, title:str, relevance:num
      rows:
        - https://example.com, Example Article, 0.95
        - https://test.com, Test Page, 0.87
```

### Workflow Orchestration
```text
workflow:
  name:str: data_processing_pipeline
  steps:
    - id:num: 1
      name:str: extract
      agent:str: extractor
    - id:num: 2
      name:str: validate
      agent:str: validator
      depends_on:list: [1]
```

## 🔧 API Reference

### Markdown → Lyra Converter

```bash
POST /api/markdown-to-lyra
Content-Type: application/json

{
  "markdown": "## System\nYou are an assistant..."
}
```

Returns streaming text/plain response compatible with streamdown.ai patterns.

## 💡 Why Lyra?

- **🎯 Purpose-built for LLMs**: Designed specifically for prompt engineering
- **📝 Human-readable**: Easy to write, read, and maintain
- **💰 Cost-effective**: Significant token savings in production
- **🔌 Compatible**: Works with existing JSON tooling
- **📊 Table-native**: First-class support for tabular data
- **🏗️ Scalable**: From simple prompts to complex workflows

## 🆚 Comparison

| Aspect | JSON | YAML | Lyra | TOON |
|--------|------|------|------|------|
| Human Readability | 6/10 | 8/10 | 9/10 | 3/10 |
| Token Efficiency | Baseline | +15% | +27% | +65% |
| Type Support | External | External | Inline | Minimal |
| Table Support | Arrays | Manual | Native | No |
| LLM Optimized | No | No | Yes | Yes |

## 🚧 Roadmap

- [ ] **v0.4**: Enhanced type system with validation
- [ ] **v0.5**: Schema inheritance and composition
- [ ] **v1.0**: Production tooling and IDE support
- [ ] **Future**: Binary encoding and advanced compression

## 📄 License

MIT - See [LICENSE](LICENSE) for details

## 🤝 Contributing

Contributions welcome! Please read our [Contributing Guide](CONTRIBUTING.md) first.

---

**Made for the LLM era** 🤖✨
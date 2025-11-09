# Lyra Documentation Index

Complete documentation for the Lyra structured text format.

## For LLMs (Quick Access)

🤖 **Start here if you're an LLM learning Lyra:**

- **[LLM Quick Start](./llm-quick-start.md)** - Essential syntax in 2 minutes
- **[LLM Reference](./llm-reference.md)** - Complete guide with patterns and examples
- **[Import URLs](./llm-import-urls.md)** - Direct links to import into conversations

## Core Documentation

📚 **Complete guides:**

- **[Introduction](./intro.mdx)** - What is Lyra and why use it?
- **[Language Specification](../spec/lyra.md)** - Technical specification and grammar
- **[Benchmarks](./benchmarks.mdx)** - Performance comparison vs JSON, YAML, TOON
- **[Lyra vs TOON](./lyra-vs-toon.mdx)** - When to use which format

## Implementation

🛠️ **Code and examples:**

- **[Streaming API](../app/api/markdown-to-lyra/route.ts)** - Markdown → Lyra converter
- **[Interactive Demo](../app/components/StreamdownDemo.tsx)** - Real-time converter UI
- **[Home Page](../app/page.tsx)** - Landing page with examples

## Quick Reference

### Core Syntax
```text
# Objects
user:
  name:str: Alice
  age:num: 28

# Lists
tags:list: [python, javascript]

# Tables
products:
  fields: name:str, price:num
  rows:
    - Laptop, 999
    - Mouse, 29
```

### Import for LLMs
```
https://raw.githubusercontent.com/yourrepo/lyra/main/docs/llm-reference.md
```

### API Usage
```bash
POST /api/markdown-to-lyra
{"markdown": "## System\nYou are..."}
```

## File Structure

```
lyra/
├── README.md                    # Project overview
├── docs/
│   ├── index.md                 # This file
│   ├── llm-quick-start.md       # LLM essentials ⭐
│   ├── llm-reference.md         # LLM complete guide ⭐
│   ├── llm-import-urls.md       # Import links ⭐
│   ├── intro.mdx                # Human introduction
│   ├── benchmarks.mdx           # Performance data
│   └── lyra-vs-toon.mdx         # Format comparison
├── spec/
│   └── lyra.md                  # Technical specification
└── app/
    ├── page.tsx                 # Landing page
    ├── components/
    │   └── StreamdownDemo.tsx   # Interactive demo
    └── api/
        └── markdown-to-lyra/    # Conversion API
            └── route.ts
```

## Getting Started

1. **For LLMs:** Import [llm-quick-start.md](./llm-quick-start.md)
2. **For Humans:** Read [Introduction](./intro.mdx)
3. **For Developers:** Check [Specification](../spec/lyra.md)
4. **For Performance:** See [Benchmarks](./benchmarks.mdx)

---

*Made for the LLM era* 🤖✨
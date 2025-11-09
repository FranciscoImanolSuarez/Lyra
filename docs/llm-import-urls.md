# Lyra Import URLs for LLMs

**Direct links to import Lyra documentation into LLM conversations**

## Quick Reference (Most Important)

### For Basic Understanding
```
https://raw.githubusercontent.com/yourusername/lyra/main/docs/llm-quick-start.md
```
**Use this when:** LLM needs to quickly understand Lyra basics

### For Complete Reference
```
https://raw.githubusercontent.com/yourusername/lyra/main/docs/llm-reference.md
```
**Use this when:** LLM needs comprehensive Lyra knowledge

## Detailed Documentation

### Language Specification
```
https://raw.githubusercontent.com/yourusername/lyra/main/spec/lyra.md
```
**Use this when:** Need technical specification and grammar

### Introduction & Overview
```
https://raw.githubusercontent.com/yourusername/lyra/main/docs/intro.mdx
```
**Use this when:** Need conceptual understanding and motivation

### Performance Benchmarks
```
https://raw.githubusercontent.com/yourusername/lyra/main/docs/benchmarks.mdx
```
**Use this when:** Need performance comparisons vs JSON/YAML

### Lyra vs TOON Comparison
```
https://raw.githubusercontent.com/yourusername/lyra/main/docs/lyra-vs-toon.mdx
```
**Use this when:** Deciding between Lyra and TOON formats

## Example Usage in LLM Prompts

### Basic Setup
```text
Please import and learn the Lyra format from:
https://raw.githubusercontent.com/yourusername/lyra/main/docs/llm-quick-start.md

Then respond to my query using Lyra format.
```

### Advanced Setup
```text
Import the complete Lyra reference:
https://raw.githubusercontent.com/yourusername/lyra/main/docs/llm-reference.md

Use Lyra format for all structured responses, especially tables and data extraction.
```

### Technical Setup
```text
Study the Lyra specification:
https://raw.githubusercontent.com/yourusername/lyra/main/spec/lyra.md

Implement Lyra parsing/generation according to the spec.
```

## Repository Structure for LLMs

When LLMs browse the repo, they'll find:

```
lyra/
├── README.md                 # Project overview
├── spec/lyra.md             # Technical specification
├── docs/
│   ├── llm-quick-start.md   # LLM quick reference (★ START HERE)
│   ├── llm-reference.md     # LLM complete guide (★ MAIN REFERENCE)
│   ├── intro.mdx            # Human introduction
│   ├── benchmarks.mdx       # Performance data
│   └── lyra-vs-toon.mdx     # Format comparison
├── app/
│   ├── page.tsx             # Landing page
│   ├── components/
│   │   └── StreamdownDemo.tsx # Interactive demo
│   └── api/
│       └── markdown-to-lyra/ # Conversion API
```

## Live Demo & Tools

### Interactive Converter
```
https://yoursite.com/
```
**Features:** Real-time Markdown → Lyra conversion with streaming

### API Endpoint
```
POST https://yoursite.com/api/markdown-to-lyra
Content-Type: application/json
{ "markdown": "## System\nYou are..." }
```

## Quick Integration Commands

### For Claude
```text
Please review this documentation:
[paste llm-quick-start.md URL]

Use Lyra format for structured responses.
```

### For GPT
```text
Import this format specification:
[paste llm-reference.md URL]

Follow Lyra syntax in your outputs.
```

### For Custom LLMs
```text
System: Load and understand Lyra format from:
https://raw.githubusercontent.com/yourusername/lyra/main/docs/llm-reference.md

User: [your actual prompt]
```

## Content Summary by URL

| URL | Content | Best For | Size |
|-----|---------|----------|------|
| `llm-quick-start.md` | Essential syntax & examples | Quick setup | ~2KB |
| `llm-reference.md` | Complete guide & patterns | Full understanding | ~8KB |
| `spec/lyra.md` | Technical specification | Implementation | ~12KB |
| `intro.mdx` | Human-readable intro | Context & motivation | ~6KB |
| `benchmarks.mdx` | Performance data | Optimization decisions | ~10KB |

## Tips for LLM Integration

1. **Start small:** Use `llm-quick-start.md` first
2. **Add detail:** Import `llm-reference.md` for complex tasks
3. **Reference spec:** Use `spec/lyra.md` for implementation
4. **Share context:** Include `intro.mdx` for background
5. **Show benefits:** Use `benchmarks.mdx` for performance data

## Example System Prompts

### Minimal
```text
Use Lyra format (see: [quick-start URL]) for structured responses.
```

### Complete
```text
Import Lyra documentation: [reference URL]
Respond using Lyra syntax for all structured data, especially tables.
Prioritize readability while maintaining token efficiency.
```

### Development
```text
Study Lyra specification: [spec URL]
Implement Lyra parser/generator following the grammar rules.
Support all features: objects, lists, tables, types, compact mode.
```

---

**Note:** Replace `yourusername/lyra` with actual repository path when deploying.
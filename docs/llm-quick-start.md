# Lyra Quick Start for LLMs

**TL;DR: Lyra is like YAML but optimized for LLM prompting with native table support and inline typing.**

## Instant Examples

### Simple Object
```text
product:
  name:str: iPhone 15 Pro
  price:num: 999
  available:bool: true
  colors:list: [black, white, blue]
```

### Table (Best for repeated data)
```text
products:
  fields: name:str, price:num, category:str, rating:num
  rows:
    - iPhone 15 Pro, 999, smartphone, 4.8
    - MacBook Pro, 1999, laptop, 4.7
    - AirPods Pro, 249, audio, 4.6
```

### Complete Prompt Response
```text
system:
  role:str: data extractor
  expertise:str: e-commerce analysis

task:
  goal:str: extract product information from text
  output_format:str: lyra table

extracted_products:
  fields: name:str, brand:str, price:num, category:str
  rows:
    - iPhone 15 Pro, Apple, 999, smartphone
    - Galaxy S24, Samsung, 899, smartphone

summary:
  total_products:num: 2
  avg_price:num: 949
  categories:list: [smartphone]
```

## Type Reference
- `str` = string
- `num` = number
- `bool` = true/false
- `date` = 2024-01-15
- `list` = array
- `obj` = nested object

## Table vs Object Decision
- **Use tables** for: Multiple similar items, data with same structure
- **Use objects** for: Single items, varying structures, nested data

## Common Mistakes to Avoid
❌ `- 1, "Alice", true` (quotes in table)
✅ `- 1, Alice, true` (no quotes needed)

❌ `field: type: value` (spaces around colons)
✅ `field:type: value` (no space before type)

❌ Mixed indentation
✅ Consistent 2-space indentation

## When Responding in Lyra
1. Start with clear structure
2. Use tables for repeated data
3. Include type annotations
4. Keep it readable but concise
5. End with summary/metadata if helpful

**Ready to use Lyra? Just follow the patterns above!**
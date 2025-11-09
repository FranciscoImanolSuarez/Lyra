# Lyra Language Specification v0.3

## Introduction

Lyra is a structured text format designed for prompt engineering and LLM communication. It prioritizes human readability while maintaining token efficiency and complete JSON interoperability. Lyra serves as a "human-first, token-friendly" dialect for structured prompting.

## Design Philosophy

### Core Principles

1. **Human Readability**: Primary concern is developer/prompt engineer experience
2. **Token Efficiency**: Secondary optimization for LLM token consumption
3. **Structure by Indentation**: YAML-inspired hierarchical organization
4. **Type Awareness**: Lightweight typing system for schema clarity
5. **Compactness Option**: Lyra-C mode for production token savings
6. **Universal Compatibility**: 100% convertible to/from JSON

### Target Use Cases

- LLM prompt templates and contracts
- Agent-to-agent communication protocols
- Structured data exchange in AI pipelines
- Configuration and schema definition
- Workflow orchestration descriptions

## Basic Syntax

### Objects

```text
user:
  name:str: Alice Johnson
  age:num: 28
  active:bool: true
  created:date: 2024-01-15
```

### Lists

```text
languages:list:
  - Python
  - TypeScript
  - Rust

scores:
  - name:str: Math
    value:num: 95
  - name:str: Science
    value:num: 87
```

### Tables

Tables use `fields:` to define column schema and `rows:` for data:

```text
products:
  fields: id:num, name:str, price:num, available:bool
  rows:
    - 1, Laptop, 899.99, true
    - 2, Mouse, 25.50, false
    - 3, Keyboard, 75.00, true
```

### Prompt Blocks

Standard prompt structure using reserved block names:

```text
system:
  role:str: data extraction specialist
  constraints:list:
    - respond only in valid Lyra format
    - maintain original data accuracy

task:
  goal:str: extract product information from text
  format:str: structured table output

schema:
  fields: name:str, brand:str, price:num, category:str

input:str: >
  Looking at the Apple MacBook Pro 14-inch for $1,999
  and the Dell XPS 13 laptop priced at $1,299...

output:
  products:
    fields: name:str, brand:str, price:num, category:str
    rows:
      - MacBook Pro 14-inch, Apple, 1999, laptop
      - XPS 13, Dell, 1299, laptop
```

## Type System

### Basic Types

- `str`: String/text values
- `num`: Numeric values (integer or decimal)
- `bool`: Boolean (true/false)
- `date`: Date values (ISO format recommended)
- `list`: Array/list of items
- `obj`: Object/dictionary

### Type Syntax

```text
# Inline typing
field:type: value

# Schema definitions
fields: id:num, name:str, active:bool

# Nested objects
user:obj:
  profile:
    name:str: John
    settings:obj:
      theme:str: dark
      notifications:bool: true
```

### Type Inference

When types are omitted, basic inference applies:

```text
user:
  name: John Doe        # inferred as str
  age: 25              # inferred as num
  active: true         # inferred as bool
  tags:                # inferred as list
    - developer
    - typescript
```

## Lyra-C (Compact Mode)

Lyra-C optimizes for token efficiency by using aliases and compressed syntax:

### Standard Lyra
```text
system:
  role:str: data extractor
  constraints:list:
    - maintain accuracy
    - use structured format

task:
  goal:str: extract entities from text
  output_format:str: lyra table

schema:
  fields: name:str, role:str, organization:str
```

### Lyra-C Equivalent
```text
sys:
  r:s: data extractor
  c:l: [maintain accuracy, use structured format]

tsk:
  g:s: extract entities from text
  fmt:s: lyra table

sch:
  f: n:s,r:s,o:s
```

### Compression Rules

1. **Block aliases**: `system` → `sys`, `task` → `tsk`, `schema` → `sch`
2. **Field aliases**: `role` → `r`, `goal` → `g`, `fields` → `f`
3. **Type shortcuts**: `str` → `s`, `num` → `n`, `bool` → `b`, `list` → `l`
4. **Array syntax**: `[item1, item2]` instead of indented lists
5. **Comma separation**: `field1:type,field2:type` for compact schemas

## JSON Conversion

### Lyra to JSON

```text
# Lyra
product:
  name:str: ThinkPad X1
  specs:
    cpu:str: Intel i7
    ram:num: 16
    storage:list:
      - 512GB SSD
      - 1TB HDD
```

```json
{
  "product": {
    "name": "ThinkPad X1",
    "specs": {
      "cpu": "Intel i7",
      "ram": 16,
      "storage": ["512GB SSD", "1TB HDD"]
    }
  }
}
```

### JSON to Lyra

```json
{
  "users": [
    {"id": 1, "name": "Alice", "active": true},
    {"id": 2, "name": "Bob", "active": false}
  ]
}
```

```text
users:
  fields: id:num, name:str, active:bool
  rows:
    - 1, Alice, true
    - 2, Bob, false
```

## Error Tolerance

Lyra parsers should handle common formatting inconsistencies:

### Acceptable Variations

```text
# Mixed indentation (tabs/spaces)
user:
    name: Alice
	age: 25

# Optional trailing commas
tags:list:
  - python,
  - javascript,

# Flexible spacing
product : name : Laptop

# Quote variations
message:str: "Hello World"
message:str: 'Hello World'
message:str: Hello World
```

## Grammar (Simplified BNF)

```bnf
document      ::= block*
block         ::= identifier ":" [type] ":" value
type          ::= "str" | "num" | "bool" | "date" | "list" | "obj"
value         ::= primitive | object | array | table
object        ::= NEWLINE INDENT block+ DEDENT
array         ::= NEWLINE INDENT ("- " value)+ DEDENT
table         ::= NEWLINE INDENT "fields:" field_list NEWLINE "rows:" row_list
field_list    ::= identifier ":" type ("," identifier ":" type)*
row_list      ::= NEWLINE INDENT ("- " value_list)+ DEDENT
primitive     ::= string | number | boolean | date
```

## Reserved Keywords

- `system`, `task`, `schema`, `input`, `output` (prompt blocks)
- `fields`, `rows` (table structure)
- `str`, `num`, `bool`, `date`, `list`, `obj` (types)

## Version History

- **v0.1**: Basic object/array syntax
- **v0.2**: Type annotations and table support
- **v0.3**: Lyra-C compact mode and prompt blocks
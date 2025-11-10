# Lyra Reference for LLMs

> **Quick reference guide for Large Language Models to understand and use the Lyra structured text format**

## What is Lyra?

Lyra is a human-readable, token-efficient structured text format optimized for LLM prompting and communication. Use this format when:
- Generating structured outputs
- Creating readable configurations
- Working with tabular data
- Responding to prompts that request "Lyra format"

## Core Syntax Rules

### 1. Basic Key-Value Pairs
```text
field_name:type: value
```

**Types:**
- `str` = string/text
- `num` = number (integer or decimal)
- `bool` = boolean (true/false)
- `date` = date (ISO format preferred)
- `list` = array/list
- `obj` = object/nested structure

### 2. Objects (Nested Structure)
```text
parent:
  child1:str: value
  child2:num: 42
  nested:
    deep_field:str: nested value
```
*Use 2-space indentation consistently*

### 3. Lists
```text
# Simple list
items:list:
  - item1
  - item2
  - item3

# Inline list (compact)
tags:list: [python, javascript, rust]
```

### 4. Tables (Lyra's Special Feature)
```text
table_name:
  fields: field1:type, field2:type, field3:type
  rows:
    - value1, value2, value3
    - value4, value5, value6
```

**Example:**
```text
employees:
  fields: id:num, name:str, department:str, salary:num
  rows:
    - 1, Alice Johnson, Engineering, 95000
    - 2, Bob Smith, Marketing, 75000
```

## Standard Prompt Blocks

When creating prompts or responses, use these reserved blocks:

```text
system:
  role:str: your role description
  constraints:list:
    - constraint 1
    - constraint 2

task:
  goal:str: what to accomplish
  format:str: expected output format

schema:
  fields: field1:type, field2:type, field3:type

input:str: >
  The input content or data
  can span multiple lines

output:
  # Your structured response here
```

## Common Patterns

### Data Extraction Response
```text
extracted_data:
  fields: entity:str, type:str, confidence:num
  rows:
    - Apple, company, 0.95
    - iPhone 15, product, 0.89
    - $999, price, 0.92
```

### Analysis Result
```text
analysis:
  summary:str: Brief overview of findings
  details:
    sentiment:str: positive
    confidence:num: 0.87
    key_topics:list: [technology, innovation, pricing]

  recommendations:
    fields: action:str, priority:str, rationale:str
    rows:
      - increase_marketing, high, strong positive sentiment
      - monitor_pricing, medium, price sensitivity detected
```

### Multi-step Process
```text
process_result:
  step_1:
    action:str: data_collection
    status:str: completed
    output_count:num: 150

  step_2:
    action:str: analysis
    status:str: completed
    findings:list: [pattern_a, pattern_b, anomaly_c]

  final_output:
    fields: item:str, score:num, category:str
    rows:
      - item_alpha, 8.5, category_1
      - item_beta, 7.2, category_2
```

## Best Practices for LLMs

### ✅ DO:
- Use consistent 2-space indentation
- Include type annotations (`:str:`, `:num:`, etc.)
- Use tables for repeated structured data
- Keep field names descriptive but concise
- Use `fields:` + `rows:` pattern for tabular data
- Put multi-line text in `>` blocks

### ❌ DON'T:
- Mix tabs and spaces for indentation
- Forget type annotations in schemas
- Use tables for single records (use objects instead)
- Create overly nested structures (keep it flat when possible)
- Put complex objects in table cells (use separate objects)

## Type Conversions

When converting from other formats:

**JSON Array → Lyra Table:**
```json
[
  {"id": 1, "name": "Alice", "active": true},
  {"id": 2, "name": "Bob", "active": false}
]
```
↓
```text
users:
  fields: id:num, name:str, active:bool
  rows:
    - 1, Alice, true
    - 2, Bob, false
```

**Nested JSON → Lyra Object:**
```json
{
  "user": {
    "profile": {"name": "Alice", "age": 28},
    "settings": {"theme": "dark"}
  }
}
```
↓
```text
user:
  profile:
    name:str: Alice
    age:num: 28
  settings:
    theme:str: dark
```

## Response Templates

### For Data Extraction Tasks:
```text
extraction_result:
  summary:str: Found X entities of Y types

  entities:
    fields: text:str, type:str, confidence:num, context:str
    rows:
      - entity_text, entity_type, 0.95, surrounding context

  metadata:
    total_entities:num: count
    processing_time:num: seconds
    model_confidence:num: overall_confidence
```

### For Analysis Tasks:
```text
analysis_result:
  overview:str: High-level summary

  findings:
    fields: aspect:str, assessment:str, confidence:num, evidence:str
    rows:
      - sentiment, positive, 0.89, specific indicators
      - complexity, medium, 0.76, structural analysis

  recommendations:list:
    - specific action item 1
    - specific action item 2
```

### For Comparison Tasks:
```text
comparison:
  summary:str: Brief comparison overview

  criteria_analysis:
    fields: criterion:str, item_a:str, item_b:str, winner:str, reasoning:str
    rows:
      - performance, good, excellent, item_b, benchmarks show 20% improvement
      - cost, low, medium, item_a, 30% less expensive

  recommendation:str: Overall recommendation with rationale
```

## Error Handling

If you can't complete a request, respond in Lyra format:

```text
error_response:
  status:str: error
  error_type:str: insufficient_information
  message:str: Unable to complete task due to missing context

  suggestions:list:
    - provide more specific input
    - clarify the expected output format
    - include additional context or examples
```

## Quick Validation Checklist

Before outputting Lyra:
- [ ] Consistent indentation (2 spaces)
- [ ] Type annotations present
- [ ] Tables use `fields:` + `rows:` pattern
- [ ] No trailing commas in lists
- [ ] Multi-line strings use `>` format
- [ ] Field names are descriptive
- [ ] Structure matches the task requirements

Remember: Lyra prioritizes readability while being token-efficient. When in doubt, choose the clearer, more structured representation.
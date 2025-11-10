# 🎓 Lyra Learning Path: De Cero a Experto

## 📍 Roadmap Completo

```lyra
learning_path:
  duration:duration: 2-4 horas
  difficulty:str[beginner,intermediate,advanced]: progressive

  modules:
    - level:str: foundation
      time:duration: 30min
      topics:list: [syntax_basics, types, simple_structures]

    - level:str: practical
      time:duration: 1h
      topics:list: [tables, prompting, real_examples]

    - level:str: advanced
      time:duration: 1-2h
      topics:list: [optimization, patterns, production]
```

---

## 🟢 Nivel 1: Fundamentos (30 min)

### **Lección 1.1: Tu Primer Lyra**
```lyra
# ¡Hola, Lyra! 👋
saludo:
  mensaje:str: Hola mundo
  idioma:str: español
  activo:bool: true
```

**💡 Regla de oro:** `clave:tipo: valor`

### **Lección 1.2: Tipos Básicos**
```lyra
# Los 5 tipos esenciales
datos:
  nombre:str: Alice          # Texto
  edad:num: 28              # Número
  activa:bool: true         # Verdadero/falso
  registro:date: 2024-01-15 # Fecha
  tags:list: [dev, ai]      # Lista simple
```

**🎯 Ejercicio:** Crea tu perfil personal en Lyra

### **Lección 1.3: Estructuras Simples**
```lyra
# Objetos anidados
usuario:
  info:
    nombre:str: Alice
    edad:num: 28

  configuracion:
    tema:str: oscuro
    notificaciones:bool: true

# Listas de objetos
proyectos:list:
  - nombre:str: Web App
    lenguaje:str: TypeScript
  - nombre:str: API
    lenguaje:str: Python
```

---

## 🟡 Nivel 2: Práctico (1 hora)

### **Lección 2.1: Tablas Potentes**
```lyra
# ❌ JSON verboso (127 tokens)
{
  "employees": [
    {"id": 1, "name": "Alice", "salary": 75000, "active": true},
    {"id": 2, "name": "Bob", "salary": 80000, "active": false}
  ]
}

# ✅ Lyra optimizado (67 tokens) = 47% menos
empleados:
  fields: id:num, name:str, salary:num, active:bool
  rows:
    - 1, Alice, 75000, true
    - 2, Bob, 80000, false
```

### **Lección 2.2: Tu Primer Prompt LLM**
```lyra
# Estructura clásica de prompting
system:
  role:str: experto en análisis de datos
  constraints:list:
    - usa solo información proporcionada
    - sé preciso con números
    - responde en formato Lyra

task:
  goal:str: analizar ventas trimestrales
  format:str: resumen ejecutivo con métricas

data:
  ventas:
    fields: mes:str, ingresos:num, crecimiento:num
    rows:
      - enero, 120000, 15.5
      - febrero, 135000, 12.5
      - marzo, 150000, 11.1

output_schema:
  fields: metrica:str, valor:num, interpretacion:str
```

### **Lección 2.3: Casos Reales**
```lyra
# Extracción de entidades
extraction_task:
  system:
    role:str: NER specialist

  input:str: >
    Apple announced iPhone 15 for $899.
    Samsung Galaxy S24 costs $799.

  schema:
    fields: brand:str, product:str, price:num
```

---

## 🔴 Nivel 3: Avanzado (1-2 horas)

### **Lección 3.1: Optimización Extrema**
```lyra
# Lyra-C para producción
# Puede reducir hasta 60% de tokens

# Modo estándar (legible)
configuracion_usuario:
  perfil:
    nombre_completo:str: Alice Johnson
    correo_electronico:str: alice@example.com
    preferencias_tema:str: oscuro

# Modo Lyra-C (compacto)
cfg:{p:{n:s:Alice Johnson,e:s:alice@ex.co,t:s:dark}}
```

### **Lección 3.2: Patrones Avanzados**
```lyra
# Chain of Thought optimizado
reasoning:
  method:str: step_by_step
  context_window:num: 4000

  chain:
    - step:str: analyze_problem
      tokens_budget:num: 200
    - step:str: gather_evidence
      tokens_budget:num: 300
    - step:str: synthesize
      tokens_budget:num: 150

# Few-shot con templates
examples:
  template:
    input:str: "${question}"
    thinking:str: "${reasoning_steps}"
    answer:str: "${conclusion}"
```

### **Lección 3.3: Arquitecturas Complejas**
```lyra
# Multi-agent orchestration
agents:
  analyzer:
    role:str: data_analyst
    input_schema: sales_data
    output_schema: insights

  reporter:
    role:str: report_generator
    input_schema: insights
    output_schema: executive_summary

  workflow:
    - agent:str: analyzer
      input_source:str: user_data
    - agent:str: reporter
      input_source:str: analyzer.output
```

---

## 🎯 Ejercicios Prácticos

### **Ejercicio Básico: Catálogo de Productos**
```lyra
# Convierte este JSON a Lyra eficiente
# JSON original: 245 tokens

catalogo:
  meta:
    tienda:str: TechStore
    actualizado:date: 2024-01-15

  productos:
    fields: id:num, nombre:str, precio:num, stock:num, categoria:str
    rows:
      - 1, Laptop Gaming, 1299.99, 5, computadoras
      - 2, Mouse Wireless, 29.99, 50, accesorios
      - 3, Teclado Mecánico, 89.99, 12, accesorios

# Resultado: ~140 tokens (43% reducción)
```

### **Ejercicio Intermedio: Sistema de Evaluación**
```lyra
# Diseña un prompt para evaluar código
evaluacion_codigo:
  system:
    role:str: senior_developer
    expertise:list: [python, clean_code, best_practices]

  task:
    goal:str: evaluar calidad de código Python
    criteria:list:
      - legibilidad
      - eficiencia
      - mantenibilidad
      - adherencia a PEP8

  output_format:
    fields: criterio:str, puntuacion:num[1,10], comentarios:str
```

### **Ejercicio Avanzado: RAG Pipeline**
```lyra
# Diseña configuración para RAG
rag_system:
  retrieval:
    method:str: semantic_search
    top_k:num: 5
    threshold:num: 0.7

  generation:
    model:str: gpt-4
    max_tokens:num: 500
    context_injection:str: >
      Use only the provided context. If information
      is not available, say "No encontrado".

  evaluation:
    metrics:list: [relevance, accuracy, completeness]
    human_feedback:bool: true
```

---

## 📊 Cheat Sheet: Conversiones Rápidas

| **Desde** | **A Lyra** | **Ahorro** |
|-----------|------------|------------|
| `{"name": "value"}` | `name:str: value` | ~40% |
| `[{"id": 1}, {"id": 2}]` | `items: fields: id:num rows: - 1 - 2` | ~60% |
| XML nested | Indentación Lyra | ~50% |
| YAML verbose | Lyra tipado | ~30% |

## 🚀 Siguientes Pasos

1. **Practica** con ejemplos reales de tu dominio
2. **Experimenta** con el playground: `/playground.html`
3. **Mide** token reduction en tus casos de uso
4. **Contribuye** con nuevos patrones y ejemplos

**¡Felicidades! Ahora eres un experto en Lyra! 🎉**
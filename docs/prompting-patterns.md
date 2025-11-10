# 🎯 Lyra Prompting Patterns: Guía del Arquitecto LLM

## 🏗️ Patrones Fundamentales

### **Patrón 1: Prompt Clásico**
```lyra
# Estructura base para cualquier prompt
system:
  role:str: ${domain_expert}
  constraints:list:
    - be accurate and factual
    - use provided context only
    - respond in requested format

task:
  goal:str: ${primary_objective}
  context:str: ${background_info}
  format:str: ${output_format}

input:str: >
  ${user_data}

schema:
  fields: ${expected_fields}
```

### **Patrón 2: Few-Shot Learning**
```lyra
# Template para aprendizaje con ejemplos
learning:
  strategy:str: few_shot
  examples:num: ${shot_count}

  demonstrations:
    - input:str: "${example_input_1}"
      output:str: "${example_output_1}"
      reasoning:str: "${why_this_answer}"

    - input:str: "${example_input_2}"
      output:str: "${example_output_2}"
      reasoning:str: "${why_this_answer}"

  target:
    input:str: "${actual_input}"
    output:str: to_be_generated
```

### **Patrón 3: Chain of Thought**
```lyra
# Razonamiento paso a paso
reasoning:
  method:str: chain_of_thought
  verbosity:str[concise,detailed,verbose]: detailed

  process:
    - step:str: understand_problem
      question:str: "What exactly am I being asked?"
    - step:str: identify_knowns
      question:str: "What information do I have?"
    - step:str: plan_approach
      question:str: "How should I tackle this?"
    - step:str: execute
      question:str: "Let me work through it step by step"
    - step:str: verify
      question:str: "Does my answer make sense?"

  output_format:
    include_reasoning:bool: true
    show_steps:bool: true
```

## 🎨 Patrones por Dominio

### **📊 Análisis de Datos**
```lyra
data_analysis_prompt:
  system:
    role:str: senior data analyst
    expertise:list: [statistics, visualization, insights]

  task:
    goal:str: analyze dataset and extract insights
    focus_areas:list:
      - trends and patterns
      - statistical significance
      - business implications

  data:
    source:str: ${data_description}
    format:str: tabular
    schema:
      fields: ${column_definitions}

  output:
    insights:
      fields: finding:str, confidence:num[0,100], impact:str[low,medium,high]

    recommendations:
      fields: action:str, priority:num[1,5], rationale:str
```

### **🔍 Extracción de Entidades**
```lyra
entity_extraction:
  system:
    role:str: named entity recognition specialist
    accuracy:str: high_precision

  task:
    goal:str: extract structured information from text
    entities:list: ${target_entity_types}

  input:str: >
    ${unstructured_text}

  schema:
    entities:
      fields: type:str, value:str, confidence:num, span:str

  validation:
    rules:list:
      - entities must exist in input text
      - confidence >= 0.8 for inclusion
      - no duplicates allowed
```

### **💬 Conversational AI**
```lyra
conversation_template:
  system:
    role:str: helpful assistant
    personality:str: professional yet friendly
    memory_window:num: 10  # últimos 10 intercambios

  conversation:
    history:
      - turn:num: 1
        user:str: "${user_message_1}"
        assistant:str: "${assistant_response_1}"
      - turn:num: 2
        user:str: "${user_message_2}"
        assistant:str: "${assistant_response_2}"

  current_turn:
    user:str: "${current_user_message}"
    context:str: "${relevant_context}"

  response_guidelines:
    tone:str: match_user_tone
    length:str[brief,moderate,detailed]: moderate
    include_sources:bool: when_relevant
```

## 🚀 Patrones Avanzados

### **🔄 Multi-Agent Orchestration**
```lyra
multi_agent_system:
  orchestrator:
    strategy:str: sequential_processing
    error_handling:str: retry_with_fallback

  agents:
    researcher:
      role:str: information_gatherer
      input_schema: query_parameters
      output_schema: research_findings
      max_tokens:num: 1000

    analyzer:
      role:str: insight_generator
      input_schema: research_findings
      output_schema: analysis_results
      max_tokens:num: 800

    synthesizer:
      role:str: report_compiler
      input_schema: analysis_results
      output_schema: final_report
      max_tokens:num: 1200

  workflow:
    - agent:str: researcher
      input:str: "${user_query}"
      timeout:duration: 30s

    - agent:str: analyzer
      input:str: "${researcher.output}"
      timeout:duration: 45s

    - agent:str: synthesizer
      input:str: "${analyzer.output}"
      timeout:duration: 60s
```

### **🎯 Context Window Management**
```lyra
context_optimization:
  window_size:num: 4000  # tokens disponibles
  allocation:
    system_prompt:num: 200
    few_shot_examples:num: 800
    user_context:num: 1500
    output_buffer:num: 1500

  compression:
    method:str: semantic_summarization
    target_ratio:num: 0.6  # reducir 40%

  priority_content:list:
    - type:str: core_instructions
      min_tokens:num: 150
    - type:str: recent_context
      min_tokens:num: 300
    - type:str: examples
      min_tokens:num: 200
```

### **🔍 RAG (Retrieval Augmented Generation)**
```lyra
rag_prompt:
  retrieval:
    query:str: "${user_question}"
    top_k:num: 5
    similarity_threshold:num: 0.75

  context:
    sources:
      - id:str: doc_1
        content:str: "${retrieved_chunk_1}"
        relevance:num: 0.92
      - id:str: doc_2
        content:str: "${retrieved_chunk_2}"
        relevance:num: 0.87

  generation:
    task:str: answer question using only provided context
    constraints:list:
      - cite source IDs for claims
      - say "not found" if info unavailable
      - maintain factual accuracy

  answer_format:
    structure:str: claim + source + confidence
    example:str: "Sales increased 15% [doc_1] (confidence: high)"
```

## 📈 Optimización de Tokens

### **Técnica 1: Schema Reutilización**
```lyra
# ❌ Repetitivo (450 tokens)
productos_ineficiente:
  - producto_id:num: 1
    producto_nombre:str: Laptop
    producto_precio:num: 999
  - producto_id:num: 2
    producto_nombre:str: Mouse
    producto_precio:num: 25

# ✅ Optimizado (180 tokens) = 60% reducción
productos_eficiente:
  schema: id:num, nombre:str, precio:num
  data:
    - 1, Laptop, 999
    - 2, Mouse, 25
```

### **Técnica 2: Abbreviación Inteligente**
```lyra
# Lyra-C para producción crítica
cfg:{
  sys:{r:s:analyst,c:l:[accurate,fast]},
  tsk:{g:s:analyze_data,f:s:json},
  dat:{f:s:id:n,name:s,val:n,r:l:[1,Laptop,999],[2,Mouse,25]}
}

# Expansión automática disponible
```

## 🛠️ Herramientas de Validación

### **Template de Testing**
```lyra
prompt_test:
  metadata:
    version:str: 1.2
    author:str: prompt_engineer_name
    domain:str: ${application_domain}

  test_cases:
    - input:str: "${test_input_1}"
      expected_output:str: "${expected_result_1}"
      evaluation_criteria:list: [accuracy, completeness, format]

    - input:str: "${test_input_2}"
      expected_output:str: "${expected_result_2}"
      evaluation_criteria:list: [accuracy, completeness, format]

  performance_metrics:
    target_accuracy:num: 0.95
    max_tokens:num: 1000
    avg_response_time:duration: 3s
```

## 🎯 Best Practices Checklist

- [ ] **Estructura clara**: system → task → input → schema
- [ ] **Tipos explícitos**: Siempre especificar `:str`, `:num`, etc.
- [ ] **Constraints definidos**: Lista de reglas y limitaciones
- [ ] **Schema de output**: Formato esperado bien definido
- [ ] **Ejemplos incluidos**: Few-shot cuando sea apropiado
- [ ] **Token budget**: Considerar límites de context window
- [ ] **Validación**: Criterios de éxito medibles
- [ ] **Fallbacks**: Qué hacer ante errores o ambigüedad

## 🚀 Próximos Patrones

- **Graph RAG**: Navegación de knowledge graphs
- **Tool Calling**: Integración con APIs externas
- **Memory Systems**: Persistencia entre conversaciones
- **Multi-modal**: Integración texto + imágenes
- **Streaming**: Patrones para respuestas progresivas
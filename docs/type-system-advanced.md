# 🔬 Lyra Advanced Type System: Edge Cases & Extensions

## 🎯 Core Type Extensions

### **Enhanced Primitive Types**

#### **String Types with Validation**
```lyra
# Strings with validation and constraints
user_data:
  # Email validation
  email:email: user@example.com

  # URLs with specific protocol
  website:url[https]: https://secure-site.com

  # Strings with length limits (min: 3, max: 20 characters)
  username:str[3,20]: alice_johnson

  # Enum strings - only allowed values
  status:str[active,inactive,suspended,pending]: active

  # Regex patterns for custom formats
  phone:regex[^\+\d{1,3}\-\d{3,14}$]: +1-555-123-4567

  # Specific format with pattern
  sku:str[pattern:ABC-\d{4}]: ABC-1234
```

#### **Numeric Types with Constraints**
```lyra
# Numbers with ranges and validations
analytics:
  # Integers with range (min: 0, max: 150)
  age:int[0,150]: 28

  # Decimals with precision (2 decimal places)
  price:decimal[2]: 99.99

  # Percentages (range: 0-100)
  completion:percent: 85.5

  # Ratios (range: 0-1)
  conversion_rate:ratio: 0.157

  # Positive numbers only
  quantity:positive_int: 5

  # Currency with ISO code
  budget:currency[USD]: 15000.00
```

#### **Temporal Types**
```lyra
# Advanced temporal types
time_tracking:
  # Timestamp with specific timezone
  created_at:timestamp[UTC]: 2024-01-15T14:30:00Z

  # Date only (no time)
  birth_date:date: 1995-03-15

  # Time only (no date)
  daily_meeting:time: 09:30:00

  # Duration in readable format (2 hours, 30 min, 15 sec)
  session_length:duration: 2h30m15s

  # Relative period
  expires_in:relative_time: 30_days_from_now

  # Cron expression (Mon-Fri at 9:00 AM)
  schedule:cron: "0 9 * * MON-FRI"
```

---

## 🧩 Composite Types

### **Union Types**
```lyra
# Multiple possible types for a single field
flexible_data:
  # ID can be number OR string
  identifier:union[num,str]: 12345

  # Response can be success object OR error object
  api_response:union[success_obj,error_obj]:
    status:str: success
    data:obj: {...}

  # Configuration value that accepts multiple types
  setting_value:union[str,num,bool]: true
```

### **Optional Types**
```lyra
# Optional values (can be null)
user_profile:
  # REQUIRED field
  name:str: Alice Johnson

  # OPTIONAL fields (can be null)
  middle_name:optional[str]: null
  avatar_url:optional[url]: https://cdn.example.com/avatar.jpg
  bio:optional[str]: null

  # Optional with default value
  theme:optional[str][dark]: dark
```

### **Array Types with Constraints**
```lyra
# Typed arrays with special validations
collections:
  # Array of unique strings (no duplicates)
  tags:unique_array[str]: [ai, machine-learning, python]

  # Array with fixed size (exactly 2 elements)
  coordinates:fixed_array[num,2]: [40.7128, -74.0060]

  # Array with maximum size (up to 5 elements)
  top_skills:limited_array[str,5]: [python, javascript, sql]

  # Array of objects with defined schema
  team_members:typed_array[person_schema]:
    - name:str: Alice
      role:str: developer
    
    - name:str: Bob
      role:str: designer
```

---

## 🔗 Reference & Relationship Types

### **References & Foreign Keys**
```lyra
# References between entities (database relationships)
database_schema:
  users:
    fields: id:num, name:str, email:str, department_id:ref[departments.id]
    rows:
      - 1, Alice Johnson, alice@corp.com, 10
      - 2, Bob Smith, bob@corp.com, 20

  departments:
    fields: id:num, name:str, budget:num
    rows:
      - 10, Engineering, 2500000
      - 20, Marketing, 1200000

  # Automatic validation options
  validation:
    referential_integrity:bool: true    # Validates that refs exist
    cascade_deletes:bool: false          # No cascade deletion
```

### **Computed & Derived Types**
```lyra
# Dynamically calculated values
e_commerce:
  cart:
    items:
      - product_id:num: 1
        name:str: Laptop
        unit_price:num: 999.99
        quantity:num: 1
      
      - product_id:num: 2
        name:str: Mouse
        unit_price:num: 25.00
        quantity:num: 2

  # Automatically calculated fields
  totals:
    subtotal:computed[sum(items.unit_price * items.quantity)]: auto
    tax:computed[subtotal * 0.08]: auto
    total:computed[subtotal + tax]: auto

  # Statistical aggregations
  stats:
    item_count:computed[count(items)]: auto
    avg_price:computed[avg(items.unit_price)]: auto
```

---

## 🏗️ Custom Domain Types

### **Geographic Types**
```lyra
# Specialized geographic types
location_data:
  # GPS coordinates (6 decimal precision)
  headquarters:coordinates:
    latitude:decimal[6]: 40.712800
    longitude:decimal[6]: -74.006000
    altitude:optional[num]: 10

  # Structured postal address
  address:postal_address:
    street:str: 123 Main Street
    city:str: New York
    state:str[2]: NY                                    # 2-letter code
    postal_code:str[pattern:\d{5}(-\d{4})?]: 10001     # ZIP or ZIP+4 format
    country:str[ISO3166]: US                            # ISO country code

  # Timezone in IANA format
  timezone:tz: America/New_York
```

### **Financial Types**
```lyra
# Specialized financial types
financial_data:
  # Currency with ISO code
  price:money:
    amount:decimal[2]: 1299.99           # 2 decimal precision
    currency:str[ISO4217]: USD           # Currency code (USD, EUR, etc.)

  # Complete financial transaction
  transaction:financial_transaction:
    id:uuid: 123e4567-e89b-12d3-a456-426614174000
    amount:money: {amount: 500.00, currency: USD}
    type:str[debit,credit]: credit       # Debit or credit
    timestamp:timestamp: 2024-01-15T14:30:00Z
    account:str: ACC_123456

  # Financial metrics and ratios
  metrics:
    debt_to_equity:ratio[2]: 0.67        # Ratio with 2 decimals
    profit_margin:percentage[2]: 15.75   # Percentage with 2 decimals
```

### **Technical Types**
```lyra
# Specialized technical types
system_config:
  # Network configuration
  network:
    ip_address:ipv4: 192.168.1.100           # IPv4 address
    ip_range:cidr: 192.168.1.0/24            # CIDR notation
    mac_address:mac: 00:1B:44:11:3A:B7       # MAC address
    port:port_number: 8080                   # TCP/UDP port

  # Database configuration
  database:
    connection_string:db_uri: postgresql://user:pass@localhost:5432/mydb
    pool_size:positive_int[1,100]: 20        # Connection pool (1-100)
    timeout:duration: 30s                    # Timeout in seconds

  # API configuration
  api:
    endpoint:url: https://api.example.com/v1
    api_key:secret: ${API_KEY}               # Environment variable
    rate_limit:requests_per_minute: 1000     # Request limit
    version:semantic_version: 2.1.0          # Semantic versioning
```

---

## 🔀 Conditional & Dynamic Types

### **Conditional Types**
```lyra
# Types that change based on conditions
user_account:
  account_type:str[free,premium,enterprise]: premium

  # Available features depend on account type
  features:conditional_type:
    condition: account_type
    
    cases:
      # FREE plan
      free:
        storage:str: 5GB
        api_calls:num: 1000
        support:str: community

      # PREMIUM plan
      premium:
        storage:str: 100GB
        api_calls:num: 50000
        support:str: email
        advanced_analytics:bool: true

      # ENTERPRISE plan
      enterprise:
        storage:str: unlimited
        api_calls:num: unlimited
        support:str: 24/7_phone
        advanced_analytics:bool: true
        custom_integrations:bool: true
```

### **Polymorphic Types**
```lyra
# Polymorphic types (different structures based on type)
notification_system:
  notifications:polymorphic_array:
    # EMAIL notification
    - type:str: email
      recipient:email: user@example.com
      subject:str: Welcome!
      template:str: welcome_template

    # SMS notification
    - type:str: sms
      phone:phone_number: +1-555-123-4567
      message:str[max:160]: Your code is 123456

    # PUSH notification
    - type:str: push
      device_id:uuid: device_abc123
      title:str: New message
      payload:json: {"action": "open_app", "data": {...}}

    # SLACK notification
    - type:str: slack
      channel:str: #general
      webhook:url: https://hooks.slack.com/...
      blocks:array: [...]
```

---

## 🚨 Error Handling & Validation

### **Type Safety & Validation**
```lyra
# Robust type validation system
validation_config:
  strict_mode:bool: true                     # Strict mode enabled

  # Automatic type conversion
  type_coercion:
    strings_to_numbers:bool: true            # "123" -> 123 (allowed)
    numbers_to_strings:bool: false           # 123 -> "123" (not allowed)
    null_handling:str[strict,lenient]: strict

  # Validation rules
  validation_rules:
    required_fields:list: [id, name, created_at]
    unique_constraints:list: [email, username]
    range_validation:bool: true
    format_validation:bool: true

  # Error handling
  error_reporting:
    on_type_error:str: fail_with_location
    on_constraint_violation:str: fail_with_suggestion
    on_missing_required:str: fail_with_clear_message
```

### **Runtime Type Checking**
```lyra
# Runtime verification
runtime_checks:
  # Type guards
  type_guards:
    enable:bool: true
    performance_mode:str[strict,balanced,permissive]: balanced

  # Schema evolution
  schema_evolution:
    backward_compatibility:bool: true        # Maintain compatibility
    version_migration:bool: automatic        # Automatic migration
    deprecation_warnings:bool: true          # Deprecation warnings

  # Monitoring
  monitoring:
    type_error_logging:bool: true            # Type error logging
    performance_metrics:bool: true           # Performance metrics
    validation_timing:bool: true             # Validation timing
```

---

## 🔬 Advanced Patterns

### **Generic Types**
```lyra
# Reusable generic types
generic_schemas:
  # Generic paginated list (T = any type)
  paginated_list:generic[T]:
    items:array[T]: []
    pagination:
      page:num: 1
      per_page:num: 20
      total:num: 0
      has_more:bool: false

  # Generic API response (T = response data type)
  api_response:generic[T]:
    success:bool: true
    data:T: null
    error:optional[str]: null
    timestamp:timestamp: auto

# Example USAGE of generic types
user_list:typed[paginated_list[user]]:
  items:
    - id:num: 1
      name:str: Alice
    
    - id:num: 2
      name:str: Bob
  
  pagination:
    page:num: 1
    per_page:num: 20
    total:num: 2
    has_more:bool: false
```

### **Type Transformations**
```lyra
# Automatic type transformations
transformations:
  # Input processing
  input_processing:
    normalize_strings:transform[str]: trim_and_lowercase
    parse_dates:transform[str->date]: iso8601_parser
    sanitize_html:transform[str]: html_escape

  # Output formatting
  output_formatting:
    format_currency:transform[num->str]: usd_formatter
    humanize_duration:transform[duration->str]: human_readable
    localize_dates:transform[date->str]: user_locale

# Example USAGE of transformations
user_data:
  # Normalize string (remove whitespace)
  raw_name:str: "  Alice Johnson  "
  processed_name:transform[trim]: "Alice Johnson"

  # Parse string to date
  birth_date_input:str: "1995-03-15"
  birth_date:transform[str->date]: 1995-03-15

  # Format number as currency
  salary:num: 75000
  salary_display:transform[num->currency]: "$75,000.00"
```

---

## 📊 Performance Considerations

### **Type System Optimization**
```lyra
performance_config:
  # Type checking
  type_checking:
    compile_time:bool: true                            # Pre-validate schemas
    runtime:str[minimal,standard,strict]: standard     # Validation level
    caching:bool: true                                 # Cache results

  # Memory optimization
  memory_optimization:
    lazy_loading:bool: true                            # Load on demand
    type_pooling:bool: true                            # Reuse instances
    garbage_collection:bool: automatic                 # Automatic collection

  # Token efficiency
  token_efficiency:
    type_abbreviation:bool: true                       # Use short forms
    schema_compression:bool: true                      # Compress structures
    reference_optimization:bool: true                  # Optimize references
```

**🚀 Lyra's advanced type system provides enterprise flexibility while maintaining simplicity and token efficiency.**
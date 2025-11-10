// Lyra Syntax Highlighting Configuration
export const lyraSyntax = {
  name: 'lyra',
  aliases: ['lyra', 'lyra-c'],
  extensions: ['.lyra'],

  // Keywords and patterns
  keywords: {
    types: ['str', 'num', 'bool', 'date', 'datetime', 'time', 'duration', 'list', 'obj', 'null'],
    advanced_types: ['email', 'url', 'uuid', 'regex', 'currency', 'percentage', 'ratio'],
    constraints: ['pattern', 'min', 'max', 'required', 'unique', 'optional'],
    blocks: ['system', 'task', 'context', 'schema', 'input', 'output', 'examples'],
    boolean: ['true', 'false', 'yes', 'no']
  },

  // Token patterns
  tokenizer: {
    root: [
      // Comments
      [/#.*$/, 'comment'],
      [/###[\s\S]*?###/, 'comment.block'],
      [/##![\s\S]*?##!/, 'comment.doc'],

      // Field definitions with types
      [/^(\s*)([a-zA-Z_][a-zA-Z0-9_]*):([a-zA-Z_][a-zA-Z0-9_]*(?:\[[^\]]*\])?):/,
       ['', 'variable.name', 'type']],

      // Simple field assignments
      [/^(\s*)([a-zA-Z_][a-zA-Z0-9_]*):/, ['', 'variable.name']],

      // Types in brackets
      [/\[([^\]]+)\]/, 'type.constraint'],

      // String values
      [/"([^"\\]|\\.)*$/, 'string.invalid'],
      [/"/, 'string', '@string_double'],
      [/'([^'\\]|\\.)*$/, 'string.invalid'],
      [/'/, 'string', '@string_single'],

      // Numbers
      [/\d*\.\d+([eE][\-+]?\d+)?/, 'number.float'],
      [/0[xX][0-9a-fA-F]+/, 'number.hex'],
      [/\d+/, 'number'],

      // Boolean values
      [/\b(true|false|yes|no)\b/, 'keyword.control'],

      // Dates and timestamps
      [/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})/, 'string.date'],
      [/\d{4}-\d{2}-\d{2}/, 'string.date'],

      // Durations
      [/\d+[smhdy](\d+[smhdy])*/, 'string.duration'],

      // Special field names (table structure)
      [/\b(fields|rows)\b:/, 'keyword.control'],

      // List markers
      [/^\s*-/, 'punctuation.definition.list'],

      // Operators
      [/:/, 'operator'],
      [/,/, 'punctuation.separator'],

      // Whitespace
      [/[ \t\r\n]+/, ''],
    ],

    string_double: [
      [/[^\\"]+/, 'string'],
      [/\\./, 'string.escape'],
      [/"/, 'string', '@pop']
    ],

    string_single: [
      [/[^\\']+/, 'string'],
      [/\\./, 'string.escape'],
      [/'/, 'string', '@pop']
    ]
  },

  // Colors and styles
  colors: {
    'variable.name': '#9CDCFE',        // Field names - light blue
    'type': '#4EC9B0',                // Types - teal
    'type.constraint': '#C586C0',     // Constraints - purple
    'string': '#CE9178',              // Strings - orange
    'string.date': '#DCDCAA',         // Dates - yellow
    'string.duration': '#DCDCAA',     // Durations - yellow
    'number': '#B5CEA8',              // Numbers - light green
    'number.float': '#B5CEA8',        // Float numbers
    'number.hex': '#B5CEA8',          // Hex numbers
    'comment': '#6A9955',             // Comments - green
    'comment.block': '#6A9955',       // Block comments
    'comment.doc': '#608B4E',         // Doc comments
    'keyword.control': '#C586C0',     // Keywords - purple
    'operator': '#D4D4D4',            // Operators - light gray
    'punctuation.separator': '#D4D4D4', // Commas
    'punctuation.definition.list': '#DCDCAA' // List markers
  }
};

// Prism.js configuration for Lyra
export const prismLyraConfig = {
  'lyra': {
    'comment': [
      {
        pattern: /#.*$/m,
        greedy: true
      },
      {
        pattern: /###[\s\S]*?###/,
        greedy: true
      },
      {
        pattern: /##![\s\S]*?##!/,
        greedy: true,
        alias: 'doc-comment'
      }
    ],
    'field-definition': {
      pattern: /^(\s*)([a-zA-Z_][a-zA-Z0-9_]*):([a-zA-Z_][a-zA-Z0-9_]*(?:\[[^\]]*\])?):(.*)$/m,
      inside: {
        'field-name': /[a-zA-Z_][a-zA-Z0-9_]*/,
        'type': /[a-zA-Z_][a-zA-Z0-9_]*(?:\[[^\]]*\])?/,
        'operator': /:/,
        'value': /.+/
      }
    },
    'field-assignment': {
      pattern: /^(\s*)([a-zA-Z_][a-zA-Z0-9_]*):(.*)$/m,
      inside: {
        'field-name': /[a-zA-Z_][a-zA-Z0-9_]*/,
        'operator': /:/,
        'value': /.+/
      }
    },
    'type-constraint': {
      pattern: /\[([^\]]+)\]/,
      inside: {
        'punctuation': /[\[\]]/,
        'constraint': /[^\[\]]+/
      }
    },
    'boolean': /\b(?:true|false|yes|no)\b/,
    'number': /\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/,
    'datetime': /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})/,
    'date': /\d{4}-\d{2}-\d{2}/,
    'duration': /\d+[smhdy](?:\d+[smhdy])*/,
    'string': {
      pattern: /(["'])(?:\\[\s\S]|(?!\1)[^\\\r\n])*\1/,
      greedy: true
    },
    'table-keyword': /\b(?:fields|rows)\b(?=:)/,
    'list-marker': /^\s*-/m,
    'operator': /:/,
    'punctuation': /[,\[\]{}()]/
  }
};
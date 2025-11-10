#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { Command } from 'commander';
import yaml from 'js-yaml';
import chalk from 'chalk';

const program = new Command();

// Color scheme
const colors = {
  success: chalk.green,
  error: chalk.red,
  warning: chalk.yellow,
  info: chalk.blue,
  highlight: chalk.cyan,
  dim: chalk.gray
};

// CLI Configuration
program
  .name('lyra-convert')
  .description('🚀 Convert JSON, YAML, and XML files to Lyra format')
  .version('1.0.0')
  .argument('<input>', 'Input file')
  .option('-o, --output <file>', 'Output file (default: input.lyra)')
  .option('-f, --format <type>', 'Input format: json, yaml, auto', 'auto')
  .option('-c, --compact', 'Generate Lyra-C (compact) format')
  .option('-t, --tables', 'Optimize arrays as tables when possible', true)
  .option('--stats', 'Show token reduction statistics')
  .option('--indent <number>', 'Indentation spaces (default: 2)', '2');

program.parse();

const options = program.opts();
const inputPath = program.args[0];

if (!inputPath) {
  console.error(colors.error('❌ Error: Input file required'));
  process.exit(1);
}

class LyraConverter {
  constructor(options = {}) {
    this.options = {
      compact: false,
      tables: true,
      indent: parseInt(options.indent) || 2,
      ...options
    };
    this.stats = {
      originalTokens: 0,
      lyraTokens: 0,
      reduction: 0
    };
  }

  // Detect file format
  detectFormat(filePath, content) {
    if (this.options.format !== 'auto') {
      return this.options.format;
    }

    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.json') return 'json';
    if (ext === '.yaml' || ext === '.yml') return 'yaml';

    // Try parsing
    try {
      JSON.parse(content);
      return 'json';
    } catch {
      try {
        yaml.load(content);
        return 'yaml';
      } catch {
        return 'unknown';
      }
    }
  }

  // Parse input based on format
  parseInput(content, format) {
    switch (format) {
      case 'json': return JSON.parse(content);
      case 'yaml': return yaml.load(content);
      default: throw new Error(`Unsupported format: ${format}`);
    }
  }

  // Infer Lyra type from value
  inferType(value) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'boolean') return 'bool';
    if (typeof value === 'number') return 'num';
    if (typeof value === 'string') {
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) return 'datetime';
      if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'date';
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'email';
      if (/^https?:\/\//.test(value)) return 'url';
      return 'str';
    }
    if (Array.isArray(value)) return 'list';
    return 'obj';
  }

  // Check if array can be converted to table
  canBeTable(array) {
    if (!this.options.tables || !Array.isArray(array) || array.length < 2) {
      return false;
    }

    const firstItem = array[0];
    if (typeof firstItem !== 'object' || firstItem === null) return false;

    const firstKeys = Object.keys(firstItem);
    if (firstKeys.length === 0) return false;

    return array.every(item =>
      typeof item === 'object' &&
      item !== null &&
      Object.keys(item).length === firstKeys.length &&
      firstKeys.every(key => key in item)
    );
  }

  // Convert array to Lyra table format
  arrayToTable(array, baseIndent = 0) {
    const firstItem = array[0];
    const fields = Object.keys(firstItem);
    const indent = ' '.repeat(baseIndent);

    // Generate fields definition with types
    const fieldDefs = fields.map(field => {
      const sampleValue = firstItem[field];
      const type = this.inferType(sampleValue);
      return type ? `${field}:${type}` : field;
    }).join(', ');

    // Generate rows
    const rows = array.map(item =>
      fields.map(field => this.formatValue(item[field], true)).join(', ')
    );

    return `fields: ${fieldDefs}\n${indent}rows:\n${rows.map(row => `${indent}  - ${row}`).join('\n')}`;
  }

  // Format value based on type
  formatValue(value, inTable = false) {
    if (value === null || value === undefined) return 'null';
    if (typeof value === 'string') {
      if (inTable && !/[,\s]/.test(value) && !value.includes('"')) {
        return value;
      }
      return value;
    }
    if (typeof value === 'boolean') return value.toString();
    if (typeof value === 'number') return value.toString();
    if (Array.isArray(value)) {
      if (inTable) {
        return `[${value.map(v => this.formatValue(v, true)).join(', ')}]`;
      }
      return value.map(v => `- ${this.formatValue(v)}`).join('\n');
    }
    return String(value);
  }

  // Convert object to Lyra format
  objectToLyra(obj, level = 0) {
    if (!obj || typeof obj !== 'object' || obj === null) {
      return this.formatValue(obj);
    }

    const baseIndent = ' '.repeat(level);
    const nextIndent = ' '.repeat(level + this.options.indent);
    const entries = Object.entries(obj);

    return entries.map(([key, value]) => {
      const type = this.inferType(value);
      const typeAnnotation = type ? `:${type}` : '';

      if (Array.isArray(value) && this.canBeTable(value)) {
        // Table format
        const tableStr = this.arrayToTable(value, level + this.options.indent);
        return `${baseIndent}${key}:\n${nextIndent}${tableStr.replace(/\n/g, `\n${nextIndent}`)}`;
      } else if (Array.isArray(value)) {
        // List format
        if (value.length === 0) {
          return `${baseIndent}${key}${typeAnnotation}: []`;
        }
        const listStr = value.map(item => {
          if (typeof item === 'object' && item !== null) {
            const objStr = this.objectToLyra(item, level + this.options.indent + 2);
            return `- ${objStr}`;
          } else {
            return `- ${this.formatValue(item)}`;
          }
        }).join(`\n${nextIndent}`);
        return `${baseIndent}${key}${typeAnnotation}:\n${nextIndent}${listStr}`;
      } else if (typeof value === 'object' && value !== null) {
        // Nested object
        const objStr = this.objectToLyra(value, level + this.options.indent);
        return `${baseIndent}${key}:\n${objStr}`;
      } else {
        // Simple value
        return `${baseIndent}${key}${typeAnnotation}: ${this.formatValue(value)}`;
      }
    }).join('\n');
  }

  // Convert to compact format
  toCompact(lyraString) {
    if (!this.options.compact) return lyraString;

    return lyraString
      .replace(/str/g, 's')
      .replace(/num/g, 'n')
      .replace(/bool/g, 'b')
      .replace(/list/g, 'l')
      .replace(/obj/g, 'o')
      .replace(/date/g, 'd')
      .replace(/fields/g, 'f')
      .replace(/rows/g, 'rs');
  }

  // Calculate token count (approximation)
  countTokens(text) {
    return text.split(/[\s\n,;:{}[\]()]+/).filter(t => t.length > 0).length;
  }

  // Main convert function
  convert(inputContent, format) {
    const data = this.parseInput(inputContent, format);
    this.stats.originalTokens = this.countTokens(inputContent);

    let lyraOutput = this.objectToLyra(data);
    lyraOutput = this.toCompact(lyraOutput);

    this.stats.lyraTokens = this.countTokens(lyraOutput);
    this.stats.reduction = Math.round(
      ((this.stats.originalTokens - this.stats.lyraTokens) / this.stats.originalTokens) * 100
    );

    return lyraOutput;
  }
}

// Main execution
async function main() {
  try {
    console.log(colors.info(`🔄 Converting: ${colors.highlight(inputPath)}`));

    const inputContent = fs.readFileSync(inputPath, 'utf8');
    const converter = new LyraConverter(options);
    const format = converter.detectFormat(inputPath, inputContent);

    if (format === 'unknown') {
      throw new Error('Unable to detect file format');
    }

    console.log(colors.dim(`   Format detected: ${format}`));

    const lyraOutput = converter.convert(inputContent, format);

    // Generate output path
    const outputPath = options.output ||
      path.join(path.dirname(inputPath), path.basename(inputPath, path.extname(inputPath)) + '.lyra');

    // Write output
    fs.writeFileSync(outputPath, lyraOutput, 'utf8');

    console.log(colors.success(`✅ Converted successfully!`));
    console.log(colors.dim(`   Output: ${outputPath}`));

    if (options.stats) {
      console.log(colors.info('\n📊 Token Statistics:'));
      console.log(`   Original: ${colors.highlight(converter.stats.originalTokens)} tokens`);
      console.log(`   Lyra: ${colors.highlight(converter.stats.lyraTokens)} tokens`);
      const reduction = converter.stats.reduction >= 0 ?
        colors.success(converter.stats.reduction + '%') :
        colors.warning(converter.stats.reduction + '%');
      console.log(`   Reduction: ${reduction}`);
    }

    console.log(colors.success('\n🎉 Conversion completed!'));

  } catch (error) {
    console.error(colors.error(`❌ Error: ${error.message}`));
    process.exit(1);
  }
}

main();
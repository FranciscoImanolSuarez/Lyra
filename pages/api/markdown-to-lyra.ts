import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { markdown } = req.body

    if (!markdown) {
      return res.status(400).json({ error: 'Markdown content required' })
    }

    // Convert markdown to Lyra format
    const lyraOutput = markdownToLyra(markdown)

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.setHeader('Transfer-Encoding', 'chunked')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')

    // Split the output into chunks for streaming effect
    const chunks = lyraOutput.split('\n')

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i] + '\n'
      res.write(chunk)

      // Add slight delay for visual streaming effect
      if (i < chunks.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 50))
      }
    }

    res.end()

  } catch (error) {
    console.error('Markdown to Lyra conversion error:', error)
    res.status(500).json({ error: 'Failed to convert markdown to Lyra' })
  }
}

function markdownToLyra(markdown: string): string {
  const lines = markdown.split('\n')
  const sections: Record<string, string[]> = {}
  let currentSection = ''
  let currentContent: string[] = []

  // Parse markdown into sections
  for (const line of lines) {
    if (line.startsWith('# ') || line.startsWith('## ')) {
      // Save previous section
      if (currentSection && currentContent.length > 0) {
        sections[currentSection] = currentContent.slice()
      }

      // Start new section
      currentSection = line.replace(/^#+\s+/, '').toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '_')
      currentContent = []
    } else if (line.trim()) {
      currentContent.push(line.trim())
    }
  }

  // Save last section
  if (currentSection && currentContent.length > 0) {
    sections[currentSection] = currentContent
  }

  let lyraOutput = ''

  // Map common section patterns to Lyra structure
  const sectionMappings = {
    system: ['system', 'role', 'persona', 'assistant_role', 'bot_role'],
    task: ['task', 'goal', 'objective', 'mission', 'purpose', 'primary_task'],
    context: ['context', 'background', 'situation', 'scenario'],
    input: ['input', 'data', 'content', 'text', 'information'],
    schema: ['schema', 'structure', 'output_format', 'format', 'fields'],
    examples: ['examples', 'example', 'sample', 'samples'],
    constraints: ['constraints', 'rules', 'requirements', 'guidelines', 'instructions']
  }

  // Helper function to find section content
  const findSection = (mappings: string[]) => {
    for (const mapping of mappings) {
      if (sections[mapping]) return sections[mapping]
    }
    return null
  }

  // SYSTEM section
  const systemContent = findSection(sectionMappings.system)
  if (systemContent) {
    lyraOutput += 'system:\n'

    // Extract role information
    const roleText = systemContent[0] || 'assistant'
    lyraOutput += `  role:str: ${roleText}\n`

    // Add additional system info if available
    if (systemContent.length > 1) {
      lyraOutput += '  description:str: >\n'
      systemContent.slice(1).forEach(line => {
        lyraOutput += `    ${line}\n`
      })
    }
    lyraOutput += '\n'
  }

  // TASK section
  const taskContent = findSection(sectionMappings.task)
  if (taskContent) {
    lyraOutput += 'task:\n'
    lyraOutput += `  goal:str: ${taskContent[0] || 'Process the provided input'}\n`

    if (taskContent.length > 1) {
      lyraOutput += '  steps:list:\n'
      taskContent.slice(1).forEach(step => {
        lyraOutput += `    - ${step.replace(/^[-*]\s*/, '')}\n`
      })
    }
    lyraOutput += '\n'
  }

  // CONTEXT section
  const contextContent = findSection(sectionMappings.context)
  if (contextContent) {
    lyraOutput += 'context:str: >\n'
    contextContent.forEach(line => {
      lyraOutput += `  ${line}\n`
    })
    lyraOutput += '\n'
  }

  // INPUT section
  const inputContent = findSection(sectionMappings.input)
  if (inputContent) {
    lyraOutput += 'input:str: >\n'
    inputContent.forEach(line => {
      lyraOutput += `  ${line}\n`
    })
    lyraOutput += '\n'
  }

  // SCHEMA section (improved field detection)
  const schemaContent = findSection(sectionMappings.schema)
  if (schemaContent) {
    lyraOutput += 'schema:\n'

    const fields = extractFields(schemaContent)
    if (fields.length > 0) {
      lyraOutput += '  fields:\n'
      fields.forEach(field => {
        lyraOutput += `    ${field}\n`
      })
    }
    lyraOutput += '\n'
  }

  // EXAMPLES section
  const examplesContent = findSection(sectionMappings.examples)
  if (examplesContent) {
    lyraOutput += 'examples:\n'
    examplesContent.forEach((example, index) => {
      if (example.includes('|') && example.includes('-')) {
        // Markdown table - convert to Lyra table
        lyraOutput += convertMarkdownTable(example, examplesContent.slice(index))
      } else {
        lyraOutput += `  - ${example}\n`
      }
    })
    lyraOutput += '\n'
  }

  // CONSTRAINTS section
  const constraintsContent = findSection(sectionMappings.constraints)
  if (constraintsContent) {
    lyraOutput += 'constraints:list:\n'
    constraintsContent.forEach(constraint => {
      lyraOutput += `  - ${constraint.replace(/^[-*]\s*/, '')}\n`
    })
    lyraOutput += '\n'
  }

  // Handle tables in any section
  lyraOutput = convertTablesInOutput(lyraOutput, sections)

  // Handle task lists (GitHub style)
  lyraOutput = convertTaskLists(lyraOutput, sections)

  // If no meaningful sections found, create a basic structure
  if (!lyraOutput.trim()) {
    lyraOutput = generateFallbackLyra(markdown)
  }

  return lyraOutput.trim()
}

function extractFields(content: string[]): string[] {
  const fields: string[] = []

  for (const line of content) {
    // Enhanced field detection patterns
    const patterns = [
      /^-\s*(\w+)\s*\((\w+)\)/, // - name (string)
      /^-\s*(\w+):\s*(\w+)/, // - name: string
      /^(\w+)\s*\((\w+)\)/, // name (string)
      /^(\w+):\s*(\w+)/, // name: string
      /^\*\s*(\w+)\s*\((\w+)\)/, // * name (string)
    ]

    for (const pattern of patterns) {
      const match = line.match(pattern)
      if (match) {
        const fieldName = match[1]
        const fieldType = normalizeType(match[2])
        fields.push(`${fieldName}:${fieldType}`)
        break
      }
    }

    // Simple field name without type
    if (line.match(/^[-*]\s*\w+$/) && !fields.some(f => f.includes(line.replace(/^[-*]\s*/, '')))) {
      const fieldName = line.replace(/^[-*]\s*/, '')
      fields.push(`${fieldName}:str`)
    }
  }

  return fields
}

function normalizeType(type: string): string {
  if (!type) return 'str'

  const typeMap: Record<string, string> = {
    'string': 'str',
    'text': 'str',
    'number': 'num',
    'integer': 'num',
    'int': 'num',
    'float': 'num',
    'boolean': 'bool',
    'bool': 'bool',
    'array': 'list',
    'list': 'list',
    'object': 'obj',
    'obj': 'obj',
    'date': 'date'
  }

  return typeMap[type.toLowerCase()] || 'str'
}

function convertMarkdownTable(firstLine: string, tableLines: string[]): string {
  if (!firstLine.includes('|')) return ''

  let tableOutput = ''
  const headerLine = tableLines.find(line => line.includes('|') && !line.includes('-'))
  const separatorLine = tableLines.find(line => line.includes('|') && line.includes('-'))
  const dataLines = tableLines.filter(line => line.includes('|') && !line.includes('-') && line !== headerLine)

  if (headerLine && dataLines.length > 0) {
    const headers = headerLine.split('|').map(h => h.trim()).filter(h => h)
    tableOutput += '  table:\n'
    tableOutput += '    fields:\n'

    headers.forEach(header => {
      const fieldName = header.toLowerCase().replace(/\s+/g, '_')
      tableOutput += `      ${fieldName}:str\n`
    })

    tableOutput += '    rows:\n'
    dataLines.forEach((line, index) => {
      const values = line.split('|').map(v => v.trim()).filter(v => v)
      if (values.length === headers.length) {
        tableOutput += `      row_${index + 1}:\n`
        headers.forEach((header, i) => {
          const fieldName = header.toLowerCase().replace(/\s+/g, '_')
          tableOutput += `        ${fieldName}: ${values[i]}\n`
        })
      }
    })
  }

  return tableOutput
}

function convertTablesInOutput(output: string, sections: Record<string, string[]>): string {
  // Find any tables in sections and convert them
  for (const [sectionName, content] of Object.entries(sections)) {
    const tableLines = content.filter(line => line.includes('|'))
    if (tableLines.length >= 2) { // At least header and one data row
      const tableOutput = convertMarkdownTable(tableLines[0], tableLines)
      if (tableOutput) {
        output += `${sectionName}_table:\n${tableOutput}\n`
      }
    }
  }
  return output
}

function convertTaskLists(output: string, sections: Record<string, string[]>): string {
  // Handle GitHub-style task lists
  for (const [sectionName, content] of Object.entries(sections)) {
    const taskLines = content.filter(line => line.match(/^[-*]\s*\[[ x]\]/))
    if (taskLines.length > 0) {
      output += `${sectionName}_tasks:\n`
      output += '  list:\n'
      taskLines.forEach(line => {
        const isCompleted = line.includes('[x]')
        const taskText = line.replace(/^[-*]\s*\[[ x]\]\s*/, '')
        output += `    - task: ${taskText}\n`
        output += `      completed: ${isCompleted}\n`
      })
      output += '\n'
    }
  }
  return output
}

function generateFallbackLyra(markdown: string): string {
  // Create a basic Lyra structure when no clear sections are found
  const lines = markdown.split('\n').filter(line => line.trim())

  if (lines.length === 0) {
    return 'task:\n  goal:str: process input\n'
  }

  let fallback = ''

  // Use first line as potential task
  fallback += 'task:\n'
  fallback += `  goal:str: ${lines[0].replace(/^#+\s*/, '')}\n\n`

  // Rest as input if available
  if (lines.length > 1) {
    fallback += 'input:str: >\n'
    lines.slice(1).forEach(line => {
      fallback += `  ${line.replace(/^#+\s*/, '')}\n`
    })
  }

  return fallback
}
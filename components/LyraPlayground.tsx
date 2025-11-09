import React, { useState, useCallback, useRef } from 'react'

const LyraPlayground = () => {
  const [input, setInput] = useState(`# GitHub Flavored Markdown Features
GFM extends standard Markdown with powerful features. Here's a comprehensive demo:

## Tables
| Feature | Standard MD | GFM |
|---------|-------------|-----|
| Tables | ❌ | ✅ |
| Task Lists | ❌ | ✅ |
| Strikethrough | ❌ | ✅ |

## Task Lists
- [x] Implement authentication
- [x] Add database models
- [ ] Deploy to production`)

  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState(0)
  const outputRef = useRef<HTMLPreElement>(null)

  const convert = useCallback(async () => {
    if (!input.trim()) {
      setOutput('')
      return
    }

    setLoading(true)
    setError('')
    setOutput('')
    setProgress(0)

    try {
      const response = await fetch('/api/markdown-to-lyra', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown: input })
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const reader = response.body!.getReader()
      const decoder = new TextDecoder()
      let result = ''

      while (true) {
        const { done, value } = await reader.read()

        if (done) {
          setProgress(100)
          break
        }

        const chunk = decoder.decode(value, { stream: true })
        result += chunk
        setOutput(result)

        // Simulate progress based on content length
        const estimatedProgress = Math.min(95, (result.length / (input.length * 0.8)) * 100)
        setProgress(estimatedProgress)
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Conversion failed'
      setError(errorMessage)
      console.error('Conversion error:', err)
    } finally {
      setLoading(false)
      setProgress(100)
    }
  }, [input])

  // Auto-convert on input change with debounce
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      convert()
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [convert])

  const copyToClipboard = async () => {
    if (!output) return

    try {
      await navigator.clipboard.writeText(output)
      // Could add toast notification here
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const downloadLyra = () => {
    if (!output) return

    const blob = new Blob([output], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'prompt.lyra'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const loadExample = (example: string) => {
    const examples = {
      gfm: `# GitHub Flavored Markdown Features
GFM extends standard Markdown with powerful features. Here's a comprehensive demo:

## Tables
| Feature | Standard MD | GFM |
|---------|-------------|-----|
| Tables | ❌ | ✅ |
| Task Lists | ❌ | ✅ |
| Strikethrough | ❌ | ✅ |

## Task Lists
- [x] Implement authentication
- [x] Add database models
- [ ] Deploy to production`,

      simple: `## System
You are a helpful assistant that explains complex topics simply.

## Task
Explain quantum computing to a 10-year-old.

## Context
The child is curious about science and technology.`,

      extraction: `## System
You are a data extraction specialist.

## Task
Extract product information from the following text.

## Schema
- name (string)
- price (number)
- brand (string)
- category (string)

## Input
iPhone 15 Pro - $999 from Apple (Smartphones)
Samsung Galaxy Watch - $299 from Samsung (Wearables)`
    }

    setInput(examples[example as keyof typeof examples] || examples.gfm)
  }

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-gray-900">Lyra Playground</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">with</span>
              <span className="text-sm font-medium text-blue-600">react-markdown</span>
              <span className="text-sm text-gray-500">•</span>
              <span className="text-sm font-medium text-gray-900">With Streamdown</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => loadExample('gfm')}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-md transition-colors"
            >
              GFM Demo
            </button>
            <button
              onClick={() => loadExample('simple')}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-md transition-colors"
            >
              Simple Prompt
            </button>
            <button
              onClick={() => loadExample('extraction')}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-md transition-colors"
            >
              Data Extraction
            </button>

            {output && (
              <>
                <button
                  onClick={copyToClipboard}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                  title="Copy to clipboard"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
                <button
                  onClick={downloadLyra}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                  title="Download as .lyra file"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      </div>



      {/* Main Split Layout */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Panel - Input */}
        <div className="flex-1 border-r border-gray-200">
          <div className="h-full flex flex-col">
            {/* Left Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
              <span className="text-sm font-medium text-gray-700">With react-markdown</span>
              <div className="text-xs text-gray-500">
                {input.length.toLocaleString()} characters
              </div>
            </div>

            {/* Input Area */}
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter your markdown or plain text here..."
                className="absolute inset-0 w-full h-full p-6 font-mono text-sm text-gray-800 bg-white border-0 resize-none focus:outline-none"
                style={{
                  lineHeight: '1.6',
                  fontSize: '14px'
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Panel - Output */}
        <div className="flex-1">
          <div className="h-full flex flex-col">
            {/* Right Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
              <span className="text-sm font-medium text-gray-700">With Streamdown</span>
              <div className="flex items-center gap-3">
                <div className="text-xs text-gray-500">
                  {output.length.toLocaleString()} characters
                  {input.length > 0 && output.length > 0 && (
                    <span className="ml-2 text-green-600 font-medium">
                      {Math.round((1 - output.length / input.length) * 100)}% smaller
                    </span>
                  )}
                </div>
                {output && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={copyToClipboard}
                      className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Copy to clipboard"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                    <button
                      onClick={downloadLyra}
                      className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
                      title="Download"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Output Area */}
            <div className="flex-1 relative bg-white">
              {error && (
                <div className="absolute top-4 left-4 right-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
                  <strong>Error:</strong> {error}
                </div>
              )}

              {loading && (
                <div className="absolute top-4 left-4 right-4">
                  <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                    <span className="text-sm text-blue-700">Converting to Lyra format...</span>
                  </div>
                </div>
              )}

              <pre
                ref={outputRef}
                className="absolute inset-0 w-full h-full p-6 font-mono text-sm text-gray-800 bg-white overflow-auto"
                style={{
                  lineHeight: '1.6',
                  fontSize: '14px',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}
              >
                {output || (
                  <span className="text-gray-400">
                    Lyra output will appear here...
                  </span>
                )}
              </pre>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default LyraPlayground
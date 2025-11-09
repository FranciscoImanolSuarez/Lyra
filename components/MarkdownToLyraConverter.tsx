'use client'

import { useState } from 'react'

export default function MarkdownToLyraConverter() {
  const [markdown, setMarkdown] = useState(`## System
You are a data extraction specialist with expertise in e-commerce

## Task
Extract product information from unstructured text descriptions

## Schema
- name (string): product name
- brand (string): manufacturer brand
- price (number): price in USD
- category (string): product category
- available (boolean): stock availability

## Input
Looking at the new iPhone 15 Pro with 128GB storage for $999 from Apple.
Also checking out the Samsung Galaxy S24 Ultra 256GB priced at $1,199.
The iPhone is currently in stock but the Samsung is on backorder.

## Instructions
- Extract each product as a separate table row
- Use null for missing information
- Maintain exact pricing from source text`)

  const [lyraOutput, setLyraOutput] = useState('')
  const [isConverting, setIsConverting] = useState(false)
  const [streamProgress, setStreamProgress] = useState(0)

  const handleStreamConversion = async () => {
    setIsConverting(true)
    setLyraOutput('')
    setStreamProgress(0)

    try {
      const response = await fetch('/api/markdown-to-lyra', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown })
      })

      if (!response.body) throw new Error('No response body')

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      let accumulated = ''
      let totalChunks = 0

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        accumulated += chunk
        totalChunks++

        setLyraOutput(accumulated)
        setStreamProgress(Math.min(totalChunks * 5, 95))

        // Small delay to show streaming effect
        await new Promise(resolve => setTimeout(resolve, 100))
      }

      setStreamProgress(100)
    } catch (error) {
      console.error('Streaming failed:', error)
      setLyraOutput('Error: Failed to convert markdown to Lyra')
    } finally {
      setIsConverting(false)
    }
  }

  const examplePrompts = [
    {
      name: "E-commerce Extraction",
      markdown: `## System
You are a product data specialist

## Task
Extract product details from listings

## Schema
- name (string)
- price (number)
- brand (string)
- rating (number)

## Input
Apple MacBook Pro 14" M3 chip - $1,999 ⭐⭐⭐⭐⭐ (4.8/5)
Dell XPS 13 Intel i7 - $1,299 ⭐⭐⭐⭐ (4.2/5)`
    },
    {
      name: "Event Extraction",
      markdown: `## System
Event information extractor

## Task
Extract event details from announcements

## Schema
- event_name (string)
- date (date)
- location (string)
- capacity (number)

## Input
Tech Conference 2024 - March 15th at San Francisco Convention Center
Limited to 500 attendees. Early bird tickets available.`
    },
    {
      name: "Contact Extraction",
      markdown: `## System
Contact information specialist

## Task
Extract contact details from business text

## Schema
- name (string)
- email (string)
- phone (string)
- company (string)

## Input
Contact John Smith at john.smith@techcorp.com or call (555) 123-4567
Sarah Johnson from DataCorp can be reached at sarah@datacorp.io`
    }
  ]

  return (
    <div className="not-prose my-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3">Try These Examples:</h3>
        <div className="flex flex-wrap gap-2">
          {examplePrompts.map((example, index) => (
            <button
              key={index}
              onClick={() => setMarkdown(example.markdown)}
              className="px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-md transition-colors"
            >
              {example.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Markdown Input</h4>
            <span className="text-sm text-gray-500">
              {markdown.length} characters
            </span>
          </div>

          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="w-full h-80 p-3 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your markdown prompt here..."
          />

          <button
            onClick={handleStreamConversion}
            disabled={isConverting || !markdown.trim()}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
          >
            {isConverting ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                <span>Converting... {streamProgress}%</span>
              </div>
            ) : (
              'Convert to Lyra ⚡'
            )}
          </button>
        </div>

        {/* Output Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Lyra Output</h4>
            {lyraOutput && (
              <button
                onClick={() => navigator.clipboard.writeText(lyraOutput)}
                className="px-3 py-1 text-sm bg-green-100 hover:bg-green-200 text-green-800 rounded-md transition-colors"
              >
                📋 Copy
              </button>
            )}
          </div>

          <div className="relative">
            <pre className="w-full h-80 p-3 border border-gray-300 rounded-lg bg-gray-50 text-sm overflow-auto font-mono">
              {lyraOutput || 'Converted Lyra will stream here...'}
            </pre>

            {/* Streaming Progress Bar */}
            {isConverting && (
              <div className="absolute bottom-2 left-2 right-2">
                <div className="bg-blue-200 rounded-full h-1">
                  <div
                    className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                    style={{ width: `${streamProgress}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          {lyraOutput && (
            <div className="text-xs text-gray-500">
              ✅ Conversion complete • {lyraOutput.split('\n').length} lines • {lyraOutput.length} characters
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <h5 className="font-medium text-blue-900 mb-2">🔄 Real-time Streaming</h5>
          <p className="text-blue-700 text-sm">
            Watch your markdown convert to Lyra in real-time with visual progress feedback
          </p>
        </div>

        <div className="p-4 bg-green-50 rounded-lg">
          <h5 className="font-medium text-green-900 mb-2">🎯 Smart Detection</h5>
          <p className="text-green-700 text-sm">
            Automatically detects sections, schemas, and field types from your markdown
          </p>
        </div>

        <div className="p-4 bg-purple-50 rounded-lg">
          <h5 className="font-medium text-purple-900 mb-2">⚡ Streamdown Compatible</h5>
          <p className="text-purple-700 text-sm">
            Built with streamdown.ai patterns for optimal streaming performance
          </p>
        </div>
      </div>
    </div>
  )
}
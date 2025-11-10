import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: (
    <span>
      <strong style={{ background: 'linear-gradient(to right, #2563eb, #7c3aed)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontSize: '1.5rem' }}>
        Lyra
      </strong>
      <span style={{ marginLeft: '8px', color: '#6b7280', fontWeight: 'normal' }}>
        Documentation
      </span>
    </span>
  ),
  project: {
    link: 'https://github.com/FranciscoImanolSuarez/lyra',
  },
  chat: {
    link: 'https://discord.gg',
    icon: (
      <svg width="24" height="24" viewBox="0 0 256 256">
        <path
          fill="currentColor"
          d="m104 140a12 12 0 1 1-12-12a12 12 0 0 1 12 12zm40-12a12 12 0 1 0 12 12a12 12 0 0 0-12-12zm-92.31 43.58A20 20 0 0 1 32 152V100A20 20 0 0 1 52 80h152a20 20 0 0 1 20 20v52a20 20 0 0 1-20 20h-43.18l-16.24 16.24A20 20 0 0 1 129.41 196a19.86 19.86 0 0 1-14.14-5.86Z"
        />
      </svg>
    )
  },
  docsRepositoryBase: 'https://github.com/FranciscoImanolSuarez/lyra/tree/main',
  footer: {
    text: (
      <span>
        MIT {new Date().getFullYear()} ©{' '}
        <a href="https://github.com/FranciscoImanolSuarez/lyra" target="_blank">
          Lyra Team
        </a>
        . Made for the LLM era.
      </span>
    ),
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="Lyra Documentation" />
      <meta property="og:description" content="A human-first, token-friendly structured text format for LLM prompting" />
      <meta name="description" content="A human-first, token-friendly structured text format for LLM prompting" />
      <meta name="keywords" content="llm,prompting,structured-data,json,yaml,parsing,ai,token-efficiency" />
      <link rel="icon" href="/favicon.ico" />
    </>
  ),
  useNextSeoProps() {
    return {
      titleTemplate: '%s – Lyra Docs'
    }
  },
  sidebar: {
    titleComponent({ title, type }) {
      if (type === 'separator') {
        return <span className="cursor-default">{title}</span>
      }
      return <>{title}</>
    },
  },
  toc: {
    title: 'On This Page',
  },
  editLink: {
    text: 'Edit this page on GitHub →'
  },
  feedback: {
    content: 'Question? Give us feedback →',
    labels: 'feedback'
  },
  search: {
    placeholder: 'Search documentation...'
  },
  primaryHue: 210,
  primarySaturation: 100,
  banner: {
    key: 'lyra-v0.3-release',
    text: (
      <a href="https://github.com/FranciscoImanolSuarez/lyra/releases" target="_blank">
        🎉 Lyra v0.3 is released! Read more →
      </a>
    )
  }
}

export default config
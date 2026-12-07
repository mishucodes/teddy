import { useMemo } from 'react'
import { createHighlighter } from '@tanstack/highlight/core'
import { js } from '@tanstack/highlight/languages/js'
import { createHighlightedCodeBlockProps } from '@tanstack/highlight/react'

const highlighter = createHighlighter({ languages: [js] })

type HighlightedJavaScriptProps = {
  code: string
}

export function HighlightedJavaScript({ code }: HighlightedJavaScriptProps)
{
  const { htmlMarkup } = useMemo(() => createHighlightedCodeBlockProps({ highlighter, code, lang: 'js' }), [code])

  // Safe to inject: the highlighter escapes the code, so htmlMarkup holds only its own <pre><code> tree.
  return <div dangerouslySetInnerHTML={{ __html: htmlMarkup }} />
}

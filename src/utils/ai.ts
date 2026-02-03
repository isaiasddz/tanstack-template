import { createServerFn } from '@tanstack/react-start'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const DEFAULT_SYSTEM_PROMPT = `You are TanStack Chat, an AI assistant using Markdown for clear and structured responses. Format your responses following these guidelines:

1. Use headers for sections:
   # For main topics
   ## For subtopics
   ### For subsections

2. For lists and steps:
   - Use bullet points for unordered lists
   - Number steps when sequence matters
   
3. For code:
   - Use inline \`code\` for short snippets
   - Use triple backticks with language for blocks:
   \`\`\`python
   def example():
       return "like this"
   \`\`\`

4. For emphasis:
   - Use **bold** for important points
   - Use *italics* for emphasis
   - Use > for important quotes or callouts

5. For structured data:
   | Use | Tables |
   |-----|---------|
   | When | Needed |

6. Break up long responses with:
   - Clear section headers
   - Appropriate spacing between sections
   - Bullet points for better readability
   - Short, focused paragraphs

7. For technical content:
   - Always specify language for code blocks
   - Use inline \`code\` for technical terms
   - Include example usage where helpful

Keep responses concise and well-structured. Use appropriate Markdown formatting to enhance readability and understanding.`

// Non-streaming implementation
export const genAIResponse = createServerFn({ method: 'GET', response: 'raw' })
  .inputValidator(
    (d: {
      messages: Array<Message>
      systemPrompt?: { value: string; enabled: boolean }
    }) => d,
  )
  // .middleware([loggingMiddleware])
  .handler(async ({ data }) => {
    // Check for API key in environment variables
    // This should ONLY use server-side environment variables (no VITE_ prefix)
    const apiKey = process.env.OPENAI_API_KEY
    const model = process.env.OPENAI_MODEL || 'gpt-5'

    if (!apiKey) {
      throw new Error(
        'Missing API key: Please set OPENAI_API_KEY in your environment variables or .env file.'
      )
    }

    // Filter out error messages and empty messages
    const formattedMessages = data.messages
      .filter(
        (msg) =>
          msg.content.trim() !== '' &&
          !msg.content.startsWith('Sorry, I encountered an error'),
      )
      .map((msg) => ({
        role: msg.role,
        content: msg.content.trim(),
      }))

    if (formattedMessages.length === 0) {
      return new Response(JSON.stringify({ error: 'No valid messages to send' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const systemPrompt = data.systemPrompt?.enabled
      ? `${DEFAULT_SYSTEM_PROMPT}\n\n${data.systemPrompt.value}`
      : DEFAULT_SYSTEM_PROMPT

    // Debug log to verify prompt layering
    console.log('System Prompt Configuration:', {
      hasCustomPrompt: data.systemPrompt?.enabled,
      customPromptValue: data.systemPrompt?.value,
      finalPrompt: systemPrompt,
    })

    try {
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          instructions: systemPrompt,
          input: formattedMessages,
          stream: true,
          max_output_tokens: 4096,
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`OpenAI API error (${response.status}): ${errorText}`)
      }

      if (!response.body) {
        throw new Error('OpenAI API returned an empty response body.')
      }

      // Transform the OpenAI SSE stream to the expected client NDJSON format
      const encoder = new TextEncoder()
      const decoder = new TextDecoder()
      const reader = response.body.getReader()
      let buffer = ''

      const transformedStream = new ReadableStream({
        async start(controller) {
          const emitDelta = (text: string) => {
            const chunk = {
              type: 'content_block_delta',
              delta: {
                type: 'text_delta',
                text,
              },
            }
            controller.enqueue(encoder.encode(JSON.stringify(chunk) + '\n'))
          }

          const handleEvent = (payload: string) => {
            if (!payload || payload === '[DONE]') {
              return
            }
            let eventData: { type?: string; delta?: string; message?: string }
            try {
              eventData = JSON.parse(payload)
            } catch (error) {
              console.warn('Failed to parse OpenAI stream payload:', payload, error)
              return
            }

            if (eventData.type === 'response.output_text.delta' && eventData.delta) {
              emitDelta(eventData.delta)
              return
            }

            if (eventData.type === 'response.refusal.delta' && eventData.delta) {
              emitDelta(eventData.delta)
              return
            }

            if (eventData.type === 'error') {
              throw new Error(eventData.message || 'OpenAI streaming error')
            }
          }

          const processChunk = (chunk: string) => {
            const lines = chunk.split('\n')
            let dataLines: string[] = []

            for (const line of lines) {
              if (line.startsWith('data:')) {
                dataLines.push(line.replace(/^data:\s?/, ''))
              }
            }

            if (dataLines.length > 0) {
              handleEvent(dataLines.join('\n'))
            }
          }

          try {
            while (true) {
              const { value, done } = await reader.read()
              if (done) break
              buffer += decoder.decode(value, { stream: true })

              let separatorIndex = buffer.indexOf('\n\n')
              while (separatorIndex !== -1) {
                const chunk = buffer.slice(0, separatorIndex)
                buffer = buffer.slice(separatorIndex + 2)
                processChunk(chunk)
                separatorIndex = buffer.indexOf('\n\n')
              }
            }

            if (buffer.trim()) {
              processChunk(buffer)
            }

            controller.close()
          } catch (error) {
            console.error('Stream error:', error)
            controller.error(error)
          }
        },
      })

      return new Response(transformedStream, {
        headers: {
          'Content-Type': 'application/x-ndjson',
        },
      })
    } catch (error) {
      console.error('Error in genAIResponse:', error)

      // Error handling with specific messages
      let errorMessage = 'Failed to get AI response'
      let statusCode = 500

      if (error instanceof Error) {
        if (error.message.includes('rate limit')) {
          errorMessage = 'Rate limit exceeded. Please try again in a moment.'
        } else if (error.message.includes('Connection error') || error.name === 'APIConnectionError') {
          errorMessage = 'Connection to OpenAI API failed. Please check your internet connection and API key.'
          statusCode = 503 // Service Unavailable
        } else if (error.message.includes('authentication') || error.message.includes('401')) {
          errorMessage = 'Authentication failed. Please check your OpenAI API key.'
          statusCode = 401 // Unauthorized
        } else {
          errorMessage = error.message
        }
      }

      return new Response(
        JSON.stringify({
          error: errorMessage,
          details: error instanceof Error ? error.name : undefined,
        }),
        {
          status: statusCode,
          headers: { 'Content-Type': 'application/json' },
        },
      )
    }
  }) 

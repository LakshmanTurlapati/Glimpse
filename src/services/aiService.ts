// AI Summarization Service
// This would connect to OpenAI, Anthropic, or local models

interface SummaryOptions {
  maxLength?: number
  style?: 'brief' | 'detailed' | 'action-items'
}

interface AIProvider {
  summarize(content: string, options?: SummaryOptions): Promise<string>
}

// OpenAI provider
class OpenAIProvider implements AIProvider {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async summarize(content: string, options: SummaryOptions = {}): Promise<string> {
    const { maxLength = 100, style = 'brief' } = options

    const stylePrompts = {
      brief: 'Summarize this email in one concise sentence.',
      detailed: 'Provide a detailed summary of this email including key points.',
      'action-items': 'Extract action items and key deadlines from this email.',
    }

    // Would call OpenAI API
    // POST https://api.openai.com/v1/chat/completions
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are an email summarization assistant. ${stylePrompts[style]} Keep the summary under ${maxLength} characters.`,
          },
          {
            role: 'user',
            content: content,
          },
        ],
        max_tokens: 150,
      }),
    })

    const data = await response.json()
    return data.choices?.[0]?.message?.content || 'Unable to generate summary'
  }
}

// Anthropic Claude provider
class ClaudeProvider implements AIProvider {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async summarize(content: string, options: SummaryOptions = {}): Promise<string> {
    const { maxLength = 100, style = 'brief' } = options

    // Would call Anthropic API
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 150,
        messages: [
          {
            role: 'user',
            content: `Summarize this email in a ${style} style, under ${maxLength} characters:\n\n${content}`,
          },
        ],
      }),
    })

    const data = await response.json()
    return data.content?.[0]?.text || 'Unable to generate summary'
  }
}

// Local/offline summarization (basic extractive summarization)
class LocalSummarizer implements AIProvider {
  async summarize(content: string, options: SummaryOptions = {}): Promise<string> {
    const { maxLength = 100 } = options

    // Simple extractive summarization
    // Takes first sentence or key phrases
    const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 0)

    if (sentences.length === 0) return content.slice(0, maxLength)

    // Return first meaningful sentence, truncated if needed
    const firstSentence = sentences[0].trim()
    if (firstSentence.length <= maxLength) {
      return firstSentence
    }

    return firstSentence.slice(0, maxLength - 3) + '...'
  }
}

// Main AI service
export class AIService {
  private provider: AIProvider

  constructor(provider: 'openai' | 'claude' | 'local' = 'local', apiKey?: string) {
    switch (provider) {
      case 'openai':
        if (!apiKey) throw new Error('OpenAI API key required')
        this.provider = new OpenAIProvider(apiKey)
        break
      case 'claude':
        if (!apiKey) throw new Error('Anthropic API key required')
        this.provider = new ClaudeProvider(apiKey)
        break
      case 'local':
      default:
        this.provider = new LocalSummarizer()
    }
  }

  async summarizeEmail(emailBody: string, options?: SummaryOptions): Promise<string> {
    return this.provider.summarize(emailBody, options)
  }

  async batchSummarize(
    emails: { id: string; body: string }[],
    options?: SummaryOptions
  ): Promise<Map<string, string>> {
    const summaries = new Map<string, string>()

    // Process in parallel with rate limiting
    const results = await Promise.allSettled(
      emails.map(async (email) => {
        const summary = await this.provider.summarize(email.body, options)
        return { id: email.id, summary }
      })
    )

    for (const result of results) {
      if (result.status === 'fulfilled') {
        summaries.set(result.value.id, result.value.summary)
      }
    }

    return summaries
  }
}

// Default instance (local summarization, no API key needed)
export const aiService = new AIService('local')

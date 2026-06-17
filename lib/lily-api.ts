/**
 * Lily API Client
 * Connects to aurua-hazel backend
 */

export interface LilyMessage {
  conversationId: string;
  message: string;
  provider?: 'openai' | 'anthropic' | 'bedrock' | 'local';
  model?: string;
  enableTools?: boolean;
  enableMetaLearning?: boolean;
  adaptPersonality?: boolean;
}

export interface LilyResponse {
  content: string;
  confidence: number;
  personality?: {
    mode: string;
    traits: Record<string, number>;
    emotionalContext: {
      userMood: string;
      complexity: string;
      urgency: string;
    };
  };
  proactiveSuggestions?: string[];
  reasoning?: {
    strategy: string;
    steps: any[];
  };
  usage: {
    inputTokens: number;
    outputTokens: number;
    estimatedCost: number;
  };
}

import { getBackendUrl, getTenantId } from './org-config';

export class LilyAPI {
  private baseUrl: string;
  private tenantId: string;

  constructor(baseUrl?: string, tenantId?: string) {
    this.baseUrl = baseUrl || getBackendUrl();
    this.tenantId = tenantId || getTenantId();
  }

  async sendMessage(message: LilyMessage): Promise<LilyResponse> {
    const response = await fetch(`${this.baseUrl}/api/v1/chat/message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Tenant-ID': this.tenantId,
      },
      body: JSON.stringify(message),
    });

    if (!response.ok) {
      throw new Error(`Lily API error: ${response.statusText}`);
    }

    return response.json();
  }

  async *streamMessage(message: LilyMessage): AsyncGenerator<string> {
    // TODO: Implement streaming when backend supports it
    const response = await this.sendMessage(message);
    yield response.content;
  }
}

export const lilyAPI = new LilyAPI();

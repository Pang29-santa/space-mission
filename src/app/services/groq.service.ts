import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ChatMessage, GroqResponse } from '../models/chat.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GroqService {
  // System prompt - เก็บไว้ที่เดียว
  private readonly SYSTEM_PROMPT = 'คุณคือ "อารียา" ผู้ช่วยด้านอวกาศและดาราศาสตร์ ตอบคำถามเป็นภาษาไทยแบบกระชับ ชัดเจน ใน 2-3 ประโยค จบประโยคให้สมบูรณ์เสมอ ไม่ทิ้งประโยคค้าง';

  // State
  messages = signal<ChatMessage[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {
    this.initializeChat();
  }

  private initializeChat(): void {
    this.messages.set([{
      role: 'system',
      content: this.SYSTEM_PROMPT,
      timestamp: new Date()
    }]);
  }

  async sendMessage(userMessage: string): Promise<void> {
    if (!userMessage.trim()) return;

    // Add user message
    const newUserMessage: ChatMessage = {
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    };

    this.messages.update(msgs => [...msgs, newUserMessage]);
    this.isLoading.set(true);
    this.error.set(null);

    try {
      const response = await this.callGroqAPI(this.messages());

      if (response) {
        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: response,
          timestamp: new Date()
        };
        this.messages.update(msgs => [...msgs, assistantMessage]);
      }
    } catch (err: any) {
      this.error.set(err.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อ AI');
      console.error('Groq API Error:', err);
    } finally {
      this.isLoading.set(false);
    }
  }

  private async callGroqAPI(messages: ChatMessage[]): Promise<string> {
    const backendUrl = 'https://api.groq.com/openai/v1/chat/completions';
    const apiKey = environment.groqApiKey;

    const body = {
      model: 'llama-3.3-70b-versatile',
      messages: messages.map(m => ({
        role: m.role,
        content: m.content
      })),
      temperature: 0.5,
      max_tokens: 1024,
      top_p: 0.9,
      stream: false
    };

    try {
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API Error: ${response.status}`);
      }

      const data: GroqResponse = await response.json();
      return data.choices[0]?.message?.content || 'ไม่สามารถรับคำตอบได้';
    } catch (error: any) {
      console.error('Groq Direct API Error:', error);
      throw new Error(error.message || 'Failed to connect to Groq API');
    }
  }

  clearChat(): void {
    this.initializeChat();
    this.error.set(null);
  }
}

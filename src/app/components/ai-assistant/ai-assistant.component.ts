import { Component, signal, inject, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroqService } from '../../services/groq.service';

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="ai-assistant" [class.expanded]="isExpanded()">
      <!-- Toggle Button -->
      <button class="ai-toggle" (click)="toggleChat()" [class.has-new]="hasNewMessage()">
        <span class="avatar">👩‍🚀</span>
        <div class="toggle-text">
          <span class="label">AI ผู้ช่วย</span>
          <span class="name">อารียา</span>
        </div>
      </button>

      <!-- Chat Panel -->
      <div class="chat-panel" *ngIf="isExpanded()">
        <div class="chat-header">
          <div class="header-info">
            <span class="ai-avatar">👩‍🚀</span>
            <div>
              <h3>อารียา</h3>
              <p class="status">{{ groqService.isLoading() ? 'กำลังคิด...' : 'พร้อมให้บริการ' }}</p>
            </div>
          </div>
          <div class="header-controls">
            <button class="icon-btn" (click)="toggleMute()" [title]="isMuted() ? 'เปิดเสียง' : 'ปิดเสียง'">
              {{ isMuted() ? '🔇' : '🔊' }}
            </button>
            <button class="close-btn" (click)="toggleChat()">×</button>
          </div>
        </div>

        <div class="chat-messages" #messagesContainer>
          <div *ngFor="let msg of visibleMessages()" 
               class="message"
               [class.user]="msg.role === 'user'"
               [class.assistant]="msg.role === 'assistant'">
            <div class="message-avatar">
              {{ msg.role === 'user' ? '👤' : '👩‍🚀' }}
            </div>
            <div class="message-content">
              <div class="message-text">{{ msg.content }}</div>
              <div class="message-time">{{ formatTime(msg.timestamp) }}</div>
            </div>
          </div>

          <div *ngIf="groqService.isLoading()" class="message assistant typing">
            <div class="message-avatar">👩‍🚀</div>
            <div class="message-content">
              <div class="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>

          <div *ngIf="groqService.error()" class="error-message">
            ⚠️ {{ groqService.error() }}
          </div>
        </div>

        <div class="chat-input">
          <input 
            type="text" 
            [(ngModel)]="userInput"
            (keyup.enter)="sendMessage()"
            placeholder="ถามเกี่ยวกับอวกาศ..."
            [disabled]="groqService.isLoading()">
          <button 
            (click)="sendMessage()" 
            [disabled]="!userInput.trim() || groqService.isLoading()">
            <span *ngIf="!groqService.isLoading()">➤</span>
            <span *ngIf="groqService.isLoading()" class="spinner">⏳</span>
          </button>
        </div>

        <div class="quick-questions">
          <button *ngFor="let q of quickQuestions" 
                  (click)="askQuestion(q)"
                  class="quick-btn">
            {{ q }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .ai-assistant {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      z-index: 2000;
    }

    .ai-toggle {
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%);
      border: none;
      border-radius: 50px;
      padding: 12px 20px;
      color: white;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(124, 58, 237, 0.4);
      display: flex;
      align-items: center;
      gap: 12px;
      transition: all 0.3s ease;
      font-family: 'Chakra Petch', sans-serif;
      min-width: 140px;
    }

    .ai-toggle:hover {
      transform: translateY(-3px);
      box-shadow: 0 15px 40px rgba(124, 58, 237, 0.6);
    }

    .ai-toggle .avatar {
      font-size: 28px;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-5px); }
    }

    .toggle-text {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
    }

    .toggle-text .label {
      font-size: 10px;
      opacity: 0.9;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .toggle-text .name {
      font-size: 16px;
      font-weight: 700;
      font-family: 'Orbitron', sans-serif;
    }

    .ai-toggle.has-new::after {
      content: '';
      position: absolute;
      top: 5px;
      right: 5px;
      width: 12px;
      height: 12px;
      background: #ff4444;
      border-radius: 50%;
      animation: pulse 1s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.2); opacity: 0.7; }
    }

    .chat-panel {
      position: absolute;
      bottom: 80px;
      right: 0;
      width: 400px;
      height: 600px;
      background: rgba(10, 10, 30, 0.95);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(102, 126, 234, 0.3);
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
      animation: slideUp 0.3s ease;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .chat-header {
      padding: 20px;
      border-bottom: 1px solid rgba(102, 126, 234, 0.2);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .ai-avatar {
      font-size: 40px;
      filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.5));
    }

    .header-controls {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .icon-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: white;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      transition: all 0.3s ease;
    }

    .icon-btn:hover {
      background: rgba(102, 126, 234, 0.3);
      border-color: #667eea;
    }

    .chat-header h3 {
      margin: 0;
      color: #fff;
      font-size: 18px;
      font-family: 'Orbitron', sans-serif;
    }

    .status {
      margin: 0;
      font-size: 12px;
      color: #00ffff;
    }

    .close-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 20px;
      line-height: 1;
      transition: all 0.3s ease;
    }

    .close-btn:hover {
      background: rgba(255, 0, 0, 0.3);
      transform: rotate(90deg);
    }

    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .chat-messages::-webkit-scrollbar {
      width: 6px;
    }

    .chat-messages::-webkit-scrollbar-thumb {
      background: rgba(102, 126, 234, 0.5);
      border-radius: 3px;
    }

    .message {
      display: flex;
      gap: 10px;
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .message.user {
      flex-direction: row-reverse;
    }

    .message-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(102, 126, 234, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
    }

    .message-content {
      flex: 1;
      max-width: 70%;
    }

    .message-text {
      background: rgba(255, 255, 255, 0.1);
      padding: 12px 16px;
      border-radius: 15px;
      color: white;
      line-height: 1.6;
      font-size: 14px;
    }

    .message.user .message-text {
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%);
    }

    .message-time {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.5);
      margin-top: 5px;
      padding: 0 5px;
    }

    .typing-indicator {
      display: flex;
      gap: 4px;
      padding: 12px 16px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 15px;
      width: fit-content;
    }

    .typing-indicator span {
      width: 8px;
      height: 8px;
      background: #00ffff;
      border-radius: 50%;
      animation: typing 1.4s infinite;
    }

    .typing-indicator span:nth-child(2) {
      animation-delay: 0.2s;
    }

    .typing-indicator span:nth-child(3) {
      animation-delay: 0.4s;
    }

    @keyframes typing {
      0%, 60%, 100% { transform: translateY(0); }
      30% { transform: translateY(-10px); }
    }

    .error-message {
      background: rgba(255, 68, 68, 0.2);
      border: 1px solid rgba(255, 68, 68, 0.5);
      padding: 12px;
      border-radius: 10px;
      color: #ff4444;
      font-size: 13px;
      text-align: center;
    }

    .chat-input {
      padding: 15px 20px;
      border-top: 1px solid rgba(102, 126, 234, 0.2);
      display: flex;
      gap: 10px;
    }

    .chat-input input {
      flex: 1;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 25px;
      padding: 12px 20px;
      color: white;
      font-size: 14px;
      font-family: 'Chakra Petch', sans-serif;
    }

    .chat-input input::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }

    .chat-input input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 15px rgba(102, 126, 234, 0.3);
    }

    .chat-input button {
      width: 45px;
      height: 45px;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%);
      border: none;
      border-radius: 50%;
      color: white;
      font-size: 18px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .chat-input button:hover:not(:disabled) {
      transform: scale(1.1);
      box-shadow: 0 5px 20px rgba(124, 58, 237, 0.5);
    }

    .chat-input button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .quick-questions {
      padding: 15px 20px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      border-top: 1px solid rgba(102, 126, 234, 0.2);
    }

    .quick-btn {
      background: rgba(102, 126, 234, 0.2);
      border: 1px solid rgba(102, 126, 234, 0.4);
      color: #00ffff;
      padding: 8px 15px;
      border-radius: 15px;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-family: 'Chakra Petch', sans-serif;
    }

    .quick-btn:hover {
      background: rgba(102, 126, 234, 0.4);
      transform: translateY(-2px);
    }

    .spinner {
      display: inline-block;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `]
})
export class AiAssistantComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;

  groqService = inject(GroqService);

  isExpanded = signal(false);
  hasNewMessage = signal(false);
  isMuted = signal(false);
  userInput = '';

  quickQuestions = [
    'ดาวเคราะห์ไหนใหญ่ที่สุด?',
    'ดวงอาทิตย์ร้อนแค่ไหน?',
    'โลกห่างจากดวงอาทิตย์เท่าไหร่?'
  ];

  private shouldScrollToBottom = false;

  visibleMessages = signal(this.groqService.messages().filter(m => m.role !== 'system'));

  ngAfterViewChecked() {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  toggleChat() {
    this.isExpanded.update(v => !v);
    if (this.isExpanded()) {
      this.hasNewMessage.set(false);
    }
  }

  toggleMute() {
    this.isMuted.update(v => !v);
    if (this.isMuted()) {
      window.speechSynthesis.cancel();
    }
  }

  async sendMessage() {
    if (!this.userInput.trim()) return;

    const message = this.userInput;
    this.userInput = '';
    this.shouldScrollToBottom = true;

    await this.groqService.sendMessage(message);
    const messages = this.groqService.messages();
    this.visibleMessages.set(messages.filter(m => m.role !== 'system'));
    this.shouldScrollToBottom = true;

    // Speak the last message if it's from assistant
    const lastMsg = messages[messages.length - 1];
    if (lastMsg && lastMsg.role === 'assistant') {
      this.speak(lastMsg.content);
    }

    if (!this.isExpanded()) {
      this.hasNewMessage.set(true);
    }
  }

  askQuestion(question: string) {
    this.userInput = question;
    this.sendMessage();
  }

  formatTime(timestamp?: Date): string {
    if (!timestamp) return '';
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return 'เมื่อสักครู่';
    if (minutes < 60) return `${minutes} นาทีที่แล้ว`;

    return timestamp.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  }

  private scrollToBottom() {
    try {
      this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
    } catch (err) { }
  }

  private speak(text: string) {
    if (this.isMuted()) return;

    // Cleanup previous speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'th-TH'; // Default to Thai
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Attempt to select a better voice
    // This is optional as Chrome usually handles 'th-TH' correctly automatically
    const voices = window.speechSynthesis.getVoices();
    const thaiVoice = voices.find(v => v.lang === 'th-TH' || v.lang.includes('th'));
    if (thaiVoice) {
      utterance.voice = thaiVoice;
    }

    window.speechSynthesis.speak(utterance);
  }
}

import { Component, signal, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Message {
  text: string;
  sender: 'user' | 'ai';
  time: Date;
}

@Component({
  selector: 'app-space-teacher',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <!-- Floating Avatar (Teacher Head) -->
    <div class="teacher-avatar" (click)="toggleChat()" [class.active]="isOpen()">
      <div class="hologram-effect"></div>
      <div class="avatar-orbit"></div>
      <span class="pulse-ring"></span>
      <div class="avatar-label">ครูอารียา (AI)</div>
    </div>

    <!-- Chat Window -->
    <div class="chat-window-hud glass-panel" *ngIf="isOpen()">
      <div class="chat-header">
        <div class="status-dot"></div>
        <h3>ผู้เชี่ยวชาญด้านจักรวาลวิทยา</h3>
        <button class="close-chat" (click)="toggleChat()">×</button>
      </div>

      <div class="chat-messages" #scrollContainer>
        <div *ngFor="let msg of messages()" class="message-wrapper" [ngClass]="msg.sender">
          <div class="message-bubble">
            <div class="sender-name">{{ msg.sender === 'ai' ? 'ครูอารียา' : 'คุณ' }}</div>
            <p>{{ msg.text }}</p>
            <span class="time">{{ msg.time | date:'HH:mm' }}</span>
          </div>
        </div>
        <div *ngIf="isTyping()" class="typing-indicator">
          <span></span><span></span><span></span>
        </div>
      </div>

      <div class="chat-input-area">
        <input 
          type="text" 
          [(ngModel)]="userInput" 
          (keyup.enter)="sendMessage()" 
          placeholder="ถามเกี่ยวกับอวกาศ..."
          [disabled]="isTyping()"
        />
        <button (click)="sendMessage()" [disabled]="!userInput.trim() || isTyping()">ส่ง</button>
      </div>

      <div class="suggested-questions" *ngIf="messages().length < 3">
        <button (click)="ask('หลุมดำคืออะไร?')">หลุมดำคืออะไร?</button>
        <button (click)="ask('มีสิ่งมีชีวิตบนดาวอังคารไหม?')">มีน้ำบนดาวอังคารไหม?</button>
        <button (click)="ask('ดวงอาทิตย์เกิดจากอะไร?')">ดวงอาทิตย์เกิดจากอะไร?</button>
      </div>
    </div>
  `,
  styleUrl: './space-teacher.component.scss'
})
export class SpaceTeacherComponent implements AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  isOpen = signal(false);
  isTyping = signal(false);
  userInput = '';
  messages = signal<Message[]>([
    {
      text: 'สวัสดีค่ะ! ดิฉันชื่อ "อารียา" เป็นที่ปรึกษา AI ประจำระบบสุริยะแห่งนี้ ยินดีที่จะช่วยตอบคำถามเรื่องดาราศาสตร์และอวกาศให้คุณค่ะ มีอะไรที่อยากรู้เป็นพิเศษไหมคะ?',
      sender: 'ai',
      time: new Date()
    }
  ]);

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  toggleChat() {
    this.isOpen.update(v => !v);
  }

  sendMessage() {
    if (!this.userInput.trim()) return;

    const userMsg = this.userInput;
    this.userInput = '';
    
    this.messages.update(prev => [...prev, {
      text: userMsg,
      sender: 'user',
      time: new Date()
    }]);

    this.processAIResponse(userMsg);
  }

  ask(question: string) {
    this.userInput = question;
    this.sendMessage();
  }

  private processAIResponse(input: string) {
    this.isTyping.set(true);

    // Simulated Smart Response Logic for Space
    setTimeout(() => {
      let response = 'อืม... เป็นคำถามที่น่าสนใจมากค่ะ แต่ตอนนี้ข้อมูลส่วนนั้นกำลังปรับปรุงอยู่ คุณลองถามเรื่องพื้นฐานของดาวเคราะห์ในระบบสุริยะดูไหมคะ?';

      const query = input.toLowerCase();
      
      if (query.includes('ดาวอังคาร') || query.includes('mars')) {
        response = 'ดาวอังคารเป็นเป้าหมายหลักของการสำรวจในปัจจุบันค่ะ เพราะเราพบหลักฐานว่าเคยมีน้ำไหลบนพื้นผิว และมีสภาพแวดล้อมที่อาจเอื้อต่อการอยู่อาศัยในอดีตค่ะ';
      } else if (query.includes('หลุมดำ') || query.includes('black hole')) {
        response = 'หลุมดำคือบริเวณในอวกาศที่มีแรงโน้มถ่วงมหาศาลมาก จนแม้แต่แสงก็ไม่สามารถหนีออกมาได้ค่ะ มันเกิดจากการที่ดาวฤกษ์มวลมหาสมุทรยุบตัวลงเมื่อสิ้นอายุขัยค่ะ';
      } else if (query.includes('ดวงอาทิตย์') || query.includes('sun')) {
        response = 'ดวงอาทิตย์เป็นดาวฤกษ์ประเภท G2V ประกอบด้วยก๊าซไฮโดรเจนและฮีเลียมเป็นหลัก และสร้างพลังงานผ่านปฏิกิริยานิวเคลียร์ฟิวชันค่ะ';
      } else if (query.includes('โลก') || query.includes('earth')) {
        response = 'โลกเป็นดาวเคราะห์ดวงเดียวที่เราพบสิ่งมีชีวิตในตอนนี้ มีชั้นบรรยากาศที่มีออกซิเจนและน้ำในสถานะของเหลวที่อุดมสมบูรณ์ค่ะ';
      } else if (query.includes('ดวงจันทร์') || query.includes('moon')) {
        response = 'ดวงจันทร์เป็นบริวารดวงเดียวของโลกค่ะ มันมีความสำคัญมากต่อระบบนิเวศบนโลก โดยเฉพาะเรื่องน้ำขึ้นน้ำลง และช่วยให้แกนโลกนิ่งขึ้นด้วยค่ะ';
      } else if (query.includes('ใครสร้าง') || query.includes('คนทำ')) {
        response = 'มหัศจรรย์แห่งอวกาศนี้สร้างขึ้นโดยทีมวิศวกรและนักดาราศาสตร์ที่คุณกำลังสนทนาด้วยอยู่นี่แหละค่ะ! 😊';
      }

      this.messages.update(prev => [...prev, {
        text: response,
        sender: 'ai',
        time: new Date()
      }]);
      this.isTyping.set(false);
    }, 1500);
  }

  private scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }
}

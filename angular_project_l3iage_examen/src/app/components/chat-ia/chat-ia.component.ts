import { Component } from '@angular/core';

interface Message {
  sender: string;
  text: string;
}

@Component({
  selector: 'app-chat-ia',
  templateUrl: './chat-ia.component.html',
  styleUrls: ['./chat-ia.component.css']
})
export class ChatIAComponent {
  messages: Message[] = [
    { sender: 'IA', text: 'Bonjour, comment puis-je aider ?' }
  ];
  newMessage = '';

  sendMessage() {
    if (!this.newMessage.trim()) return;
    this.messages.push({ sender: 'Vous', text: this.newMessage });
    const toReply = this.newMessage;
    this.newMessage = '';
    setTimeout(() => {
      this.messages.push({ sender: 'IA', text: `Réponse automatique à : "${toReply}"` });
    }, 800);
  }
}

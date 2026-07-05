export type MessageSender = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  text: string
  sender: MessageSender
  createdAt: string
}

import { useState, useRef, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { sendMessage } from '../../../services/api/maxwellService';
import { Message, MailContext } from './types';

export function useMaxwellChat(mailContext?: MailContext | null, initialMessage?: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const hasInitialized = useRef(false);

  const scrollToBottom = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    let greeting = "Hello. I am Maxwell, your personal security assistant. I can help you verify suspicious messages, check for scams, or answer security questions. How can I assist you today?";
    
    if (mailContext) {
      greeting = `I just analyzed a message from ${mailContext.senderName}. The scan showed a ${mailContext.riskScore ? 100 - mailContext.riskScore : 0}% safety score.\n\nWhat would you like to know about this scan?`;
    }

    setMessages([{ role: 'assistant', content: greeting, timestamp: new Date() }]);

    if (initialMessage) {
      setTimeout(() => handleSendMessage(initialMessage), 500);
    }
  }, []);

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text || isLoading) return;

    const userMessage: Message = { role: 'user', content: text, timestamp: new Date() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const data = await sendMessage({
        messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        mailContext: mailContext || null,
      });
      const assistantContent = data.content || "I'm sorry, I couldn't generate a response.";
      setMessages(prev => [...prev, { role: 'assistant', content: assistantContent, timestamp: new Date() }]);

    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm sorry, I'm having a little trouble right now. Could you please try asking again?",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    messages,
    input,
    setInput,
    isLoading,
    scrollViewRef,
    handleSendMessage,
  };
}

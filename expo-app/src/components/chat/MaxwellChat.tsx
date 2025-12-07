import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { Header } from '../layout/Header';
import { colors, spacing, radius } from '../../theme/tokens';
import { sendMessage } from '../../services/api/maxwellService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface MailContext {
  mailType?: string;
  senderName?: string;
  senderOrg?: string;
  riskLevel?: string;
  riskScore?: number;
  summary?: string;
  details?: string;
  redFlags?: string[];
}

interface MaxwellChatProps {
  mailContext?: MailContext | null;
  initialMessage?: string;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function MaxwellChat({ mailContext, initialMessage }: MaxwellChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const hasInitialized = useRef(false);
  const insets = useSafeAreaInsets();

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

  return (
    <View style={styles.container}>
      <Header subtitle="Chat" />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={insets.top + 140}
      >
        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.map((message, index) => (
            <View key={index} style={styles.messageContainer}>
              {/* Timestamp */}
              <Text style={styles.timestamp}>{formatTime(message.timestamp)}</Text>
              
              {/* Message bubble - iOS style */}
              <View style={[
                styles.messageBubble,
                message.role === 'user' ? styles.messageBubbleUser : styles.messageBubbleAssistant,
              ]}>
                <Text style={[
                  styles.messageText,
                  message.role === 'user' ? styles.messageTextUser : styles.messageTextAssistant,
                ]}>
                  {message.content}
                </Text>
              </View>
            </View>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <View style={styles.messageContainer}>
              <View style={[styles.messageBubble, styles.messageBubbleAssistant]}>
                <ActivityIndicator size="small" color={colors.muted} />
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input Area - iOS Messages style */}
        <View style={[styles.inputContainer, { paddingBottom: insets.bottom + spacing.sm }]}>
          <View style={styles.inputWrapper}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Message"
              placeholderTextColor={colors.muted}
              style={styles.input}
              multiline
              editable={!isLoading}
              onSubmitEditing={() => handleSendMessage()}
              returnKeyType="send"
            />
          </View>
          <TouchableOpacity 
            style={[styles.sendButton, (!input.trim() || isLoading) && styles.sendButtonDisabled]}
            onPress={() => handleSendMessage()}
            disabled={!input.trim() || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <Feather name="arrow-up" size={20} color={colors.text} />
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.lg,
  },
  messageContainer: {
    marginBottom: spacing.sm,
  },
  timestamp: {
    fontSize: 11,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  messageBubble: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 18,
    maxWidth: '80%',
  },
  messageBubbleUser: {
    backgroundColor: colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  messageBubbleAssistant: {
    backgroundColor: colors.surfaceElevated,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  messageTextUser: {
    color: colors.text,
  },
  messageTextAssistant: {
    color: colors.text,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    backgroundColor: colors.background,
    borderTopWidth: 0.5,
    borderTopColor: colors.border,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 36,
    maxHeight: 100,
    justifyContent: 'center',
  },
  input: {
    fontSize: 16,
    color: colors.text,
    paddingTop: 0,
    paddingBottom: 0,
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  sendButtonDisabled: {
    backgroundColor: colors.muted,
  },
});

export default MaxwellChat;

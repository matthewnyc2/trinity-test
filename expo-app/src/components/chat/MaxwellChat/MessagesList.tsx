import React from 'react';
import { ScrollView, View, ActivityIndicator } from 'react-native';
import { Message } from './types';
import { MessageBubble } from './MessageBubble';
import { colors } from '../../../theme/tokens';
import { styles } from './styles';

interface MessagesListProps {
  messages: Message[];
  isLoading: boolean;
  scrollViewRef: React.RefObject<ScrollView>;
}

export function MessagesList({ messages, isLoading, scrollViewRef }: MessagesListProps) {
  return (
    <ScrollView
      ref={scrollViewRef}
      style={styles.messagesContainer}
      contentContainerStyle={styles.messagesContent}
    >
      {messages.map((message, index) => (
        <MessageBubble key={index} message={message} />
      ))}
      {isLoading && messages[messages.length - 1]?.role === 'user' && (
        <View style={styles.messageContainer}>
          <View style={[styles.messageBubble, styles.messageBubbleAssistant]}>
            <ActivityIndicator size="small" color={colors.muted} />
          </View>
        </View>
      )}
    </ScrollView>
  );
}

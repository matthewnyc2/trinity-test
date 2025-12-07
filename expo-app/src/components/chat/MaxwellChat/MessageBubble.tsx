import React from 'react';
import { View, Text } from 'react-native';
import { Message } from './types';
import { formatTime } from './formatTime';
import { styles } from './styles';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <View style={styles.messageContainer}>
      <Text style={styles.timestamp}>{formatTime(message.timestamp)}</Text>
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
  );
}

import React from 'react';
import { View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../../theme/tokens';
import { styles } from './styles';

interface ChatInputProps {
  input: string;
  setInput: (text: string) => void;
  isLoading: boolean;
  onSendMessage: () => void;
  paddingBottom: number;
}

export function ChatInput({ input, setInput, isLoading, onSendMessage, paddingBottom }: ChatInputProps) {
  return (
    <View style={[styles.inputContainer, { paddingBottom }]}>
      <View style={styles.inputWrapper}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Message"
          placeholderTextColor={colors.muted}
          style={styles.input}
          multiline
          editable={!isLoading}
          onSubmitEditing={onSendMessage}
          returnKeyType="send"
        />
      </View>
      <TouchableOpacity 
        style={[styles.sendButton, (!input.trim() || isLoading) && styles.sendButtonDisabled]}
        onPress={onSendMessage}
        disabled={!input.trim() || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={colors.primary} />
        ) : (
          <Feather name="arrow-up" size={20} color={colors.text} />
        )}
      </TouchableOpacity>
    </View>
  );
}

import React from 'react';
import { View, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from '../../layout/Header';
import { spacing } from '../../../theme/tokens';
import { MaxwellChatProps } from './types';
import { useMaxwellChat } from './useMaxwellChat';
import { MessagesList } from './MessagesList';
import { ChatInput } from './ChatInput';
import { styles } from './styles';

export function MaxwellChat({ mailContext, initialMessage }: MaxwellChatProps) {
  const insets = useSafeAreaInsets();
  const {
    messages,
    input,
    setInput,
    isLoading,
    scrollViewRef,
    handleSendMessage,
  } = useMaxwellChat(mailContext, initialMessage);

  return (
    <View style={styles.container}>
      <Header subtitle="Chat" />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={insets.top + 140}
      >
        <MessagesList
          messages={messages}
          isLoading={isLoading}
          scrollViewRef={scrollViewRef}
        />

        <ChatInput
          input={input}
          setInput={setInput}
          isLoading={isLoading}
          onSendMessage={() => handleSendMessage()}
          paddingBottom={insets.bottom + spacing.sm}
        />
      </KeyboardAvoidingView>
    </View>
  );
}

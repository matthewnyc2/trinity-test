import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

export function StyledTextInput(props: TextInputProps) {
  return <TextInput {...props} style={[styles.textInput, props.style]} />;
}

const styles = StyleSheet.create({
  textInput: {
    fontFamily: 'Inter-Regular',
    color: '#e8ecf5',
  },
});

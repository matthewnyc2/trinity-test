import React from 'react';
import { Text, StyleSheet, TextProps } from 'react-native';

export function StyledText(props: TextProps) {
  return <Text {...props} style={[styles.text, props.style]} />;
}

const styles = StyleSheet.create({
  text: {
    fontFamily: 'Inter-Regular',
    color: '#e8ecf5',
  },
});

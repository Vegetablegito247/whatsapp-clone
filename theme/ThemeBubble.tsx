import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeBubble({ style, sender2 = false, ...props }: any) {
  const colorTheme = useColorScheme() ?? 'light';
  const theme = colors[colorTheme];

  const bubbleColor = sender2 ? theme.bubble2 : theme.bubble;

  return (
    <View style={[{ backgroundColor: bubbleColor, alignSelf: sender2 ? 'flex-start' : 'flex-end' }, style, styles.bubble]} {...props} />
  )
}

const styles = StyleSheet.create({
  bubble: {
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
    maxWidth: '75%'
  }
})
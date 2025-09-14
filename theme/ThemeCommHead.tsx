import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeCommHead({ style, ...props }: any) {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = colors[colorScheme];

  return (
    <View style={[{ backgroundColor: theme.commHead }, style]} {...props} />
  )
}
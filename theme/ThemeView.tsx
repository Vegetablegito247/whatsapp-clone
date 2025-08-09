import { StyleSheet, View, useColorScheme } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeView({ style, ...props }: any) {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

  return (
    <View style={[{ backgroundColor: theme.background }, style]} {...props} />
  )
}

const styles = StyleSheet.create({})
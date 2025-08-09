import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours'

export default function ThemeInputText({ style, ...props }: any) {
    const colorTheme = useColorScheme() ?? 'light'
    const theme = colors[colorTheme];
  return (
    <View style={[{backgroundColor: theme.inputText, ...style}]} {...props} />
  )
}

const styles = StyleSheet.create({})
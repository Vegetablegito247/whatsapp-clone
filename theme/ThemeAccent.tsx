import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeAccent({ style, ...props }: any) {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme]

    return (
        <Text style={[{ color: theme.accent }, style]} {...props} />
    )
}

const styles = StyleSheet.create({})
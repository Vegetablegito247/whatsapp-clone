import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeAccent({ style, ...props }: any) {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme]

    return (
        <Text style={[style, { color: theme.accent }]} {...props} />
    )
}

const styles = StyleSheet.create({})
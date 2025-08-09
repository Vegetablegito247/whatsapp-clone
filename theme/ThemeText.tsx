import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeText({ style, title = false, ...props }: any) {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme]

    const textColor = title ? theme.title : theme.text;
    return (
        <Text style={[style, { color: textColor }]} {...props} />
    )
}

const styles = StyleSheet.create({})
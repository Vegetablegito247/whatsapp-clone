import { Image, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeLogo({ ...props }: any) {
    const colorTheme = useColorScheme() ?? 'light';
    const logo = colorTheme === 'dark' ? '' : '';

    return (
        <Image source={{ uri: logo }} {...props} />
    )
}

const styles = StyleSheet.create({})
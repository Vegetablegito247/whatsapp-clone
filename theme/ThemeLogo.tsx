import { Image, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from './colours';

export default function ThemeLogo({ ...props }: any) {
    const colorTheme = useColorScheme() ?? 'light';
    const logo = colorTheme === 'dark' ? require("../assets/images/dark.png") : require("../assets/images/light.png");

    return (
        <Image source={ logo } {...props} />
    )
}

const styles = StyleSheet.create({})
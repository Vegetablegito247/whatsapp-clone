import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function _layout() {
    return (
        <Stack screenOptions={{
            headerShown: false,
        }}>
            <Stack.Screen name='chats/[id]' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
                animationDuration: 3000,
            }} />
            <Stack.Screen name='updates/channels/[id]' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
                animationDuration: 3000,
            }} />
            <Stack.Screen name='updates/status/[id]' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_bottom',
                animationDuration: 3000,
            }} />
            <Stack.Screen name='coummunity/[id]' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
                animationDuration: 3000,
            }} />
            <Stack.Screen name='coummunity/communityView/[id]' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
                animationDuration: 3000,
            }} />
            <Stack.Screen name='/calls/[id]' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
                animationDuration: 3000,
            }} />
            <Stack.Screen name='chats/profile/[id]' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
                animationDuration: 3000,
            }} />
            <Stack.Screen name='chats/addChat' options={{
                presentation: 'fullScreenModal',
                animation: 'slide_from_right',
                animationDuration: 3000,
            }} />
        </Stack>
    )
}

const styles = StyleSheet.create({})
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { Provider } from 'react-redux'
import { store } from '@/store/store'

export default function _layout() {
    return (
        <Provider store={store}>
            <Stack screenOptions={{
                headerShown: false,
            }}>
                <Stack.Screen name='chats' options={{
                    presentation: 'fullScreenModal',
                    animation: 'slide_from_right'
                }} />
            </Stack>
        </Provider>
    )
}

const styles = StyleSheet.create({})
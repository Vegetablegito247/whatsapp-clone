import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function _layout() {
  return (
    <Stack screenOptions={{
      headerShown: false,
    }}>
      <Stack.Screen name='signup' options={{
        presentation: 'fullScreenModal',
        animation: 'slide_from_right',
        animationDuration: 3000,
      }} />
    </Stack>
  )
}

const styles = StyleSheet.create({})
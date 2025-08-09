import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { colors } from '@/theme/colours';
import { ChatBubbleLeftRightIcon, UserGroupIcon, PhoneIcon, MegaphoneIcon } from 'react-native-heroicons/solid';

export default function _layout() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: { backgroundColor: theme.background },
                tabBarActiveTintColor: theme.accent,
            }}
        >
            <Tabs.Screen
                name="chat"
                options={{
                    tabBarLabel: 'Chats',
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                backgroundColor: focused ? theme.accent : 'transparent',
                                paddingHorizontal: 10,
                                paddingVertical: 2,
                                borderRadius: 20,
                            }}
                        >
                            <ChatBubbleLeftRightIcon color={`${focused ? theme.iconActive : theme.text}`} />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="updates"
                options={{
                    tabBarLabel: 'Updates',
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                backgroundColor: focused ? theme.accent : 'transparent',
                                paddingHorizontal: 10,
                                paddingVertical: 2,
                                borderRadius: 20,
                            }}
                        >
                            <MegaphoneIcon color={`${focused ? theme.iconActive : theme.text}`} />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="communities"
                options={{
                    tabBarLabel: 'Communities',
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                backgroundColor: focused ? theme.accent : 'transparent',
                                paddingHorizontal: 10,
                                paddingVertical: 2,
                                borderRadius: 20,
                            }}
                        >
                            <UserGroupIcon color={`${focused ? theme.iconActive : theme.text}`} />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="calls"
                options={{
                    tabBarLabel: 'Calls',
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                backgroundColor: focused ? theme.accent : 'transparent',
                                paddingHorizontal: 10,
                                paddingVertical: 2,
                                borderRadius: 20,
                            }}
                        >
                            <PhoneIcon color={`${focused ? theme.iconActive : theme.text}`} />
                        </View>
                    ),
                }}
            />
        </Tabs>

    )
}

const styles = StyleSheet.create({})
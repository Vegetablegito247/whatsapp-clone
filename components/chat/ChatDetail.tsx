import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { chatData } from '@/data/data'
import ThemeBubble from '@/theme/ThemeBubble'
import ThemeText from '@/theme/ThemeText'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'

export default function ChatDetail() {
    const currentUser = 'Alex'
    return (
        <ThemeCommunityBg className='flex-1 px-3 py-4'>
            <FlatList
                data={chatData}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item, index }) => (
                    item.sender === currentUser ? (
                        <ThemeBubble>
                            <ThemeText>{item.message}</ThemeText>
                            <ThemeText className='text-[10px] text-gray-500'>{item.timestamp}</ThemeText>
                        </ThemeBubble>
                    ) : (
                        <ThemeBubble sender2={true}>
                            <ThemeText>{item.message}</ThemeText>
                            <ThemeText className='text-[10px] text-gray-500'>{item.timestamp}</ThemeText>
                        </ThemeBubble>
                    )
                )}
            />
        </ThemeCommunityBg>
    )
}

const styles = StyleSheet.create({})
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { chatData } from '@/data/data'
import ThemeBubble from '@/theme/ThemeBubble'
import ThemeText from '@/theme/ThemeText'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { LockClosedIcon } from 'react-native-heroicons/outline'
import ThemeView from '@/theme/ThemeView'

interface ChatMsg {
    id: string;
    sender: string;
    receiver: string;
    message: string;
    timeStamp: any;
}

export default function ChatDetail() {
    const chatData = useSelector((state: RootState) => state.chatMsg.chatMsg);
    const currChat = useSelector((state: RootState) => state.chatMsg.currChat);

    const [perChat, setPerChat] = useState<ChatMsg[]>([]);

    const currentUser = 'Alex'

    // Fetch personal chat
    useEffect(() => {
        const getPersonalChat = chatData.filter((data) => data.sender === currentUser && data.receiver === currChat.name)
        setPerChat(getPersonalChat);
    }, [chatData, currChat, currentUser])

    // Format time
    const formatTime = (timestamp: number) => {
        const time = new Date(timestamp);

        const formatedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        return formatedTime;
    }

    const today =  Date.now();

    const formatDate = (date: string | number | Date) => {
        const day = new Date(date);

        const formattedDay = day.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

        return formattedDay;
    }

    return (
        <ThemeCommunityBg className='flex-1 px-3 py-4'>
            { perChat.length === 0 ? (
                <View className='w-full flex-col items-center justify-center gap-2'>
                    <ThemeView className='p-1 rounded-md'><Text className='text-yellow-300 text-[10px]'>{formatDate(today)}</Text></ThemeView>
                    <ThemeView className='p-1 rounded-md max-w-[70%]'>
                        <Text className='text-yellow-300 text-[10px] text-center'>Messages and calls are end-to-end encrypted. Only people in this chat can read, listen to, or share them. Learn more</Text>
                    </ThemeView>
                </View>) : (
                <FlatList
                    data={perChat}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item, index }) => (
                        item.sender === currentUser ? (
                            <ThemeBubble style={{ padding: 10 }}>
                                <ThemeText>{item.message}</ThemeText>
                                <ThemeText className='text-[10px] text-gray-500'>{formatTime(item.timeStamp)}</ThemeText>
                            </ThemeBubble>
                        ) : (
                            <ThemeBubble style={{ padding: 10 }} sender2={true}>
                                <ThemeText>{item.message}</ThemeText>
                                <ThemeText className='text-[10px] text-gray-500'>{formatTime(item.timeStamp)}</ThemeText>
                            </ThemeBubble>
                        )
                    )}
                />)
            }
        </ThemeCommunityBg>
    )
}

const styles = StyleSheet.create({})
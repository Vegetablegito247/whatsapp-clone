import { Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeView from '@/theme/ThemeView'
import ThemeText from '@/theme/ThemeText'
import { calls } from '@/data/data'
import { Image } from 'react-native'
import ThemeAccent from '@/theme/ThemeAccent'
import { ArrowDownLeftIcon, ArrowUpRightIcon, VideoCameraIcon, PhoneIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeInput from '@/theme/ThemeInput'
import { useRouter } from 'expo-router'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { setCurrChat } from '@/store/chatStore/chatMsgSlice'

interface CurrChat {
    id: string,
    name: string,
    message: string,
    timestamp: string,
    image: string
}

export default function CallList() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = colors[colorScheme];

    const dispatch = useDispatch<AppDispatch>();
    const currChat = useSelector((state: RootState) => state.chatMsg.currChat)

    const router = useRouter();

    const handleDispatch = (data: CurrChat) => {
        dispatch(setCurrChat(data))
        router.push(`/chats/${data.id}` as any)

        console.log(currChat)
    }

    return (
        <ScrollView className='flex-1 px-3 py-4'>
            <ThemeView>
                <View className='flex-row items-center justify-between'>
                    <ThemeText className='font-bold text-2xl'>Favourites</ThemeText>
                    <ThemeInput className='flex-row items-center px-4 py-2 rounded-full'>
                        <ThemeText className='font-semibold text-[14px] rounded-full'>More</ThemeText>
                    </ThemeInput>
                </View>
                <View>
                    {
                        calls.slice(0, 2).map((item, index) => (
                            <View key={index} className='flex-row items-center justify-between w-full py-3'>
                                <View className='flex-row items-center gap-3'>
                                    <Image className="w-12 h-12 rounded-full" source={{ uri: item.image }} />
                                    <ThemeText className='font-semibold text-lg'>{item.name}</ThemeText>
                                </View>
                                <View className='flex-row items-center gap-3'>
                                    <PhoneIcon size={20} color={theme.text} />
                                    <VideoCameraIcon size={20} color={theme.text} />
                                </View>
                            </View>
                        ))
                    }
                </View>

                {/* Recents */}
                <ThemeText className='font-bold text-2xl py-3'>Recent</ThemeText>

                {/* Call list */}
                <View className='mb-[10rem]'>
                    {
                        calls.map((item, index) => (
                            <Pressable
                                onPress={() => router.push(`/calls/${item.id}`)}
                                key={item.id}
                            >
                                <View className="flex-row items-center justify-between py-3">
                                    <View className="flex-row items-center gap-3">
                                        <Image source={{ uri: item.image }} className="w-12 h-12 rounded-full" />
                                        <View className="flex-col">
                                            <Text style={{ color: item.caller === 'missed' ? 'red' : theme.text }} className={`font-semibold text-lg`}>
                                                {item.name}
                                            </Text>
                                            <View className='flex-row items-center gap-2'>
                                                {
                                                    item.caller === 'incoming' ? (
                                                        <ArrowUpRightIcon size={16} color='green' />
                                                    ) : (
                                                        <ArrowDownLeftIcon size={16} color={item.caller === 'missed' ? 'red' : 'green'} />
                                                    )
                                                }
                                                <ThemeText>{item.date}</ThemeText>
                                            </View>
                                        </View>
                                    </View>
                                    {
                                        item.callType === 'video' ? (
                                            <VideoCameraIcon size={20} color={theme.text} />
                                        ) : (
                                            <PhoneIcon size={20} color={theme.text} />
                                        )
                                    }
                                </View>

                                {/* Separator (don't render after last item) */}
                                {index !== calls.length - 1 && <View className="my-1" />}
                            </Pressable>
                        ))
                    }
                </View>
            </ThemeView>
        </ScrollView>
    )
}

const styles = StyleSheet.create({})
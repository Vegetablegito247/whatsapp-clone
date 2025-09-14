import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemeView from '@/theme/ThemeView'
import ThemeText from '@/theme/ThemeText'
import ThemeInput from '@/theme/ThemeInput'
import { channels, chats } from '@/data/data'
import ThemeAccent from '@/theme/ThemeAccent'
import { useRouter } from 'expo-router'

export default function ChannelList() {
    const router = useRouter();
    return (
        <ThemeView className='mt-5'>
            <View className='flex-row items-center justify-between'>
                <ThemeText className='font-bold text-2xl'>Channels</ThemeText>
                <ThemeInput className='flex-row items-center px-4 py-2 rounded-full'>
                    <ThemeText className='font-semibold text-[14px] rounded-full'>Explore</ThemeText>
                </ThemeInput>
            </View>
            {/* Chat list */}
            <View className='mb-[10rem]'>
                {
                    channels.map((item, index) => (
                        <Pressable
                            onPress={() => router.push(`/updates/channels/${item.id}`)}
                            key={item.id}
                        >
                            <View className="flex-row items-center justify-between p-3">
                                <View className="flex-row items-center gap-3">
                                    <Image source={{ uri: item.image }} className="w-12 h-12 rounded-full" />
                                    <View className="flex-col">
                                        <ThemeText title={true} className="font-semibold text-lg">
                                            {item.name}
                                        </ThemeText>
                                        <ThemeText>
                                            {item.message.length > 15 ? item.message.substring(0, 15) + '...' : item.message}
                                        </ThemeText>
                                    </View>
                                </View>
                                <ThemeAccent className="text-[12px]" title={true}>
                                    {item.timestamp}
                                </ThemeAccent>
                            </View>

                            {/* Separator (don't render after last item) */}
                            {index !== chats.length - 1 && <View className="my-1" />}
                        </Pressable>
                    ))
                }
            </View>
        </ThemeView>
    )
}

const styles = StyleSheet.create({})
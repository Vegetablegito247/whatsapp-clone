import { Dimensions, Image, Platform, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeView from '@/theme/ThemeView'
import ThemeCard from '@/theme/ThemeCard'
import ThemeText from '@/theme/ThemeText'
import { ArrowLeftIcon, ChatBubbleBottomCenterIcon, EllipsisVerticalIcon, PhoneArrowUpRightIcon, PhoneIcon, VideoCameraIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { useSelector } from 'react-redux'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

const { width, height } = Dimensions.get('window');

export default function CallInfo() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const dispatch = useDispatch<AppDispatch>();
    const currChat = useSelector((state: RootState) => state.chatMsg.currChat)

    const router = useRouter();

    // const handleDispatch = (data: CurrChat) => {
    //     dispatch(setCurrChat(data))
    //     router.push(`/chats/${data.id}` as any)

    //     console.log(currChat)
    // }

    return (
        <SafeAreaView edges={['top']} className={`flex-1 relative`}>
            <ThemeCommunityBg className='flex-1' style={{ height: height }}>
                <ThemeCard className='flex-row justify-between items-center px-3 py-4 border-b border-slate-400'>
                    <View className='flex-row items-center gap-2'>
                        <ArrowLeftIcon size={25} color={theme.text} />
                        <ThemeText className='text-[20px]'>Call info</ThemeText>
                    </View>
                    <EllipsisVerticalIcon size={25} color={theme.text} />
                </ThemeCard>

                {/* Caller details */}
                <ThemeCard className='flex-col items-center justify-center py-4 gap-2 mb-3 shadow-md shadow-slate-800'>
                    <Image className='w-[120px] h-[120px] rounded-full object-cover' source={{ uri: 'https://www.dinneratthezoo.com/wp-content/uploads/2018/06/shrimp-alfredo-6.jpg' }} />
                    <View className='flex-col items-center gap-2'>
                        <ThemeText className='text-[20px] font-semibold'>John Smith</ThemeText>
                        <ThemeText className='text-[18px]'>1 (234) 567-8901</ThemeText>
                    </View>
                    <View className='flex-row gap-3 items-center'>
                        <View className='flex-col gap-2 justify-center items-center w-[100px] h-[80px] border border-1 border-slate-400 rounded-3xl'>
                            <ChatBubbleBottomCenterIcon size={25} color={theme.text} />
                            <ThemeText>Message</ThemeText>
                        </View>
                        <View className='flex-col gap-2 justify-center items-center w-[100px] h-[80px] border border-1 border-slate-400 rounded-3xl'>
                            <PhoneIcon size={25} color={theme.text} />
                            <ThemeText>Audio</ThemeText>
                        </View>
                        <View className='flex-col gap-2 justify-center items-center w-[100px] h-[80px] border border-1 border-slate-400 rounded-3xl'>
                            <VideoCameraIcon size={25} color={theme.text} />
                            <ThemeText>Video</ThemeText>
                        </View>
                    </View>
                </ThemeCard>

                <ThemeCard className='px-3 py-4 flex-1'>
                    <ScrollView>
                        <ThemeText className='font-semibold mb-5 text-slate-400'>Today</ThemeText>
                        <View className='flex-col gap-2'>
                            <View className='flex-row items-center justify-between'>
                                <View className='flex-row gap-4 items-center'>
                                    <PhoneArrowUpRightIcon size={25} color={theme.text} />
                                    <View>
                                        <ThemeText>Outgoing</ThemeText>
                                        <Text className='text-slate-400 text-[12px]'>8:54 a.m.</Text>
                                    </View>
                                </View>
                                <Text className='text-slate-400 text-[12px]'>Not answered</Text>
                            </View>
                        </View>
                    </ScrollView>
                </ThemeCard>
            </ThemeCommunityBg>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
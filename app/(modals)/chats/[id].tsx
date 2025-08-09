import { Image, Platform, SafeAreaView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeText from '@/theme/ThemeText'
import { EllipsisVerticalIcon, PhoneIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeView from '@/theme/ThemeView'
import ChatDetail from '@/components/chat/ChatDetail'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

export default function ChatView() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    return (
        <SafeAreaView className={`${ios ? '' : 'pt-10'} flex-1 relative`}>
            <ThemeCommunityBg className='flex-1'>
                <ThemeView className='flex-row justify-between items-center px-3 py-4'>
                    <View className='flex-row items-center gap-2'>
                        <Image source={{ uri: 'https://www.dinneratthezoo.com/wp-content/uploads/2018/06/shrimp-alfredo-6.jpg' }} className="w-12 h-12 rounded-full object-cover" />
                        <View>
                            <ThemeText>Jane smith</ThemeText>
                            <ThemeText className='text-[12px] text-gray-500'>Last seen 2 hours ago</ThemeText>
                        </View>
                    </View>
                    <View className='flex-row gap-2 items-center'>
                        <PhoneIcon size={25} color={theme.text} />
                        <EllipsisVerticalIcon size={25} color={theme.text} />
                    </View>
                </ThemeView>

                {/* Messages */}
                <ChatDetail />
            </ThemeCommunityBg>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
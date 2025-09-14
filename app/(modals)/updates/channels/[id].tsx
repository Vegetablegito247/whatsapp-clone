import { Dimensions, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeText from '@/theme/ThemeText'
import { BellSlashIcon, CameraIcon, EllipsisVerticalIcon, FaceSmileIcon, MicrophoneIcon, PaperClipIcon, PhoneIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeView from '@/theme/ThemeView'
import ChatDetail from '@/components/chat/ChatDetail'
import ThemeInput from '@/theme/ThemeInput'
import ThemeAccent from '@/theme/ThemeAccent'
import ChannelDetail from '@/components/update/channel/ChannelDetail'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

const { width, height } = Dimensions.get('window');


export default function ChannelView() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    return (
        <SafeAreaView edges={['top']} className={`flex-1 relative`}>
            <KeyboardAvoidingView
                behavior={'padding'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
                className='flex-1'
                style={{ backgroundColor: theme.commBg }}
            >
                <ThemeCommunityBg className='flex-1' style={{ height: height }}>
                    <ThemeView className='flex-row justify-between items-center px-3 py-4'>
                        <View className='flex-row items-center gap-2'>
                            <Image source={{ uri: 'https://www.nctj.com/wp-content/uploads/2023/05/Sky-News-jobs-board-1.png' }} className="w-12 h-12 rounded-full object-cover" />
                            <View>
                                <ThemeText>Sky news</ThemeText>
                                <ThemeText className='text-[12px] text-gray-500'>12.6M followers</ThemeText>
                            </View>
                        </View>
                        <View className='flex-row gap-2 items-center'>
                            <BellSlashIcon size={25} color={theme.text} />
                            <EllipsisVerticalIcon size={25} color={theme.text} />
                        </View>
                    </ThemeView>

                    {/* Messages */}
                    <ChannelDetail />
                </ThemeCommunityBg>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
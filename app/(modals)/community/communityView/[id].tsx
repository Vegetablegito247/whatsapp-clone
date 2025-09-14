import { Dimensions, Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeText from '@/theme/ThemeText'
import { CameraIcon, EllipsisVerticalIcon, FaceSmileIcon, MicrophoneIcon, PaperClipIcon, PhoneIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeView from '@/theme/ThemeView'
import ChatDetail from '@/components/chat/ChatDetail'
import ThemeInput from '@/theme/ThemeInput'
import ThemeAccent from '@/theme/ThemeAccent'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

const { width, height } = Dimensions.get('window');


export default function GroupView() {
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
                            <Image source={{ uri: 'https://www.dinneratthezoo.com/wp-content/uploads/2018/06/shrimp-alfredo-6.jpg' }} className="w-12 h-12 rounded-full object-cover" />
                            <View>
                                <ThemeText>YumUnity</ThemeText>
                                <ThemeText className='text-[12px] text-gray-500'>Announcement</ThemeText>
                            </View>
                        </View>
                        <View className='flex-row gap-2 items-center'>
                            <PhoneIcon size={25} color={theme.text} />
                            <EllipsisVerticalIcon size={25} color={theme.text} />
                        </View>
                    </ThemeView>

                    {/* Messages */}
                    <ChatDetail />

                    {/* Send message */}
                    <View className='flex-row justify-between items-center w-full px-3 py-4'>
                        <ThemeInput className='w-[82%] px-3 py-2 flex-row items-center justify-between rounded-full'>
                            <View className='flex-row items-center gap-2 w-[66%]'>
                                <FaceSmileIcon size={25} color={theme.text} />
                                <TextInput multiline={true} style={{ color: theme.inputText, textAlignVertical: 'center' }} placeholderTextColor={theme.inputText} placeholder='Message' className='py-1 px-1 h-12 text-[16px]' />
                            </View>
                            <View className='flex-row items-center gap-2'>
                                <PaperClipIcon size={25} color={theme.text} />
                                <CameraIcon size={25} color={theme.text} />
                            </View>
                        </ThemeInput>
                        <View style={{ backgroundColor: theme.bubble, width: 50, height: 50 }} className='rounded-full flex-row items-center justify-center'>
                            <MicrophoneIcon size={25} color={theme.text} />
                        </View>
                    </View>
                </ThemeCommunityBg>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
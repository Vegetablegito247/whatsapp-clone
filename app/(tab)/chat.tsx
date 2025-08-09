import { Platform, SafeAreaView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeView from '@/theme/ThemeView'
import { CameraIcon, EllipsisVerticalIcon } from 'react-native-heroicons/outline';
import { FolderPlusIcon } from 'react-native-heroicons/solid';
import { colors } from '@/theme/colours'
import ChatList from '@/components/chat/ChatList'
import ThemeAccent from '@/theme/ThemeAccent'
import { useNavigation, useRouter } from 'expo-router';

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

export default function Chat() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const navigation = useNavigation<any>();

    const handleNavigate = () => {
        navigation.navigate('')
    }

    return (
        <SafeAreaView className={`${ios ? '' : 'pt-10'} flex-1 relative`}>
            <ThemeView className='flex-1'>
                <ThemeView className='flex-row justify-between items-center px-3 py-4'>
                    <ThemeAccent className='text-2xl font-bold'>BlackCyber</ThemeAccent>
                    <View className='flex-row gap-2 items-center'>
                        <CameraIcon size={28} color={theme.text} />
                        <EllipsisVerticalIcon size={28} color={theme.text} />
                    </View>
                </ThemeView>

                {/* Chat list */}
                <ChatList handleNavigate={handleNavigate} />

                {/* plus icon */}
                <View style={{ backgroundColor: theme.accent }} className='absolute bottom-4 right-3 rounded-xl flex-row justify-center items-center z-40 w-14 h-14'>
                    <FolderPlusIcon size={25} color={theme.iconActive} />
                </View>
            </ThemeView>
        </SafeAreaView>
    )
}
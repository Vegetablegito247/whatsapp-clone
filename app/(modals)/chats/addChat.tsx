import { Dimensions, Image, Platform, Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeView from '@/theme/ThemeView'
import { EllipsisVerticalIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeText from '@/theme/ThemeText'
import { useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { useRouter } from 'expo-router'
import { useDispatch } from 'react-redux'
import { setCurrChat, setReceiverData, setRoomId } from '@/store/chatStore/chatMsgSlice'
import { UserMainData } from '@/interface/interface'
import { socket } from '@/connection/socket'

const ios = Platform.OS === 'ios';
const { width, height } = Dimensions.get('window');

interface CurrChat {
    id: string,
    name: string,
    message: string,
    timestamp: string,
    image: string
}

export default function addChat() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();

    const users = useSelector((state: RootState) => state.userApi.users);
    const user = useSelector((state: RootState) => state.userApi.user);

    // const handleDispatch = (data: CurrChat) => {
    //     dispatch(setCurrChat(data))
    //     router.push(`/chats/${data.id}` as any)
    // }

    const handleDispatch = (data: UserMainData) => {
        const roomId = [user?._id, data._id].sort().join('_')

        dispatch(setRoomId(roomId))
        dispatch(setReceiverData(data))

        router.push(`/chats/${roomId}` as any)
    }

    return (
        <SafeAreaView edges={['top']} className='flex-1'>
            <ThemeCommunityBg className='flex-1' style={{ height: height }}>
                <ThemeView className='flex-row justify-between items-center px-3 py-4'>
                    <View className='flex-row items-center gap-2'>
                        <ThemeText className='text-[18px] font-semibold'>Select a contact to chat with</ThemeText>
                    </View>
                    <View className='flex-row gap-2 items-center'>
                        <MagnifyingGlassIcon size={25} color={theme.text} />
                        <EllipsisVerticalIcon size={25} color={theme.text} />
                    </View>
                </ThemeView>

                {/* People list */}
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    className='flex-1'
                    style={{ backgroundColor: theme.commBg }}
                >
                    <View>
                        {
                            users.map((user) => (
                                <Pressable
                                    onPress={() => handleDispatch(user)}
                                    key={user._id}
                                >
                                    <View className="flex-row items-center justify-between p-3">
                                        <View className="flex-row items-center gap-3">
                                            <Image source={{ uri: user.profilePicture }} className="w-12 h-12 rounded-full" />
                                            <View>
                                                <ThemeText title={true} className="font-semibold text-lg">{user.firstName} {user.lastName}</ThemeText>
                                                <ThemeText>{user.bio}</ThemeText>
                                            </View>
                                        </View>
                                    </View>
                                </Pressable>
                            ))
                        }
                    </View>
                </ScrollView>
            </ThemeCommunityBg>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
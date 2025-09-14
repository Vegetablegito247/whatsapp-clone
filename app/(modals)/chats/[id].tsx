import { Dimensions, Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeText from '@/theme/ThemeText'
import { CameraIcon, EllipsisVerticalIcon, FaceSmileIcon, MicrophoneIcon, PaperAirplaneIcon, PaperClipIcon, PhoneIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeView from '@/theme/ThemeView'
import ChatDetail from '@/components/chat/ChatDetail'
import ThemeInput from '@/theme/ThemeInput'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { addChatMsg, clearData } from '@/store/chatStore/chatMsgSlice'
import { useSelector } from 'react-redux'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { socket } from '@/connection/socket'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

const { width, height } = Dimensions.get('window');

interface ChatMsg {
    id: string;
    sender: string;
    receiver: string;
    message: string;
    timeStamp: any;
}

export default function ChatView() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const user = useSelector((state: RootState) => state.userApi.user);

    const currChatData = useSelector((state: RootState) => state.chatMsg.currChat);
    const roomId = useSelector((state: RootState) => state.chatMsg.roomId);
    const receiverData = useSelector((state: RootState) => state.chatMsg.receiverData);
    const dispatch = useDispatch<AppDispatch>();

    const [userPresence, setUserPresence] = useState<Record<string, boolean>>({})

    // Emitting joining room and leaving room
    useEffect(() => {
        if (!user || roomId) return;

        // Join room when entering chat
        socket.emit('chat_room', roomId, user._id);

        // Leave room when navigating away
        return () => {
            socket.emit('leave_room', roomId, user._id)
        }
    }, [roomId, user])

    // Listening for user presence
    useEffect(() => {
        socket.on('user_present', ({ user_id }) => {
            console.log(`${user_id} is in the chat`);
            setUserPresence((prev) => ({ ...prev, [user_id]: true }))
        });

        socket.on('user_absent', ({ userId }) => {
            console.log(`${userId} left the chat`);
            setUserPresence((prev) => ({ ...prev, [userId]: false }));
        });

        return () => {
            socket.off('user_present')
            socket.off('user_absent')
        }
    }, [])

    const [msg, setMsg] = useState<ChatMsg>({
        id: '',
        sender: 'Alex',
        receiver: currChatData.name,
        message: '',
        timeStamp: new Date().getTime(),
    })

    const [hasChar, setHasChar] = useState(false)

    const handleChange = (value: string) => {
        setMsg(prev => ({ ...prev, message: value }));
        setHasChar(value.trim().length > 0);
    };


    const SendMsg = () => {
        if (msg.message.trim().length > 0) {

            const newMsg: ChatMsg = {
                ...msg,
                id: Math.random().toString(36).substring(2, 15),
                timeStamp: Date.now(),
            }

            dispatch(addChatMsg(newMsg));
            // dispatch(clearData());

            setMsg({
                id: '',
                sender: 'Alex',
                receiver: currChatData.name,
                message: '',
                timeStamp: new Date().getTime(),
            });
        }
        setHasChar(false)
    }

    const router = useRouter();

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
                            <Image source={{ uri: currChatData.image }} className="w-12 h-12 rounded-full object-cover" />
                            <TouchableOpacity onPress={() => router.push(`/chats/profile/${currChatData.id}`)}>
                                <ThemeText>{currChatData.name}</ThemeText>
                                <ThemeText className='text-[12px] text-gray-500'>Last seen 2 hours ago</ThemeText>
                            </TouchableOpacity>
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
                                <TextInput
                                    onChangeText={handleChange}
                                    value={msg.message}
                                    multiline={true}
                                    style={{ color: theme.inputText, textAlignVertical: 'center' }}
                                    placeholderTextColor={theme.inputText}
                                    placeholder='Message'
                                    className='py-1 px-1 h-12 w-[95%] text-[16px] ' />
                            </View>
                            <View className='flex-row items-center gap-2'>
                                {
                                    hasChar ? (
                                        <Pressable style={{ backgroundColor: theme.accent }} className='w-[45px] h-[45px] rounded-full flex-row items-center justify-center' onPress={SendMsg}>
                                            <PaperAirplaneIcon size={25} color='white' />
                                        </Pressable>
                                    ) : (
                                        <>
                                            <PaperClipIcon onPress={SendMsg} size={25} color={theme.text} />
                                            <CameraIcon size={25} color={theme.text} />
                                        </>
                                    )
                                }
                            </View>
                        </ThemeInput>
                        <View style={{ backgroundColor: theme.accent, width: 50, height: 50 }} className='rounded-full flex-row items-center justify-center'>
                            <MicrophoneIcon size={25} color='white' />
                        </View>
                    </View>
                </ThemeCommunityBg>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
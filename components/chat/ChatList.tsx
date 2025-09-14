import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import React, { useState } from 'react'
import ThemeView from '@/theme/ThemeView'
import { UserIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import ThemeText from '@/theme/ThemeText'
import ThemeAccent from '@/theme/ThemeAccent'
import ThemeInput from '@/theme/ThemeInput'
import { colors } from '@/theme/colours'
import { category, chats } from '@/data/data'
import { useNavigation, useRouter } from 'expo-router'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { setCurrChat } from '@/store/chatStore/chatMsgSlice'
import { useSelector } from 'react-redux'

interface CurrChat {
    id: string,
    name: string,
    message: string,
    timestamp: string,
    image: string
}

export default function ChatList({ handleNavigate }: any) {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const [activeCategory, setActiveCategory] = useState<number>(0)
    const handleActiveCategory = (id: number) => {
        setActiveCategory(id)
    }

    const dispatch = useDispatch<AppDispatch>();
    const currChat = useSelector((state: RootState) => state.chatMsg.currChat)

    const router = useRouter();

    const handleDispatch = (data: CurrChat) => {
        dispatch(setCurrChat(data))
        router.push(`/chats/${data.id}` as any)

        console.log(currChat)
    }

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            className='flex-1'
            style={{ backgroundColor: theme.background }}
        >
            <ThemeView>
                <ThemeView className='px-3 py-4'>
                    <ThemeInput className='flex-row items-center gap-3 px-3 py-2 rounded-full mb-5'>
                        <MagnifyingGlassIcon size={20} color={theme.inputText} />
                        <TextInput style={{ color: theme.inputText }} placeholderTextColor={theme.inputText} placeholder='Ask meta AI or search' />
                    </ThemeInput>
                    <FlatList
                        data={category}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => item.id}
                        ItemSeparatorComponent={() => <View className='mr-4' />}
                        renderItem={({ item, index }) => (
                            <Pressable onPress={() => handleActiveCategory(index)} style={{ borderColor: theme.inputText, backgroundColor: activeCategory === index ? theme.accent : 'transparent' }} className={`flex-row items-center justify-center py-2 px-3 rounded-3xl border`}>
                                <Text style={{ color: activeCategory === index ? theme.iconActive : theme.text }}>{item.type}</Text>
                            </Pressable>
                        )}
                    />
                </ThemeView>
                <View className='mb-[10rem]'>
                    {
                        chats.map((item, index) => (
                            <Pressable
                                onPress={() => handleDispatch(item)}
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
        </ScrollView>
    )
}

const styles = StyleSheet.create({})
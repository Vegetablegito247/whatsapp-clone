import { Image, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import React from 'react'
import { colors } from '@/theme/colours';
import ThemeCard from '@/theme/ThemeCard';
import { ChevronRightIcon, PlusCircleIcon, UserGroupIcon } from 'react-native-heroicons/solid';
import ThemeText from '@/theme/ThemeText';
import { communitiesList } from '@/data/data';
import { BellAlertIcon } from 'react-native-heroicons/outline';
import { useRouter } from 'expo-router';

export default function CommunityList() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const router = useRouter();

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            className='flex-1'
            style={{ backgroundColor: theme.commBg }}
        >
            {/* Add community */}
            <TouchableOpacity>
                <ThemeCard className='px-4 py-3 mb-2 flex-row items-center gap-3'>
                    <View className=' w-[50px] h-[50px] bg-slate-700 rounded-xl flex-row items-center justify-center relative'>
                        <UserGroupIcon size={24} color='#fff' />
                        <View style={{ backgroundColor: theme.accent }} className={`w-[20px] h-[20px] rounded-full flex-row items-center justify-center absolute -bottom-0 -right-1 z-[1]`}>
                            <Text className='text-white'>+</Text>
                        </View>
                    </View>
                    <ThemeText className='font-bold text-xl'>New community</ThemeText>
                </ThemeCard>
            </TouchableOpacity>

            {/* Community list */}
            <View className='flex-col gap-2 w-full mb-[0.6rem]'>
                {
                    communitiesList.map((item, index) => (
                        <ThemeCard key={index}>
                            <Pressable onPress={() => router.push(`/community/${item.id}`)} className='flex-row gap-3 items-center p-3 border-b-[1px] border-gray-400'>
                                {
                                    item.image.length === 0 || '' ? (
                                        <View className='w-[50px] h-[50px] bg-slate-700 rounded-xl flex-row items-center justify-center'>
                                            <UserGroupIcon size={24} color='#fff' />
                                        </View>
                                    ) : (
                                        <Image className='w-[45px] h-[45px] rounded-xl object-cover' source={{ uri: item.image }} />
                                    )
                                }
                                <ThemeText className='font-semibold text-lg'>{item.title}</ThemeText>
                            </Pressable>
                            <View className='flex-col gap-3 p-3'>
                                {
                                    item.groups.slice(0, 2).map((grp, index) => (
                                        <Pressable onPress={() => router.push(`/community/communityView/${item.id}` as any)} className='flex-row gap-3 items-center' key={index}>
                                            {
                                                grp.name.toLowerCase() === 'announcements' ? (
                                                    grp.image.length === 0 || '' ? (
                                                        <View style={{ backgroundColor: theme.accent }} className='w-[12%] h-[40px] rounded-xl flex-row items-center justify-center'>
                                                            <BellAlertIcon size={22} color='#cdb2ff' />
                                                        </View>
                                                    ) : (
                                                        <Image className='w-[12%] h-[40px] rounded-xl object-cover' source={{ uri: grp.image }} />
                                                    )
                                                ) : (
                                                    grp.image.length === 0 || '' ? (
                                                        <View className='w-[12%] h-[40px] bg-slate-700 rounded-xl flex-row items-center justify-center'>
                                                            <UserGroupIcon size={22} color='#fff' />
                                                        </View>
                                                    ) : (
                                                        <Image className='w-[12%] h-[40px] rounded-xl object-cover' source={{ uri: grp.image }} />
                                                    )
                                                )
                                            }
                                            <View className='flex-col w-[85%]'>
                                                <View className='flex-row justify-between items-center'>
                                                    <ThemeText className='font-semibold text-lg'>{grp.name}</ThemeText>
                                                    <Text className='text-slate-600 ml-auto'>{grp.timeStamp}</Text>
                                                </View>
                                                <Text className='text-slate-600'>{grp.updates.length > 40 ? grp.updates.substring(0, 40) + '...' : grp.updates}</Text>
                                            </View>
                                        </Pressable>
                                    ))
                                }
                                <Pressable onPress={() => router.push(`/community/${item.id}`)} className='flex-row gap-3 items-center'>
                                    <View className='w-[40px] h-[40px] flex-row items-center justify-center'>
                                        <ChevronRightIcon size={16} color={theme.text} />
                                    </View>
                                    <Text className='text-slate-600'>View all</Text>
                                </Pressable>
                            </View>
                        </ThemeCard>
                    ))
                }
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({})
import { Image, Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { communitiesList } from '@/data/data'
import { BellAlertIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours';
import ThemeText from '@/theme/ThemeText';
import { UserGroupIcon } from 'react-native-heroicons/solid';
import { useRouter } from 'expo-router';

export default function GroupList() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const router = useRouter();

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            className='flex-1'
            style={{ backgroundColor: theme.commBg }}
        >
            <View>
                <View className='flex-col gap-3 px-5 py-6 border-b-[0.5px] border-[#aeaeae]'>
                    {
                        communitiesList[2].groups.map((group, index) => {
                            if (group.name === 'Announcements') {
                                return (
                                    <Pressable onPress={() => router.push(`/community/communityView/${group.id}` as any)} className='flex-row gap-3 items-center' key={index}>
                                        {
                                            group.image.length === 0 || '' ? (
                                                <View style={{ backgroundColor: theme.accent }} className='w-[12%] h-[40px] rounded-xl flex-row items-center justify-center'>
                                                    <BellAlertIcon size={22} color='#cdb2ff' />
                                                </View>
                                            ) : (
                                                <Image className='w-[12%] h-[40px] rounded-xl object-cover' source={{ uri: group.image }} />
                                            )
                                        }
                                        <View className='flex-col w-[85%]'>
                                            <View className='flex-row justify-between items-center'>
                                                <ThemeText className='font-semibold text-lg'>{group.name}</ThemeText>
                                                <Text className='text-slate-600 ml-auto'>{group.timeStamp}</Text>
                                            </View>
                                            <Text className='text-slate-600'>{group.updates.length > 40 ? group.updates.substring(0, 40) + '...' : group.updates}</Text>
                                        </View>
                                    </Pressable>
                                )
                            }
                        })
                    }
                </View>
                <Text className='text-slate-400 font-semibold text-[14px] mt-3 mx-2'>Groups you're in</Text>
                <View className='flex-col gap-3 px-5 py-6'>
                    {
                        communitiesList[2].groups.map((group, index) => {
                            if (group.name !== 'Announcements') {
                                return (
                                    <Pressable onPress={() => router.push(`/community/communityView/${group.id}` as any)} className='flex-row gap-3 items-center' key={index}>
                                        {
                                            group.image.length === 0 || '' ? (
                                                <View style={{ backgroundColor: theme.accent }} className='w-[12%] h-[40px] rounded-xl flex-row items-center justify-center'>
                                                    <UserGroupIcon size={22} color='#cdb2ff' />
                                                </View>
                                            ) : (
                                                <Image className='w-[12%] h-[40px] rounded-xl object-cover' source={{ uri: group.image }} />
                                            )
                                        }
                                        <View className='flex-col w-[85%]'>
                                            <View className='flex-row justify-between items-center'>
                                                <ThemeText className='font-semibold text-lg'>{group.name}</ThemeText>
                                                <Text className='text-slate-600 ml-auto'>{group.timeStamp}</Text>
                                            </View>
                                            <Text className='text-slate-600'>{group.updates.length > 40 ? group.updates.substring(0, 40) + '...' : group.updates}</Text>
                                        </View>
                                    </Pressable>
                                )
                            }
                        })
                    }
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({})
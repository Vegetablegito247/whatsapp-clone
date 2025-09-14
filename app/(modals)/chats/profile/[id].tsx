import { FlatList, Image, Platform, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeCard from '@/theme/ThemeCard'
import { ArrowLeftIcon, BellAlertIcon, ChatBubbleBottomCenterIcon, ChevronRightIcon, ClockIcon, EllipsisVerticalIcon, EnvelopeIcon, HandThumbDownIcon, HeartIcon, LockClosedIcon, NoSymbolIcon, PhoneIcon, PhotoIcon, ShieldCheckIcon, UserGroupIcon, VideoCameraIcon } from 'react-native-heroicons/outline'
import ThemeText from '@/theme/ThemeText'
import { colors } from '@/theme/colours'
import ThemeView from '@/theme/ThemeView'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

export default function ProfileView() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    return (
        <SafeAreaView edges={['top']} className={`flex-1 relative`}>
            <ThemeCommunityBg className='flex-1'>
                <ThemeView className='flex-row justify-between items-center px-3 py-4'>
                    <View className='flex-row items-center gap-2'>
                        <Image source={{ uri: 'https://www.dinneratthezoo.com/wp-content/uploads/2018/06/shrimp-alfredo-6.jpg' }} className="w-12 h-12 rounded-full object-cover" />
                        <View>
                            <ThemeText>John Smith</ThemeText>
                            <ThemeText className='text-[12px] text-gray-500'>Last seen 2 hours ago</ThemeText>
                        </View>
                    </View>
                    <EllipsisVerticalIcon size={25} color={theme.text} />
                </ThemeView>

                <ScrollView>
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

                    {/* bio */}
                    <ThemeCard className='flex-col px-3 py-4 mb-3 shadow-md shadow-slate-800'>
                        <ThemeText>Product of grace and love</ThemeText>
                        <ThemeText className='font-semibold text-slate-400'>June 16</ThemeText>
                    </ThemeCard>

                    {/* Media */}
                    <ThemeCard className='flex-col px-3 py-4 gap-2 mb-3 shadow-md shadow-slate-800'>
                        <View className='flex-row items-center justify-between w-full mb-3'>
                            <ThemeText className='font-semibold text-slate-400'>Media, links, and docs</ThemeText>
                            <View className='flex-row items-center gap-1'>
                                <ThemeText>36</ThemeText>
                                <ChevronRightIcon size={16} color={theme.text} />
                            </View>
                        </View>
                        <FlatList
                            data={[1, 2, 3, 4, 5, 6]}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item) => item.toString()}
                            ItemSeparatorComponent={() => <View className='mr-3' />}
                            renderItem={({ item }) => (
                                <Image source={{ uri: 'https://www.dinneratthezoo.com/wp-content/uploads/2018/06/shrimp-alfredo-6.jpg' }} className='w-[100px] h-[100px] rounded-lg' />
                            )}
                        />
                    </ThemeCard>

                    {/* notification and media visibility */}
                    <ThemeCard className='flex-col px-3 py-4 gap-4 mb-3 shadow-md shadow-slate-800'>
                        <View className='flex-row items-center gap-4'>
                            <BellAlertIcon size={25} color={theme.text} />
                            <ThemeText>Notifications</ThemeText>
                        </View>
                        <View className='flex-row items-center gap-4'>
                            <PhotoIcon size={25} color={theme.text} />
                            <ThemeText>Media visibility</ThemeText>
                        </View>
                    </ThemeCard>

                    {/* Encryption */}
                    <ThemeCard className='flex-col px-3 py-4 gap-4 mb-3 shadow-md shadow-slate-800'>
                        <View className='flex-row items-center gap-4 max-w-[75%]'>
                            <LockClosedIcon size={25} color={theme.text} />
                            <View>
                                <ThemeText>Encryption</ThemeText>
                                <ThemeText className='text-[12px] text-slate-500'>Messages and calls are end-to-end encrypted. Tap to verify.</ThemeText>
                            </View>
                        </View>
                        <View className='flex-row items-center gap-4 max-w-[75%]'>
                            <ClockIcon size={25} color={theme.text} />
                            <View>
                                <ThemeText>Disappearing messages</ThemeText>
                                <ThemeText className='text-[12px] text-slate-500'>Off</ThemeText>
                            </View>
                        </View>
                        <View className='flex-row items-center gap-4 max-w-[75%]'>
                            <EnvelopeIcon size={25} color={theme.text} />
                            <View>
                                <ThemeText>Chat lock</ThemeText>
                                <ThemeText className='text-[12px] text-slate-500'>Lock and hide this chat on this device</ThemeText>
                            </View>
                        </View>
                        <View className='flex-row items-center gap-4 max-w-[75%]'>
                            <ShieldCheckIcon size={25} color={theme.text} />
                            <View>
                                <ThemeText>Advanced chat privacy</ThemeText>
                                <ThemeText className='text-[12px] text-slate-500'>Off</ThemeText>
                            </View>
                        </View>
                    </ThemeCard>

                    {/* Groups */}
                    <ThemeCard className='flex-col px-3 py-4 gap-4 mb-3 shadow-md shadow-slate-800'>
                        <ThemeText className='font-bold text-lg mb-3'>Groups in common</ThemeText>
                        <View className='flex-row items-center gap-4'>
                            <UserGroupIcon size={25} color={theme.text} />
                            <ThemeText>Create group with John Smith</ThemeText>
                        </View>
                    </ThemeCard>

                    {/* Groups */}
                    <ThemeCard className='flex-col px-3 py-4 gap-4 mb-3 shadow-md shadow-slate-800'>
                        <View className='flex-row items-center gap-4'>
                            <HeartIcon size={25} color={theme.text} />
                            <ThemeText>Add to Favourites</ThemeText>
                        </View>
                        <View className='flex-row items-center gap-4'>
                            <NoSymbolIcon size={25} color='red' />
                            <Text className='text-red-600'>Block John Smith</Text>
                        </View>
                        <View className='flex-row items-center gap-4'>
                            <HandThumbDownIcon size={25} color='red' />
                            <Text className='text-red-600'>Report John Smith</Text>
                        </View>
                    </ThemeCard>
                </ScrollView>
            </ThemeCommunityBg>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
import { Image, Platform, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeView from '@/theme/ThemeView'
import ThemeText from '@/theme/ThemeText'
import { EllipsisVerticalIcon } from 'react-native-heroicons/solid'
import GroupList from '@/components/community/GroupList'
import ThemeAccent from '@/theme/ThemeAccent'
import { PlusIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import ThemeCommHead from '@/theme/ThemeCommHead'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
export default function GroupDetails() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    return (
        <SafeAreaView edges={['top']} className={`flex-1 relative`}>
            <ThemeCommunityBg className='flex-1'>
                <ThemeCommHead className='flex-row justify-between items-center px-3 py-4'>
                    <View className='flex-row items-center gap-2'>
                        <Image source={{ uri: 'https://www.dinneratthezoo.com/wp-content/uploads/2018/06/shrimp-alfredo-6.jpg' }} className="w-12 h-12 rounded-xl object-cover" />
                        <View>
                            <ThemeText>YumUnity</ThemeText>
                            <ThemeText className='text-[12px] text-gray-500'>Community . 2 groups</ThemeText>
                        </View>
                    </View>
                    <EllipsisVerticalIcon size={25} color={theme.text}/>
                </ThemeCommHead>

                {/* Group list */}
                <GroupList />

                {/* Add group button */}
                <View className='flex-row justify-center items-center gap-2 absolute bottom-0 left-0 right-0 w-full px-3 py-4'>
                    <View style={{ height: 40, width: '100%', backgroundColor: theme.accent }} className='flex-row justify-center items-center rounded-full gap-2'>
                        <PlusIcon size={22} color={theme.iconActive} />
                        <Text style={{ color: theme.iconActive }}>Add group</Text>
                    </View>
                </View>
            </ThemeCommunityBg>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
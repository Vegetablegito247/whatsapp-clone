import { FlatList, Image, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import ThemeBubble from '@/theme/ThemeBubble'
import ThemeText from '@/theme/ThemeText'
import { skyNewsData } from '@/data/data'
import { ArrowUturnRightIcon, FaceSmileIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'

export default function ChannelDetail() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = colors[colorScheme];

    return (
        <ThemeCommunityBg className='flex-1 px-3'>
            <FlatList
                data={skyNewsData}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
                renderItem={({ item, index }) => (
                    <ThemeBubble style={{ padding: 3, marginBottom: index === skyNewsData.length - 1 ? 60 : 0 }} className='relative' sender2={true}>
                        <Image className=' h-[300px] object-cover rounded-md' source={{ uri: item.image }} />
                        <ThemeText className='p-2'>{item.title}</ThemeText>
                        <View className='absolute -bottom-5 left-2 flex-row gap-2 items-center'>
                            <ThemeBubble sender2={true} className='flex-row gap-1 rounded-full p-1'>
                                {
                                    item.reactions.map((emo, ind) => (
                                        <View key={ind}>
                                            <FaceSmileIcon size={15} color="red" />
                                            {/* <ThemeText>{emo.count}</ThemeText> */}
                                        </View>
                                    ))
                                }
                            </ThemeBubble>
                            <ThemeBubble sender2={true} className='flex-row items-center justify-center rounded-full p-1'>
                                <ArrowUturnRightIcon size={15} color={theme.text} />
                            </ThemeBubble>
                        </View>
                    </ThemeBubble>
                )}
            />
        </ThemeCommunityBg>
    )
}

const styles = StyleSheet.create({})
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableWithoutFeedback, useColorScheme, View } from 'react-native'
import React, { useRef } from 'react'
import ThemeText from '@/theme/ThemeText'
import ThemeView from '@/theme/ThemeView'
import { statuses } from '@/data/data';
import { colors } from '@/theme/colours';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function StatusList() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = colors[colorScheme];

    const router = useRouter();

    return (
        <ThemeView>
            <ThemeText className='font-bold text-2xl mb-3'>Status</ThemeText>

            {/* Status list */}
            <FlatList
                data={statuses}
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ marginRight: 6 }} />}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableWithoutFeedback
                        onPress={() => router.push(`/updates/status/${item.id}` as any)}
                    >
                        <View className='w-[100px] h-[150px] relative overflow-hidden rounded-2xl'>
                            <Image className='w-full h-full object-cover absolute top-0 left-0' source={{ uri: item.video }} />
                            <View className='absolute top-0 left-0 w-full h-full bg-black/40 rounded-3xl flex-col p-2'>
                                <View style={{ borderColor: theme.accent, borderWidth: 2 }} className={`w-[45px] h-[45px] rounded-full overflow-hidden p-[2px]`}>
                                    <Image className='w-full h-full rounded-full object-cover' source={{ uri: item.image }} />
                                </View>
                                <Text className='mt-auto text-slate-300 text-[12px]'>{item.name}</Text>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                )}
            />
        </ThemeView>
    )
}
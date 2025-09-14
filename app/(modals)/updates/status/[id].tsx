import { Animated, Dimensions, Image, Platform, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { CameraIcon, EllipsisVerticalIcon, FaceSmileIcon, PaperClipIcon } from 'react-native-heroicons/outline'
import { HeartIcon } from 'react-native-heroicons/solid'
import ThemeInput from '@/theme/ThemeInput'
import { stories } from '@/data/data'
import { colors } from '@/theme/colours'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const { width, height } = Dimensions.get('window');
const ios = Platform.OS === 'ios';

export default function StatusView() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const progress = useRef(new Animated.Value(0)).current;

    const [showStatus, setShowStatus] = useState<boolean>(false)

    const onClose = () => {
        setShowStatus(false)
    }

    const router = useRouter();

    useEffect(() => {
        startAnimation();
    }, [currentIndex]);

    const startAnimation = () => {
        progress.setValue(0);
        Animated.timing(progress, {
            toValue: 1,
            duration: 5000,
            useNativeDriver: false,
        }).start(({ finished }) => {
            if (finished) {
                if (currentIndex < stories.length - 1) {
                    setCurrentIndex(currentIndex + 1);
                }
                else {
                    router.push('/updates');
                }
            }
        });
    };

    const widthInterpolation = progress.interpolate({
        inputRange: [0, 1],
        outputRange: [0, width / stories.length],
    });

    return (
        <SafeAreaView edges={['top']} className={`flex-1 relative`}>
            <View style={{ flex: 1, justifyContent: 'center', position: 'relative', width: width, height: height }}>
                {/* Progress bar */}
                <View className='absolute top-0 left-0 z-10 w-full bg-black/50 flex-col gap-2'>
                    {/* Status */}
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: width, paddingVertical: 5 }}>
                        {
                            stories.map((story, index) => (
                                <View style={{ flex: 1, height: 4, backgroundColor: '#555', marginHorizontal: 2, overflow: 'hidden' }} key={story.id}>
                                    {
                                        index === currentIndex && (
                                            <Animated.View
                                                style={[{ height: '100%', backgroundColor: '#fff' }, { width: widthInterpolation }]}
                                            />
                                        )
                                    }
                                    {
                                        index < currentIndex && (
                                            <View style={[{ height: '100%', backgroundColor: '#fff' }, { width: width / stories.length }]} />
                                        )
                                    }
                                </View>
                            ))
                        }
                    </View>
                    {/* Header */}
                    <View className='flex-row justify-between items-center px-2 py-1'>
                        <View className='flex-row items-center gap-2'>
                            <Image source={{ uri: 'https://www.nctj.com/wp-content/uploads/2023/05/Sky-News-jobs-board-1.png' }} className="w-12 h-12 rounded-full object-cover" />
                            <View>
                                <Text className='text-slate-50'>Neemeee</Text>
                                <Text className='text-[12px] text-slate-50'>12:30 PM</Text>
                            </View>
                        </View>
                        <EllipsisVerticalIcon size={25} color='white' />
                    </View>
                </View>

                {/* Status detail */}
                <View style={{ width: width, height: height }} className='relative flex-1 items-center justify-center bg-black'>
                    <Image source={{ uri: stories[currentIndex].image }} style={{ width: width, height: '70%' }} className='object-cover' />
                    <View className='absolute bottom-[7rem] left-0 w-full py-2 flex-row items-center justify-center bg-black/70'>
                        <Text className='text-white text-[16px]'>{stories[currentIndex].caption}</Text>
                    </View>
                </View>

                {/* Keyboard */}
                <View className='flex-row z-10 justify-between items-center w-full px-3 py-4 absolute bottom-0 left-0 bg-black/70'>
                    <ThemeInput className='w-[82%] px-3 py-2 flex-row items-center justify-between rounded-full'>
                        <View className='flex-row items-center gap-2 w-[66%]'>
                            <FaceSmileIcon size={25} color={theme.text} />
                            <TextInput multiline={true} style={{ color: theme.inputText, textAlignVertical: 'center' }} placeholderTextColor={theme.inputText} placeholder='Message' className='py-1 px-1 h-12 text-[16px]' />
                        </View>
                        <View className='flex-row items-center gap-2'>
                            <PaperClipIcon size={25} color={theme.text} />
                            <CameraIcon size={25} color={theme.text} />
                        </View>
                    </ThemeInput>
                    <View style={{ backgroundColor: theme.accent, width: 50, height: 50 }} className='rounded-full flex-row items-center justify-center'>
                        <HeartIcon size={25} color='white' />
                    </View>
                </View>
            </View>
        </SafeAreaView >
    )
}

const styles = StyleSheet.create({})
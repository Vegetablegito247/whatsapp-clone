import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native'
import React, { useState } from 'react'
import ThemeView from '@/theme/ThemeView'
import ThemeLogo from '@/theme/ThemeLogo';
import { colors } from '@/theme/colours';
import ThemeText from '@/theme/ThemeText';
import { UserData } from '@/interface/interface';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store/store';
import { createUser } from '@/store/userApi/userApiSlice';
import { socket } from '@/connection/socket';
import { ThemeContext } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const ios = Platform.OS === 'ios';

export default function Signup() {
    const colorTheme = useColorScheme() ?? 'light';
    const theme = colors[colorTheme];

    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();

    const [signData, setSignData] = useState<UserData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
    })

    const [error, setError] = useState<Partial<UserData> | null>(null);

    const handleChange = (field: keyof UserData, value: string) => {
        setSignData(prev => ({
            ...prev,
            [field]: value,
        }));

        if (error?.[field]) {
            setError(prev => ({
                ...prev,
                [field]: '',
            }))
        }
    }

    const validate = () => {
        const newError: Partial<UserData> = {};

        if (!signData.firstName.trim()) {
            newError.firstName = 'First name is required';
        }
        if (!signData.lastName.trim()) {
            newError.lastName = 'Last name is required';
        }

        const emailRegEx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!signData.email.trim()) {
            newError.email = 'Email is required';
        }
        else if (!emailRegEx.test(signData.email)) {
            newError.email = 'Email address is invalid';
        }

        if (!signData.phone.trim()) {
            newError.phone = 'Contact number is required';
        }

        setError(newError);
        return Object.keys(newError).length === 0;
    }

    const handleSubmit = async () => {
        if (validate()) {
            try {
                const response = await dispatch(createUser(signData));
                if (createUser.fulfilled.match(response)) {
                    console.log('User created successfully:', response.payload);

                    socket.emit('joinRoom', response.payload.data?._id);
                    socket.emit('newUser', response.payload.data);

                    alert('User created successfully!');
                    setSignData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                    });

                    router.push('/chat' as any);

                } else {
                    console.error('Failed to create user:', response.payload);
                }
            } catch (error) {
                console.error('Error creating user:', error);
            }
        }
    }

    return (
        <SafeAreaView edges={['top']} className={`flex-1 relative`}>
            <KeyboardAvoidingView
                behavior={'padding'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 10}
                className='flex-1'
                style={{ backgroundColor: theme.background }}
            >
                <ThemeView className='flex-1 pt-6'>
                    <ThemeLogo className='w-[150px] h-[150px] object-cover flex self-center' />

                    <View className='w-full px-3 py-4 flex-col items-center'>
                        <ThemeText className='font-semibold text-[18px]'>Welcome To Black Cyber</ThemeText>
                        <ThemeText>Create your account.</ThemeText>
                    </View>

                    <View className='w-full px-3 py-4 flex-col gap-8'>
                        <View className='flex-col gap-4'>
                            <View>
                                <TextInput
                                    placeholder='First name'
                                    className='py-2 px-1 h-12 w-[95%] text-[16px]'
                                    placeholderTextColor={theme.inputText}
                                    style={{ borderBottomWidth: 1, borderBottomColor: theme.accent, color: theme.text }}
                                    value={signData.firstName}
                                    onChangeText={(text) => handleChange('firstName', text)}
                                />
                                {error?.firstName && <Text className='text-red-500 mt-1'>{error.firstName}</Text>}
                            </View>
                            <View>
                                <TextInput
                                    placeholder='Last name'
                                    className='py-2 px-1 h-12 w-[95%] text-[16px]'
                                    placeholderTextColor={theme.inputText}
                                    style={{ borderBottomWidth: 1, borderBottomColor: theme.accent, color: theme.text }}
                                    value={signData.lastName}
                                    onChangeText={(text) => handleChange('lastName', text)}
                                />
                                {error?.lastName && <Text className='text-red-500 mt-1'>{error.lastName}</Text>}
                            </View>
                            <View>
                                <TextInput
                                    placeholder='Email address'
                                    className='py-2 px-1 h-12 w-[95%] text-[16px]'
                                    placeholderTextColor={theme.inputText}
                                    style={{ borderBottomWidth: 1, borderBottomColor: theme.accent, color: theme.text }}
                                    value={signData.email}
                                    onChangeText={(text) => handleChange('email', text)}
                                />
                                {error?.email && <Text className='text-red-500 mt-1'>{error.email}</Text>}
                            </View>
                            <View>
                                <TextInput
                                    placeholder='Contact'
                                    className='py-2 px-1 h-12 w-[95%] text-[16px]'
                                    placeholderTextColor={theme.inputText}
                                    style={{ borderBottomWidth: 1, borderBottomColor: theme.accent, color: theme.text }}
                                    value={signData.phone}
                                    onChangeText={(text) => handleChange('phone', text)}
                                />
                                {error?.phone && <Text className='text-red-500 mt-1'>{error.phone}</Text>}
                            </View>
                        </View>
                        <Pressable
                            onPress={handleSubmit}
                            style={{ backgroundColor: theme.accent }}
                            className='flex self-center w-[70%] h-[50px] rounded-full items-center justify-center'
                        >
                            <Text className='text-[18px] font-bold text-slate-50'>Signup</Text>
                        </Pressable>
                    </View>
                </ThemeView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})
import { Platform, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeView from '@/theme/ThemeView'
import ThemeAccent from '@/theme/ThemeAccent'
import { EllipsisVerticalIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import CallList from '@/components/calls/CallList'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

export default function Calls() {
  const colorTheme = useColorScheme() ?? 'light';
  const theme = colors[colorTheme];

  return (
    <SafeAreaView edges={['top']} className={`flex-1 relative`}>
      <ThemeView className='flex-1'>
        <ThemeView className='flex-row justify-between items-center px-3 py-4'>
          <ThemeAccent className='text-2xl font-bold'>Calls</ThemeAccent>
          <View className='flex-row gap-2 items-center'>
            <MagnifyingGlassIcon size={28} color={theme.text} />
            <EllipsisVerticalIcon size={28} color={theme.text} />
          </View>
        </ThemeView>

        {/* Call list */}
        <CallList />
      </ThemeView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})
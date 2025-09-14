import { Platform, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeView from '@/theme/ThemeView'
import ThemeAccent from '@/theme/ThemeAccent'
import { EllipsisVerticalIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours';
import StatusList from '@/components/update/status/StatusList'
import ChannelList from '@/components/update/channel/ChannelList'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

export default function Updates() {
  const colorTheme = useColorScheme() ?? 'light';
  const theme = colors[colorTheme];
  return (
    <SafeAreaView edges={['top']} className={`flex-1 relative`}>
      <ThemeView className='flex-1'>
        <ThemeView className='flex-row justify-between items-center px-3 py-4'>
          <ThemeAccent className='text-2xl font-bold'>Updates</ThemeAccent>
          <View className='flex-row gap-2 items-center'>
            <MagnifyingGlassIcon size={28} color={theme.text} />
            <EllipsisVerticalIcon size={28} color={theme.text} />
          </View>
        </ThemeView>

        {/* Status list */}
        <ScrollView className='flex-1 px-3 py-4'>
          <StatusList />
          <ChannelList />
        </ScrollView>
      </ThemeView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})
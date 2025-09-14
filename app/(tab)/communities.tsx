import { Platform, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import ThemeCard from '@/theme/ThemeCard'
import ThemeAccent from '@/theme/ThemeAccent'
import { EllipsisVerticalIcon } from 'react-native-heroicons/outline'
import { colors } from '@/theme/colours'
import CommunityList from '@/components/community/CommunityList'
import ThemeCommunityBg from '@/theme/ThemeCommunityBg'
import { SafeAreaView } from 'react-native-safe-area-context'

const ios = Platform.OS === 'ios';
const android = Platform.OS === 'android';

export default function Communities() {
  const colorTheme = useColorScheme() ?? 'light';
  const theme = colors[colorTheme];

  return (
    <SafeAreaView edges={['top']} className={`flex-1 relative`}>
      <ThemeCommunityBg className='flex-1'>
        <ThemeCard className='flex-row justify-between items-center px-3 py-4'>
          <ThemeAccent className='text-2xl font-bold'>Communities</ThemeAccent>
          <EllipsisVerticalIcon size={28} color={theme.text} />
        </ThemeCard>

        {/* Communitie list */}
        <CommunityList />
      </ThemeCommunityBg>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})
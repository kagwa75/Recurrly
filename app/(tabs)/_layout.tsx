import { tabs } from '@/constants/data';
import { colors, components } from '@/constants/theme';
import clsx from 'clsx';
import { Tabs } from 'expo-router';
import React from 'react';
import { Image, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabBar = components.tabBar;
const TabIcon = ({ focused,icon }: TabIconProps) => {
    return (
      <View className="tabs-icon">
        <View className={clsx('tabs-pill', focused && 'tabs-active')}>
          <Image source={icon} resizeMode="contain" className="tabs-glyph" />
        </View>
      </View>
    );
  };
const TabLayout = () => {
  const insets = useSafeAreaInsets();
  const tabBarBottomOffset = Math.max(insets.bottom, tabBar.horizontalInset);
  const tabBarReservedBottom = tabBar.height + tabBarBottomOffset;
  
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: 'red',
      headerShown: false,
      tabBarShowLabel: false,
      sceneStyle: {
        paddingBottom: tabBarReservedBottom,
      },
      tabBarStyle: {
        position: 'absolute',
        bottom: tabBarBottomOffset,
        marginHorizontal: tabBar.horizontalInset,
        borderRadius: tabBar.radius,
        height: tabBar.height,
        backgroundColor: colors.primary,
        borderTopWidth: 0,
        elevation: 10,
      },
      tabBarItemStyle: {
        paddingVertical: tabBar.height / 2 - tabBar.iconFrame / 2,
      },
      tabBarIconStyle: {
        width: tabBar.iconFrame,
        height: tabBar.iconFrame,
      },
    }}>
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{ title: tab.title, tabBarIcon: ({ focused }) => 
            (
            <TabIcon focused={focused} icon={tab.icon} /> 
          )}}
        />
      ))}
    </Tabs>
  )
}

export default TabLayout

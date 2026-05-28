import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableFreeze, enableScreens } from 'react-native-screens';
import { useFonts } from 'expo-font';
import { Ubuntu_400Regular } from '@expo-google-fonts/ubuntu';

import HomeTabIcon from './assets/home_btn.svg';
import HomeTabIconActive from './assets/home_btn_active.svg';
import HomeTabIconDark from './assets/home_btn_dark_bckgr.svg';
import SpendingTabIcon from './assets/spending_btn.svg';
import SpendingTabIconActive from './assets/spending_btn_active.svg';
import SpendingTabIconDark from './assets/spending_btn_dark_bckgr.svg';
import BudgetTabIcon from './assets/budget_btn.svg';
import BudgetTabIconActive from './assets/budget_btn_active.svg';
import BudgetTabIconDark from './assets/budget_btn_dark_bckgr.svg';
import SettingsTabIcon from './assets/settings_btn.svg';
import SettingsTabIconDark from './assets/settings_btn_active_dark_bckgr.svg';

import Onboarding1 from './screens/screen_onboarding1';
import Onboarding2 from './screens/screen_onboarding2';
import Onboarding3 from './screens/screen_onboarding3';
import Screen1 from './screens/screen1';
import Screen2 from './screens/screen2';
import Screen3 from './screens/screen3';
import Screen4 from './screens/screen4';
import Screen5 from './screens/screen5';
import UserContext from './contexts/UserContext';

const OnboardingStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

enableScreens(true);
enableFreeze(true);

function CustomTabBar({ state, navigation }) {
  const activeRouteName = state.routes[state.index].name;
  const isDarkBar = activeRouteName === 'Settings';

  const getIcon = (routeName, focused) => {
    if (isDarkBar) {
      if (routeName === 'Home') return <HomeTabIconDark width={40} height={40} />;
      if (routeName === 'Spending') return <SpendingTabIconDark width={52} height={52} />;
      if (routeName === 'Budget') return <BudgetTabIconDark width={44} height={44} />;
      return <SettingsTabIconDark width={46} height={46} />;
    }

    if (routeName === 'Home') {
      return focused ? <HomeTabIconActive width={40} height={40} /> : <HomeTabIcon width={40} height={40} />;
    }
    if (routeName === 'Spending') {
      return focused ? <SpendingTabIconActive width={52} height={52} /> : <SpendingTabIcon width={52} height={52} />;
    }
    if (routeName === 'Budget') {
      return focused ? <BudgetTabIconActive width={44} height={44} /> : <BudgetTabIcon width={44} height={44} />;
    }
    return <SettingsTabIcon width={46} height={46} />;
  };

  return (
    <View style={isDarkBar ? styles.tabBarDark : styles.tabBar}>
      {state.routes.map((route, index) => {
        const focused = index === state.index;
        const label = route.name.toUpperCase();
        const onPress = () => {
          if (!focused) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={styles.tabButton}
            accessibilityRole="button"
            accessibilityState={focused ? { selected: true } : {}}
            accessibilityLabel={label}
          >
            <View style={styles.tabIconWrap}>{getIcon(route.name, focused)}</View>
          </Pressable>
        );
      })}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen name="Home" component={Screen1} options={{ tabBarAccessibilityLabel: 'Home tab' }} />
      <Tab.Screen name="Spending" component={Screen2} options={{ tabBarAccessibilityLabel: 'Spending tab' }} />
      <Tab.Screen name="Budget" component={Screen3} options={{ tabBarAccessibilityLabel: 'Budget tab' }} />
      <Tab.Screen name="Settings" component={Screen4} options={{ tabBarAccessibilityLabel: 'Settings tab' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [name, setName] = useState('Robert Francis Prevost');
  const [fontsLoaded] = useFonts({
    Ubuntu_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <UserContext.Provider value={{ name, setName }}>
        <NavigationContainer>
          <OnboardingStack.Navigator initialRouteName="Onboarding1" screenOptions={{ headerShown: false }}>
            <OnboardingStack.Screen name="Onboarding1" component={Onboarding1} />
            <OnboardingStack.Screen name="Onboarding2" component={Onboarding2} />
            <OnboardingStack.Screen name="Onboarding3" component={Onboarding3} />
            <OnboardingStack.Screen name="DebitAccount" component={Screen5} />
            <OnboardingStack.Screen name="Main">{() => <MainTabs />}</OnboardingStack.Screen>
          </OnboardingStack.Navigator>
        </NavigationContainer>
      </UserContext.Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#d9d9d9',
    borderTopWidth: 0,
    height: 78,
    paddingTop: 8,
    paddingBottom: 10,
  },
  tabBarDark: {
    flexDirection: 'row',
    backgroundColor: '#222B24',
    borderTopWidth: 0,
    height: 78,
    paddingTop: 8,
    paddingBottom: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 4,
  },
  tabIconWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
});
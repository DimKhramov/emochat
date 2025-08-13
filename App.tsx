import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Provider as PaperProvider } from 'react-native-paper';
import AppTheme from './src/themes/theme';
import HomeScreen from './src/screens/HomeScreen';
import ChatListScreen from './src/screens/ChatListScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ChatScreen from './src/screens/ChatScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootTabParamList, RootStackParamList } from './src/navigation/types';
import * as dotenv from 'dotenv';

// Загружаем переменные окружения
dotenv.config();

const Tab = createBottomTabNavigator<RootTabParamList>();
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={AppTheme}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: AppTheme.colors.background,
              },
            }}
          >
            <Stack.Screen name="TabNavigator" options={{
              headerShown: false,
              contentStyle: {
                backgroundColor: AppTheme.colors.background,
              },
            }}>
              {() => (
                <SafeAreaView style={{ flex: 1, backgroundColor: AppTheme.colors.background }}>
                  <StatusBar style="auto" />
                  <Tab.Navigator
                    screenOptions={({ route }) => ({
                      tabBarIcon: ({ focused, color, size }) => {
                        const iconName = route.name === 'Home'
                          ? focused ? 'home' : 'home-outline'
                          : route.name === 'Chats'
                            ? focused ? 'chatbubbles' : 'chatbubbles-outline'
                            : route.name === 'Settings'
                              ? focused ? 'settings' : 'settings-outline'
                              : 'home-outline';

                        return <Ionicons name={iconName} size={size} color={color} />;
                      },
                      tabBarActiveTintColor: '#4CAF50',
                      tabBarInactiveTintColor: 'gray',
                      headerShown: false,
                    })}
                  >
                    <Tab.Screen name="Home" component={HomeScreen} />
                    <Tab.Screen name="Chats" component={ChatListScreen} />
                    <Tab.Screen name="Settings" component={SettingsScreen} />
                  </Tab.Navigator>
                </SafeAreaView>
              )}
            </Stack.Screen>
            <Stack.Screen name="Chat" component={(props: any) => <ChatScreen {...props} />} options={{
              headerShown: false,
            }} />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, useTheme } from 'react-native-paper';
import { ChatListItem } from '../components/ChatListItem';
import { TabScreenProps } from '../navigation/types';

type Props = TabScreenProps<'Chats'>;

const mockChats = [
  {
    id: '1',
    name: 'Друг 1',
    lastMessage: 'Привет! Как дела?',
    timestamp: '10:30',
    unreadCount: 3,
  },
  {
    id: '2',
    name: 'Друг 2',
    lastMessage: 'Посмотри это видео!',
    timestamp: '15:45',
    unreadCount: 0,
  },
  {
    id: '3',
    name: 'Группа',
    lastMessage: '[Иван] Привет всем!',
    timestamp: '12:15',
    unreadCount: 2,
  },
];

export default function ChatListScreen({ navigation }: Props) {
  const theme = useTheme();

  const handleChatPress = (chatId: string) => {
    // Используем родительский навигатор для перехода к экрану чата
    navigation.getParent()?.navigate('Chat', { chatId });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={styles.container}>
        {mockChats.map((chat) => (
          <ChatListItem
            key={chat.id}
            name={chat.name}
            lastMessage={chat.lastMessage}
            timestamp={chat.timestamp}
            unreadCount={chat.unreadCount}
            onPress={() => handleChatPress(chat.id)}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
  },
});

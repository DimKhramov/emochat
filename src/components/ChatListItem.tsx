import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Card, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ChatListItemProps {
  name: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  onPress: () => void;
}

export default function ChatListItem({
  name,
  lastMessage,
  timestamp,
  unreadCount,
  onPress,
}: ChatListItemProps) {
  const theme = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.card}>
        <View style={styles.container}>
          <View style={styles.avatarContainer}>
            <MaterialCommunityIcons name="account-circle" size={56} color={theme.colors.primary} />
          </View>
          <View style={styles.content}>
            <View style={styles.header}>
              <Text variant="titleMedium" style={styles.name}>{name}</Text>
              <Text variant="bodySmall" style={styles.timestamp}>{timestamp}</Text>
            </View>
            <View style={styles.messageContainer}>
              <Text variant="bodyMedium" style={styles.lastMessage}>{lastMessage}</Text>
              {unreadCount > 0 && (
                <View style={styles.unreadBadge}>
                  <Text variant="bodySmall" style={styles.unreadCount}>{unreadCount}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatarContainer: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  name: {
    fontWeight: 'bold',
  },
  timestamp: {
    color: 'gray',
  },
  messageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    flex: 1,
    color: 'gray',
  },
  unreadBadge: {
    backgroundColor: 'red',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadCount: {
    color: 'white',
    fontWeight: 'bold',
  },
});

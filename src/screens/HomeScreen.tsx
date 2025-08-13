import React from 'react';
import { View, ScrollView } from 'react-native';
import { Text, Card, Button, useTheme } from 'react-native-paper';
import { MoodTracker } from '../components/MoodTracker';
import { QuickActivities } from '../components/QuickActivities';
import { TabScreenProps } from '../navigation/types';

type Props = TabScreenProps<'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const theme = useTheme();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ padding: 16 }}>
        {/* Greeting Card */}
        <Card style={{ marginBottom: 16 }}>
          <Card.Content>
            <Text variant="headlineMedium">Добро пожаловать!</Text>
            <Text style={{ marginTop: 8 }}>
              Как я могу помочь вам сегодня?
            </Text>
          </Card.Content>
        </Card>

        {/* Mood Tracker */}
        <MoodTracker />

        {/* Quick Activities */}
        <QuickActivities />

        {/* Active Chats */}
        <Card style={{ marginTop: 16 }}>
          <Card.Title title="Активные чаты" />
          <Card.Content>
            <Button
              mode="outlined"
              onPress={() => navigation.navigate('Chats')}
              style={{ marginTop: 8 }}
            >
              Перейти к чатам
            </Button>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
}

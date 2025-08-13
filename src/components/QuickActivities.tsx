import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';

const activities = [
  {
    id: 'breathing',
    title: 'Дыхательная практика',
    description: '5 минут расслабляющего дыхания',
  },
  {
    id: 'stretching',
    title: 'Растяжка',
    description: '10 минут легкой растяжки',
  },
  {
    id: 'pomodoro',
    title: 'Техника Помодоро',
    description: '25 минут фокусировки',
  },
  {
    id: 'flashcards',
    title: 'Языковые карточки',
    description: '5 минут практики языка',
  },
];

export const QuickActivities = () => {
  const theme = useTheme();

  const handleActivityPress = (activityId: string) => {
    // TODO: Implement activity navigation
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>
        Быстрые практики
      </Text>
      <View style={styles.activitiesContainer}>
        {activities.map((activity) => (
          <Card
            key={activity.id}
            style={styles.activityCard}
            onPress={() => handleActivityPress(activity.id)}
          >
            <Card.Content>
              <Text variant="titleMedium" style={styles.activityTitle}>
                {activity.title}
              </Text>
              <Text style={styles.activityDescription}>
                {activity.description}
              </Text>
            </Card.Content>
          </Card>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  title: {
    marginBottom: 16,
  },
  activitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  activityCard: {
    flex: 1,
    minWidth: '48%',
    maxWidth: '48%',
  },
  activityTitle: {
    fontWeight: 'bold',
  },
  activityDescription: {
    color: '#666',
    marginTop: 4,
  },
});

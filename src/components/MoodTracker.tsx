import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card, IconButton, useTheme } from 'react-native-paper';

const moods = [
  { id: 'happy', emoji: '😊', label: 'Счастлив' },
  { id: 'calm', emoji: '😌', label: 'Спокоен' },
  { id: 'energetic', emoji: '⚡', label: 'Энергичен' },
  { id: 'sad', emoji: '😔', label: 'Грустен' },
  { id: 'tired', emoji: '😴', label: 'Устал' },
];

export const MoodTracker = () => {
  const theme = useTheme();
  const [showOptions, setShowOptions] = useState(false);

  const handleMoodSelect = (mood: string) => {
    // TODO: Save mood to storage
    setShowOptions(false);
  };

  return (
    <Card>
      <Card.Title title="Текущее настроение" />
      <Card.Content>
        <View style={styles.moodContainer}>
          {moods.map((mood) => (
            <IconButton
              key={mood.id}
              icon={() => <Text style={styles.emoji}>{mood.emoji}</Text>}
              size={40}
              onPress={() => handleMoodSelect(mood.id)}
              style={[
                styles.moodButton,
                showOptions ? styles.moodButtonActive : null,
              ]}
            />
          ))}
        </View>
      </Card.Content>
      <Card.Actions>
        <IconButton
          icon="chevron-down"
          onPress={() => setShowOptions(!showOptions)}
          style={styles.toggleButton}
        />
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
    marginTop: 8,
  },
  moodButton: {
    backgroundColor: 'transparent',
  },
  moodButtonActive: {
    backgroundColor: '#f0f0f0',
  },
  toggleButton: {
    marginLeft: 'auto',
  },
  emoji: {
    fontSize: 24,
  },
});

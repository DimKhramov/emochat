import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, TextInput, Button, useTheme, ActivityIndicator } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackScreenProps, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getChatResponse } from '../services/openai';

interface Props {
  route: NativeStackScreenProps<RootStackParamList, 'Chat'>;
  navigation: NativeStackNavigationProp<RootStackParamList, 'Chat'>;
}

interface ChatParams {
  chatId: string;
  emotion?: string;
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  role: 'user' | 'assistant'; // Добавляем поле role для совместимости с OpenAI
}

interface ChatState {
  messages: Message[];
  inputText: string;
  isLoading: boolean;
  error: string | null;
}

const mockMessages: Message[] = [
  {
    id: '1',
    text: 'Привет! Я ваш виртуальный друг.',
    isUser: false,
    timestamp: '12:00',
    role: 'assistant',
  },
  {
    id: '2',
    text: 'Как я могу помочь вам сегодня?',
    isUser: false,
    timestamp: '12:01',
    role: 'assistant',
  },
  {
    id: '3',
    text: 'Все хорошо, спасибо!',
    isUser: false,
    timestamp: '10:32',
    role: 'assistant',
  },
];

export default function ChatScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Загружаем историю чата из Firebase или локального хранилища
    // ...
  }, []);

  const renderMessage = (message: Message) => (
    <View
      key={message.id}
      style={[
        styles.messageContainer,
        message.isUser ? styles.userMessage : styles.botMessage,
      ]}
    >
      <Text style={message.isUser ? styles.userText : styles.botText}>
        {message.text}
      </Text>
      <Text style={styles.timestamp}>{message.timestamp}</Text>
    </View>
  );

  const handleSend = async () => {
    if (!inputText.trim()) return;

    try {
      setIsLoading(true);
      setError(null);

      // Добавляем сообщение пользователя
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText,
        isUser: true,
        timestamp: new Date().toLocaleTimeString(),
        role: 'user',
      };

      setMessages(prev => [...prev, newMessage]);
      setInputText('');

      // Получаем параметры маршрута
      const { emotion } = route.params as ChatParams;

      // Отправляем сообщение в OpenAI
      const response = await getChatResponse([
        { role: 'user', content: inputText },
      ], emotion);

      if (!response.success) {
        throw new Error(response.error);
      }

      // Добавляем ответ ассистента
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.content,
        isUser: false,
        timestamp: new Date().toLocaleTimeString(),
        role: 'assistant',
      };

      setMessages(prev => [...prev, botMessage]);
      scrollViewRef.current?.scrollToEnd({ animated: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка при отправке сообщения');
      console.error('Ошибка:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.map(renderMessage)}
        </ScrollView>

        {error && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={theme.colors.primary} />
          </View>
        )}

        <View style={styles.inputContainer}>
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Введите сообщение..."
            style={styles.input}
            mode="outlined"
            right={
              <TextInput.Icon
                icon={() => (
                  <MaterialCommunityIcons
                    name="send"
                    size={24}
                    color={theme.colors.primary}
                    onPress={handleSend}
                  />
                )}
              />
            }
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageContainer: {
    maxWidth: '80%',
    marginVertical: 8,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#0084ff',
    padding: 12,
    borderRadius: 20,
    borderTopLeftRadius: 5,
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#e5e5ea',
    padding: 12,
    borderRadius: 20,
    borderTopRightRadius: 5,
  },
  userText: {
    color: 'white',
  },
  botText: {
    color: 'black',
  },
  timestamp: {
    fontSize: 12,
    alignSelf: 'flex-end',
    marginTop: 4,
    color: 'gray',
  },
  inputContainer: {
    padding: 16,
  },
  input: {
    backgroundColor: 'white',
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 8,
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
});

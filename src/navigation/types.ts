import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type RootStackParamList = {
  TabNavigator: undefined;
  Chat: {
    chatId: string;
    emotion?: string;
  };
};

export type RootTabParamList = {
  Home: undefined;
  Chats: undefined;
  Settings: undefined;
};

export type TabScreenProps<T extends keyof RootTabParamList> = BottomTabScreenProps<
  RootTabParamList,
  T
>;

export type StackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type ChatScreenProps = StackScreenProps<'Chat'>;

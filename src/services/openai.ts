import OpenAI from 'openai';

// Инициализируем OpenAI с вашим API ключом
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  name?: string;
  function_call?: {
    name: string;
    arguments: string;
  };
  id?: string;
  timestamp?: string;
}

export interface ChatResponse {
  success: boolean;
  content: string;
  error?: string;
}

export async function getChatResponse(messages: Message[], emotion?: string): Promise<ChatResponse> {
  try {
    // Добавляем системное сообщение с эмоцией, если она указана
    const systemMessage: Message = emotion 
      ? { role: 'system', content: `Отвечай, как ${emotion} персонаж.` }
      : { role: 'system', content: 'Ты дружелюбный ассистент.' };

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [systemMessage, ...messages],
      temperature: 0.7,
      max_tokens: 150,
      stream: false,
    });

    return {
      success: true,
      content: response.choices[0].message.content || '',
    };
  } catch (error) {
    console.error('Ошибка при получении ответа от OpenAI:', error);
    return {
      success: false,
      content: '',
      error: 'Не удалось получить ответ от AI. Попробуйте позже.',
    };
  }
}

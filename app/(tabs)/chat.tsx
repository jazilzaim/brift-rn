import { IconSymbol } from '@/components/ui/icon-symbol';
import { ClubhouseColors } from '@/constants/theme';
import { useSavedPrompts } from '@/hooks/use-saved-prompts';
import { ChatMessage, chatWithAI } from '@/lib/ai-chat-simple';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ChatScreen() {
  const { savePrompt } = useSavedPrompts();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Welcome to AI Security Analysis. As your dedicated assistant, I\'m here to help protect and serve America. I provide insights on national security, policy analysis, and current security trends to help keep our nation safe. How can I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await chatWithAI([...messages, userMessage], []);
      
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('Chat error:', error);
      
      // Check if it's an API key error
      if (error.message?.includes('API_KEY') || error.message?.includes('api key')) {
        Alert.alert(
          'Configuration Required',
          'Please set EXPO_PUBLIC_OPENAI_API_KEY in your environment variables to use AI chat.'
        );
      } else {
        Alert.alert('Error', error.message || 'Failed to get AI response. Please try again.');
      }

      // Remove the user message on error
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };


  return (
    <SafeAreaView style={styles.container}>
      {/* American Flag Header */}
      <View style={styles.flagHeader}>
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>AI Security Analysis</Text>
            <Text style={styles.subtitle}>
              Serving America's security needs with intelligence and insight
            </Text>
          </View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.chatContainer}
          keyboardVerticalOffset={100}
        >
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          >
            {messages.map((message, index) => (
              <View
                key={index}
                style={[
                  styles.messageWrapper,
                  message.role === 'user' ? styles.userMessageWrapper : styles.assistantMessageWrapper,
                ]}
              >
                <View
                  style={[
                    styles.messageBubble,
                    message.role === 'user' ? styles.userBubble : styles.assistantBubble,
                  ]}
                >
                  <View style={styles.messageContent}>
                    <Text style={styles.messageText}>{message.content}</Text>
                    <Text style={styles.messageTime}>{formatTime(message.timestamp)}</Text>
                  </View>
                  {message.role === 'assistant' && index > 0 && (
                    <TouchableOpacity
                      style={styles.saveButton}
                      onPress={async () => {
                        try {
                          // Find the user query that prompted this response
                          const userQuery = index > 0 ? messages[index - 1]?.content : '';
                          if (userQuery) {
                            await savePrompt(userQuery, message.content);
                            Alert.alert('Saved', 'Response saved to your prompts');
                          }
                        } catch (error: any) {
                          Alert.alert('Error', error.message || 'Failed to save prompt');
                        }
                      }}
                    >
                      <IconSymbol name="bookmark.fill" size={16} color={ClubhouseColors.primary} />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
            {isLoading && (
              <View style={styles.loadingMessage}>
                <ActivityIndicator size="small" color={ClubhouseColors.textSecondary} />
                <Text style={styles.loadingText}>Analyzing...</Text>
              </View>
            )}
          </ScrollView>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Ask about national security, American policies, or current security trends..."
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
              editable={!isLoading}
            />
            <TouchableOpacity
              style={[styles.sendButton, (!inputText.trim() || isLoading) && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim() || isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color={ClubhouseColors.text} />
              ) : (
                <IconSymbol name="paperplane.fill" size={20} color={ClubhouseColors.text} />
              )}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ClubhouseColors.background,
  },
  flagHeader: {
    height: 60,
    flexDirection: 'row',
  },
  flagStripe: {
    flex: 1,
    backgroundColor: ClubhouseColors.americanRed,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: ClubhouseColors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: ClubhouseColors.text,
  },
  subtitle: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
    marginTop: 4,
  },
  chatContainer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 20,
  },
  messageWrapper: {
    marginBottom: 16,
  },
  userMessageWrapper: {
    alignItems: 'flex-end',
  },
  assistantMessageWrapper: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  messageContent: {
    flex: 1,
  },
  saveButton: {
    padding: 4,
    marginTop: 4,
  },
  userBubble: {
    backgroundColor: ClubhouseColors.primary,
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: ClubhouseColors.surface,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 15,
    color: ClubhouseColors.text,
    lineHeight: 20,
  },
  messageTime: {
    fontSize: 11,
    color: ClubhouseColors.textSecondary,
    marginTop: 6,
    opacity: 0.7,
  },
  loadingMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
  },
  loadingText: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: ClubhouseColors.border,
    backgroundColor: ClubhouseColors.background,
    gap: 12,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: ClubhouseColors.text,
    maxHeight: 100,
    borderWidth: 1,
    borderColor: ClubhouseColors.border,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ClubhouseColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
});


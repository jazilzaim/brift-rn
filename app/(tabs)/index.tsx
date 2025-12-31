import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSuspects } from '@/hooks/use-suspects';
import { chatWithAI, ChatMessage } from '@/lib/ai-chat-simple';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function HomeScreen() {
  const { suspects, loading: suspectsLoading, addSuspect } = useSuspects();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Welcome to AI Pattern Analysis. I can help you analyze suspect data, identify patterns, and provide tactical insights. You can also add new suspect records directly here. What would you like to know?',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAddSuspect, setShowAddSuspect] = useState(false);
  const [suspectForm, setSuspectForm] = useState({
    name: '',
    aliases: '',
    behaviors: '',
    details: '',
  });
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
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
      const response = await chatWithAI([...messages, userMessage], suspects);
      
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('Chat error:', error);
      
      if (error.message?.includes('API_KEY') || error.message?.includes('api key')) {
        Alert.alert(
          'Configuration Required',
          'Please set EXPO_PUBLIC_OPENAI_API_KEY in your environment variables to use AI chat.'
        );
      } else {
        Alert.alert('Error', error.message || 'Failed to get AI response. Please try again.');
      }

      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSuspect = async () => {
    if (!suspectForm.name.trim() || !suspectForm.details.trim() || !suspectForm.behaviors.trim()) {
      Alert.alert('Error', 'Please fill in name, behaviors, and details');
      return;
    }

    try {
      await addSuspect({
        name: suspectForm.name,
        aliases: suspectForm.aliases,
        age: '',
        physicalDescription: '',
        behaviors: suspectForm.behaviors,
        details: suspectForm.details,
        notes: '',
        tags: '',
      });

      setSuspectForm({ name: '', aliases: '', behaviors: '', details: '' });
      setShowAddSuspect(false);
      
      const successMessage: ChatMessage = {
        role: 'assistant',
        content: `✅ Suspect record "${suspectForm.name}" has been added. I can now analyze this data along with other records.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, successMessage]);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to add suspect record');
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  if (suspectsLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={ClubhouseColors.primary} />
        </View>
      </SafeAreaView>
    );
  }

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
            <Text style={styles.title}>AI Pattern Analysis</Text>
            <Text style={styles.subtitle}>
              {suspects.length} suspect record{suspects.length !== 1 ? 's' : ''} in database
            </Text>
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowAddSuspect(!showAddSuspect)}
          >
            <IconSymbol
              name={showAddSuspect ? 'xmark' : 'plus'}
              size={24}
              color={ClubhouseColors.text}
            />
          </TouchableOpacity>
        </View>

        {showAddSuspect && (
          <View style={styles.addSuspectForm}>
            <Text style={styles.formTitle}>Add Suspect Record</Text>
            <TextInput
              style={styles.input}
              placeholder="Name *"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={suspectForm.name}
              onChangeText={(text) => setSuspectForm({ ...suspectForm, name: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Aliases (comma-separated)"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={suspectForm.aliases}
              onChangeText={(text) => setSuspectForm({ ...suspectForm, aliases: text })}
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Behaviors (comma-separated) *"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={suspectForm.behaviors}
              onChangeText={(text) => setSuspectForm({ ...suspectForm, behaviors: text })}
              multiline
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Details *"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={suspectForm.details}
              onChangeText={(text) => setSuspectForm({ ...suspectForm, details: text })}
              multiline
              numberOfLines={3}
            />
            <TouchableOpacity style={styles.submitButton} onPress={handleAddSuspect}>
              <Text style={styles.submitButtonText}>Add Record</Text>
            </TouchableOpacity>
          </View>
        )}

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
                  <Text style={styles.messageText}>{message.content}</Text>
                  <Text style={styles.messageTime}>{formatTime(message.timestamp)}</Text>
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
              placeholder="Ask about patterns, behaviors, or suspect analysis..."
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
    fontSize: 28,
    fontWeight: '700',
    color: ClubhouseColors.text,
  },
  subtitle: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
    marginTop: 4,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ClubhouseColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSuspectForm: {
    backgroundColor: ClubhouseColors.surface,
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: ClubhouseColors.border,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 12,
  },
  input: {
    backgroundColor: ClubhouseColors.background,
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: ClubhouseColors.text,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: ClubhouseColors.border,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: ClubhouseColors.primary,
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: ClubhouseColors.text,
    fontSize: 16,
    fontWeight: '600',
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

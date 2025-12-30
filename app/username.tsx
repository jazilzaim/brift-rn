import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useUserProfile } from '@/hooks/use-user-profile';
import { Colors } from '@/constants/theme';

export default function UsernameScreen() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUsername: saveUsername } = useUserProfile();
  const router = useRouter();

  const handleContinue = async () => {
    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      Alert.alert('Required', 'Please enter a username');
      return;
    }

    if (trimmedUsername.length < 3) {
      Alert.alert('Invalid', 'Username must be at least 3 characters');
      return;
    }

    if (trimmedUsername.length > 20) {
      Alert.alert('Invalid', 'Username must be less than 20 characters');
      return;
    }

    // Basic validation: alphanumeric and underscores only
    if (!/^[a-zA-Z0-9_]+$/.test(trimmedUsername)) {
      Alert.alert('Invalid', 'Username can only contain letters, numbers, and underscores');
      return;
    }

    try {
      setLoading(true);
      await saveUsername(trimmedUsername.toLowerCase());
      router.replace('/(tabs)');
    } catch (error: any) {
      setLoading(false);
      Alert.alert('Error', error.message || 'Failed to save username. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* American Flag Header */}
        <View style={styles.flagContainer}>
          <View style={styles.flagStripe} />
          <View style={[styles.flagStripe, { backgroundColor: '#FFFFFF' }]} />
          <View style={styles.flagStripe} />
          <View style={[styles.flagStripe, { backgroundColor: '#FFFFFF' }]} />
          <View style={styles.flagStripe} />
          <View style={[styles.flagStripe, { backgroundColor: '#FFFFFF' }]} />
        </View>

        <Text style={styles.title}>Choose Your Username</Text>
        <Text style={styles.subtitle}>
          Pick a username that represents you. You can change this later.
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="username"
            placeholderTextColor="#999"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            autoFocus
            maxLength={20}
            editable={!loading}
          />
          <Text style={styles.hint}>@{username.trim().toLowerCase() || 'username'}</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    justifyContent: 'center',
  },
  flagContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    flexDirection: 'row',
  },
  flagStripe: {
    flex: 1,
    backgroundColor: '#B22234',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: 32,
  },
  input: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    color: '#FFF',
    borderWidth: 1,
    borderColor: '#333',
    marginBottom: 8,
  },
  hint: {
    fontSize: 14,
    color: '#666',
    paddingLeft: 4,
  },
  button: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});


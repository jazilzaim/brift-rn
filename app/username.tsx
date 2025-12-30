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
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useUserProfile } from '@/hooks/use-user-profile';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function UsernameScreen() {
  const [username, setUsername] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUsernameAndOrganization } = useUserProfile();
  const router = useRouter();

  const handleContinue = async () => {
    const trimmedUsername = username.trim();
    const trimmedOrgName = organizationName.trim();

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

    if (!trimmedOrgName) {
      Alert.alert('Required', 'Please enter your organization name');
      return;
    }

    if (trimmedOrgName.length < 2) {
      Alert.alert('Invalid', 'Organization name must be at least 2 characters');
      return;
    }

    if (trimmedOrgName.length > 50) {
      Alert.alert('Invalid', 'Organization name must be less than 50 characters');
      return;
    }

    try {
      setLoading(true);
      await setUsernameAndOrganization(trimmedUsername.toLowerCase(), trimmedOrgName);
      router.replace('/(tabs)');
    } catch (error: any) {
      setLoading(false);
      Alert.alert('Error', error.message || 'Failed to save profile. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* American Flag Header */}
      <View style={styles.flagHeader}>
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
        <View style={styles.flagStripe} />
        <View style={[styles.flagStripe, { backgroundColor: ClubhouseColors.americanWhite }]} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={styles.title}>Complete Your Profile</Text>
          <Text style={styles.subtitle}>
            Create your field agent profile and join your organization workspace
          </Text>

          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <IconSymbol
                name="person"
                size={20}
                color={ClubhouseColors.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Agent Username"
                placeholderTextColor={ClubhouseColors.textTertiary}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                autoFocus
                maxLength={20}
                editable={!loading}
              />
              {username && (
                <Text style={styles.usernamePreview}>@{username.trim().toLowerCase()}</Text>
              )}
            </View>

            <View style={styles.inputContainer}>
              <IconSymbol
                name="building.2"
                size={20}
                color={ClubhouseColors.textSecondary}
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Organization Name"
                placeholderTextColor={ClubhouseColors.textTertiary}
                value={organizationName}
                onChangeText={setOrganizationName}
                autoCapitalize="words"
                maxLength={50}
                editable={!loading}
              />
            </View>

            <Text style={styles.hint}>
              Your username is how you'll appear to other agents in your organization. 
              If the organization exists, you'll join it. Otherwise, a new workspace will be created.
            </Text>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleContinue}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={ClubhouseColors.text} />
              ) : (
                <Text style={styles.buttonText}>Join Workspace</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ClubhouseColors.background,
  },
  flagHeader: {
    height: 80,
    flexDirection: 'row',
  },
  flagStripe: {
    flex: 1,
    backgroundColor: ClubhouseColors.americanRed,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: ClubhouseColors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: ClubhouseColors.textSecondary,
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 22,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputIcon: {
    position: 'absolute',
    left: 16,
    top: 18,
    zIndex: 1,
  },
  input: {
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 12,
    padding: 16,
    paddingLeft: 48,
    fontSize: 16,
    color: ClubhouseColors.text,
    borderWidth: 1,
    borderColor: ClubhouseColors.border,
  },
  usernamePreview: {
    fontSize: 14,
    color: ClubhouseColors.textTertiary,
    marginTop: 8,
    paddingLeft: 4,
  },
  hint: {
    fontSize: 13,
    color: ClubhouseColors.textTertiary,
    marginBottom: 24,
    lineHeight: 18,
    textAlign: 'center',
  },
  button: {
    backgroundColor: ClubhouseColors.primary,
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
    color: ClubhouseColors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});

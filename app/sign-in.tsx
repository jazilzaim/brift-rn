import { auth } from '@/constants/firebase';
import { ClubhouseColors } from '@/constants/theme';
import * as AppleAuthentication from 'expo-apple-authentication';
import { useRouter } from 'expo-router';
import { OAuthProvider, signInWithCredential } from 'firebase/auth';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Platform,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function SignInScreen() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAppleSignIn = async () => {
    if (Platform.OS !== 'ios') {
      Alert.alert('Error', 'Sign In with Apple is only available on iOS devices');
      return;
    }

    try {
      setLoading(true);

      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      const { identityToken } = credential;

      if (!identityToken) {
        throw new Error('Apple Sign-In failed - no identity token returned');
      }

      // Create a Firebase credential from the Apple credential
      // Note: For Firebase JS SDK, we use the identityToken directly
      // The nonce is handled internally by expo-apple-authentication
      const provider = new OAuthProvider('apple.com');
      const firebaseCredential = provider.credential({
        idToken: identityToken,
      });

      // Sign in with Firebase
      await signInWithCredential(auth, firebaseCredential);

      // Navigation will be handled by AuthWrapper based on username status
      // No need to navigate here - AuthWrapper will check and redirect
    } catch (error: any) {
      setLoading(false);
      
      if (error.code === 'ERR_CANCELED') {
        // User canceled the sign-in, no need to show an alert
        return;
      }

      const errorMessage = error.message || 'An error occurred during sign in';
      Alert.alert('Sign In Failed', errorMessage, [{ text: 'OK' }]);
    }
  };

  if (Platform.OS !== 'ios') {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Sign In with Apple is only available on iOS</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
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

      <View style={styles.content}>
        {/* Title Section */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Welcome to Brift</Text>
          <Text style={styles.subtitle}>
            Connect, share, and engage in meaningful conversations
          </Text>
        </View>

        {/* Sign In Button */}
        <View style={styles.buttonContainer}>
          {!loading && (
            <AppleAuthentication.AppleAuthenticationButton
              buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
              buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
              cornerRadius={12}
              style={styles.appleButton}
              onPress={handleAppleSignIn}
            />
          )}

          {loading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color={ClubhouseColors.primary} />
              <Text style={styles.loadingText}>Authenticating...</Text>
            </View>
          )}
        </View>

        {/* Footer text */}
        <Text style={styles.footerText}>
          Sign in with your Apple ID to get started
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ClubhouseColors.background,
  },
  flagHeader: {
    height: 120,
    flexDirection: 'row',
  },
  flagStripe: {
    flex: 1,
    backgroundColor: ClubhouseColors.americanRed,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: ClubhouseColors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: ClubhouseColors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 32,
  },
  appleButton: {
    width: '100%',
    height: 56,
  },
  loadingOverlay: {
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    color: ClubhouseColors.textSecondary,
    marginTop: 12,
    fontSize: 16,
  },
  footerText: {
    color: ClubhouseColors.textTertiary,
    fontSize: 14,
    textAlign: 'center',
  },
  errorText: {
    color: ClubhouseColors.text,
    fontSize: 16,
    textAlign: 'center',
    padding: 20,
  },
});


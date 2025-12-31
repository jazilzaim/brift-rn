import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function PrivacyPolicyScreen() {
  const router = useRouter();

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

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color={ClubhouseColors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Privacy Policy</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Last Updated: {new Date().toLocaleDateString()}</Text>

          <Text style={styles.paragraph}>
            This Privacy Policy describes how we collect, use, and protect your information when you use our AI Security Analysis application.
          </Text>

          <Text style={styles.heading}>Information We Collect</Text>
          <Text style={styles.paragraph}>
            We collect information that you provide directly to us, including:
          </Text>
          <Text style={styles.bullet}>• Account information (email address)</Text>
          <Text style={styles.bullet}>• Messages and queries you submit to the AI</Text>
          <Text style={styles.bullet}>• Saved prompts and responses</Text>

          <Text style={styles.heading}>How We Use Your Information</Text>
          <Text style={styles.paragraph}>
            We use the information we collect to:
          </Text>
          <Text style={styles.bullet}>• Provide and maintain our services</Text>
          <Text style={styles.bullet}>• Process your AI queries and provide responses</Text>
          <Text style={styles.bullet}>• Improve our AI services</Text>
          <Text style={styles.bullet}>• Ensure the security and integrity of our platform</Text>

          <Text style={styles.heading}>Data Security</Text>
          <Text style={styles.paragraph}>
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
          </Text>

          <Text style={styles.heading}>Third-Party Services</Text>
          <Text style={styles.paragraph}>
            Our application uses OpenAI's API to process AI queries. Your queries may be sent to OpenAI for processing. Please review OpenAI's privacy policy for information about how they handle your data.
          </Text>

          <Text style={styles.heading}>Your Rights</Text>
          <Text style={styles.paragraph}>
            You have the right to access, update, or delete your personal information at any time through the application settings.
          </Text>

          <Text style={styles.heading}>Changes to This Policy</Text>
          <Text style={styles.paragraph}>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
          </Text>

          <Text style={styles.heading}>Contact Us</Text>
          <Text style={styles.paragraph}>
            If you have any questions about this Privacy Policy, please contact us through the application settings.
          </Text>
        </View>
      </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: ClubhouseColors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: ClubhouseColors.text,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
    marginBottom: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: ClubhouseColors.text,
    marginTop: 24,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    color: ClubhouseColors.text,
    lineHeight: 24,
    marginBottom: 16,
  },
  bullet: {
    fontSize: 16,
    color: ClubhouseColors.text,
    lineHeight: 24,
    marginBottom: 8,
    paddingLeft: 16,
  },
});


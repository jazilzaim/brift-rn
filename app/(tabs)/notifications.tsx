import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSavedPrompts } from '@/hooks/use-saved-prompts';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { SavedPrompt } from '@/types/saved-prompt';

export default function SavedPromptsScreen() {
  const { savedPrompts, loading, deletePrompt } = useSavedPrompts();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (prompt: SavedPrompt) => {
    Alert.alert(
      'Delete Saved Prompt',
      'Are you sure you want to delete this saved prompt?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setDeletingId(prompt.id);
              await deletePrompt(prompt.id);
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to delete prompt');
            } finally {
              setDeletingId(null);
            }
          },
        },
      ]
    );
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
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
            <Text style={styles.title}>Saved Prompts</Text>
            <Text style={styles.subtitle}>
              {savedPrompts.length} saved response{savedPrompts.length !== 1 ? 's' : ''}
            </Text>
          </View>
          <View style={styles.headerIcon}>
            <IconSymbol name="bookmark.fill" size={24} color={ClubhouseColors.primary} />
          </View>
        </View>

        <ScrollView style={styles.listContainer}>
          {savedPrompts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <IconSymbol
                name="bookmark"
                size={48}
                color={ClubhouseColors.textTertiary}
              />
              <Text style={styles.emptyText}>No saved prompts yet</Text>
              <Text style={styles.emptySubtext}>
                Save AI responses you find useful by tapping the bookmark icon in the chat
              </Text>
            </View>
          ) : (
            savedPrompts.map((prompt) => (
              <TouchableOpacity
                key={prompt.id}
                style={styles.promptCard}
                onPress={() => setExpandedId(expandedId === prompt.id ? null : prompt.id)}
                disabled={deletingId === prompt.id}
              >
                <View style={styles.promptHeader}>
                  <View style={styles.promptIcon}>
                    <IconSymbol name="brain" size={20} color={ClubhouseColors.primary} />
                  </View>
                  <View style={styles.promptInfo}>
                    <Text style={styles.promptQuery} numberOfLines={expandedId === prompt.id ? undefined : 2}>
                      {prompt.userQuery}
                    </Text>
                    <Text style={styles.promptDate}>{formatDate(prompt.createdAt)}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(prompt)}
                    disabled={deletingId === prompt.id}
                  >
                    {deletingId === prompt.id ? (
                      <ActivityIndicator size="small" color={ClubhouseColors.error} />
                    ) : (
                      <IconSymbol name="trash.fill" size={18} color={ClubhouseColors.error} />
                    )}
                  </TouchableOpacity>
                </View>

                {expandedId === prompt.id && (
                  <View style={styles.promptResponse}>
                    <Text style={styles.responseLabel}>AI Response:</Text>
                    <Text style={styles.responseText}>{prompt.aiResponse}</Text>
                  </View>
                )}

                {expandedId !== prompt.id && (
                  <Text style={styles.previewText} numberOfLines={2}>
                    {prompt.aiResponse}
                  </Text>
                )}
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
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
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: ClubhouseColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  promptCard: {
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: ClubhouseColors.border,
  },
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  promptIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: ClubhouseColors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptInfo: {
    flex: 1,
  },
  promptQuery: {
    fontSize: 16,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 4,
  },
  promptDate: {
    fontSize: 12,
    color: ClubhouseColors.textTertiary,
  },
  deleteButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewText: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
    marginTop: 12,
    lineHeight: 20,
  },
  promptResponse: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: ClubhouseColors.border,
  },
  responseLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: ClubhouseColors.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  responseText: {
    fontSize: 14,
    color: ClubhouseColors.text,
    lineHeight: 20,
  },
});

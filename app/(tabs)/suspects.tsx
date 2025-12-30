import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSuspects } from '@/hooks/use-suspects';
import { ClubhouseColors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { SuspectFormData } from '@/types/suspect';

export default function SuspectsScreen() {
  const { suspects, loading, addSuspect } = useSuspects();
  const [showAddForm, setShowAddForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<SuspectFormData>({
    name: '',
    aliases: '',
    age: '',
    physicalDescription: '',
    behaviors: '',
    details: '',
    notes: '',
    tags: '',
  });

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Name is required');
      return;
    }

    if (!formData.details.trim()) {
      Alert.alert('Error', 'Details are required');
      return;
    }

    if (!formData.behaviors.trim()) {
      Alert.alert('Error', 'At least one behavior is required');
      return;
    }

    try {
      setSubmitting(true);
      await addSuspect(formData);
      // Reset form
      setFormData({
        name: '',
        aliases: '',
        age: '',
        physicalDescription: '',
        behaviors: '',
        details: '',
        notes: '',
        tags: '',
      });
      setShowAddForm(false);
      Alert.alert('Success', 'Suspect record added successfully');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to add suspect record');
    } finally {
      setSubmitting(false);
    }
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
          <Text style={styles.title}>Suspect Records</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => setShowAddForm(!showAddForm)}
          >
            <IconSymbol
              name={showAddForm ? 'xmark' : 'plus'}
              size={24}
              color={ClubhouseColors.text}
            />
          </TouchableOpacity>
        </View>

        {showAddForm && (
          <ScrollView style={styles.formContainer} keyboardShouldPersistTaps="handled">
            <Text style={styles.formTitle}>Add New Suspect</Text>

            <TextInput
              style={styles.input}
              placeholder="Name *"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
            />

            <TextInput
              style={styles.input}
              placeholder="Aliases (comma-separated)"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.aliases}
              onChangeText={(text) => setFormData({ ...formData, aliases: text })}
            />

            <TextInput
              style={styles.input}
              placeholder="Age"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.age}
              onChangeText={(text) => setFormData({ ...formData, age: text })}
              keyboardType="numeric"
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Physical Description"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.physicalDescription}
              onChangeText={(text) => setFormData({ ...formData, physicalDescription: text })}
              multiline
              numberOfLines={3}
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Behaviors (comma-separated) *"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.behaviors}
              onChangeText={(text) => setFormData({ ...formData, behaviors: text })}
              multiline
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Details *"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.details}
              onChangeText={(text) => setFormData({ ...formData, details: text })}
              multiline
              numberOfLines={4}
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Notes"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.notes}
              onChangeText={(text) => setFormData({ ...formData, notes: text })}
              multiline
              numberOfLines={3}
            />

            <TextInput
              style={styles.input}
              placeholder="Tags (comma-separated)"
              placeholderTextColor={ClubhouseColors.textTertiary}
              value={formData.tags}
              onChangeText={(text) => setFormData({ ...formData, tags: text })}
            />

            <TouchableOpacity
              style={[styles.submitButton, submitting && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <ActivityIndicator color={ClubhouseColors.text} />
              ) : (
                <Text style={styles.submitButtonText}>Add Suspect</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        )}

        <ScrollView style={styles.listContainer}>
          {suspects.length === 0 ? (
            <View style={styles.emptyContainer}>
              <IconSymbol
                name="person.fill.questionmark"
                size={48}
                color={ClubhouseColors.textTertiary}
              />
              <Text style={styles.emptyText}>No suspect records yet</Text>
              <Text style={styles.emptySubtext}>
                Add your first suspect record to get started
              </Text>
            </View>
          ) : (
            suspects.map((suspect) => (
              <TouchableOpacity key={suspect.id} style={styles.suspectCard}>
                <View style={styles.suspectHeader}>
                  <View style={styles.suspectAvatar}>
                    <Text style={styles.suspectAvatarText}>
                      {suspect.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.suspectInfo}>
                    <Text style={styles.suspectName}>{suspect.name}</Text>
                    {suspect.aliases && suspect.aliases.length > 0 && (
                      <Text style={styles.suspectAliases}>
                        AKA: {suspect.aliases.join(', ')}
                      </Text>
                    )}
                    <Text style={styles.suspectAuthor}>
                      Added by @{suspect.createdByUsername}
                    </Text>
                  </View>
                </View>

                {suspect.behaviors && suspect.behaviors.length > 0 && (
                  <View style={styles.behaviorsContainer}>
                    {suspect.behaviors.map((behavior, index) => (
                      <View key={index} style={styles.behaviorTag}>
                        <Text style={styles.behaviorText}>{behavior}</Text>
                      </View>
                    ))}
                  </View>
                )}

                <Text style={styles.suspectDetails} numberOfLines={3}>
                  {suspect.details}
                </Text>

                {suspect.tags && suspect.tags.length > 0 && (
                  <View style={styles.tagsContainer}>
                    {suspect.tags.map((tag, index) => (
                      <View key={index} style={styles.tag}>
                        <Text style={styles.tagText}>#{tag}</Text>
                      </View>
                    ))}
                  </View>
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
    padding: 16,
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
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: ClubhouseColors.text,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: ClubhouseColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formContainer: {
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    maxHeight: 600,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 16,
  },
  input: {
    backgroundColor: ClubhouseColors.background,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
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
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: ClubhouseColors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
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
  },
  suspectCard: {
    backgroundColor: ClubhouseColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  suspectHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  suspectAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: ClubhouseColors.error,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  suspectAvatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: ClubhouseColors.text,
  },
  suspectInfo: {
    flex: 1,
  },
  suspectName: {
    fontSize: 18,
    fontWeight: '600',
    color: ClubhouseColors.text,
    marginBottom: 4,
  },
  suspectAliases: {
    fontSize: 14,
    color: ClubhouseColors.textSecondary,
    marginBottom: 4,
  },
  suspectAuthor: {
    fontSize: 12,
    color: ClubhouseColors.textTertiary,
  },
  behaviorsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  behaviorTag: {
    backgroundColor: ClubhouseColors.primary,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  behaviorText: {
    fontSize: 12,
    fontWeight: '600',
    color: ClubhouseColors.text,
  },
  suspectDetails: {
    fontSize: 14,
    color: ClubhouseColors.text,
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: ClubhouseColors.surfaceElevated,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 11,
    color: ClubhouseColors.textSecondary,
  },
});


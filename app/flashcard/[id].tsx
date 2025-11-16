import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useVocabulary } from '../hooks/useVocabulary';
import { Ionicons } from '@expo/vector-icons';

export default function FlashcardScreen() {
  const { id } = useLocalSearchParams();
  const { allVocabularies } = useVocabulary();
  const [isFlipped, setIsFlipped] = useState(false);
  const [showSynonyms, setShowSynonyms] = useState(false);

  const vocabulary = allVocabularies.find(v => v.id === id);

  if (!vocabulary) {
    return (
      <View style={styles.container}>
        <Text>Kosakata tidak ditemukan</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Flashcard Section */}
      <View style={styles.flashcardSection}>
        <TouchableOpacity
          style={styles.flashcard}
          onPress={() => setIsFlipped(!isFlipped)}>
          {!isFlipped ? (
            <View style={styles.front}>
              <Text style={styles.word}>{vocabulary.word}</Text>
              <View style={styles.languageBadge}>
                <Text style={styles.languageText}>{vocabulary.sourceLanguage}</Text>
              </View>
              <Text style={styles.hint}>Tap untuk melihat arti</Text>
            </View>
          ) : (
            <View style={styles.back}>
              <Text style={styles.meaning}>{vocabulary.meaning}</Text>
              <View style={styles.languageBadge}>
                <Text style={styles.languageText}>{vocabulary.targetLanguage}</Text>
              </View>
              {vocabulary.example && (
                <View style={styles.exampleContainer}>
                  <Text style={styles.exampleLabel}>Contoh:</Text>
                  <Text style={styles.example}>{vocabulary.example}</Text>
                </View>
              )}
              <Text style={styles.hint}>Tap untuk kembali</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Flip Indicator */}
        <View style={styles.flipIndicator}>
          <Ionicons 
            name="sync" 
            size={20} 
            color="#3B82F6" 
          />
          <Text style={styles.flipText}>Tap kartu untuk flip</Text>
        </View>
      </View>

      {/* Additional Information */}
      <View style={styles.infoSection}>
        {/* Basic Info */}
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Informasi Kosakata</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Kategori:</Text>
            <Text style={styles.infoValue}>{vocabulary.category}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Bahasa:</Text>
            <Text style={styles.infoValue}>
              {vocabulary.sourceLanguage} → {vocabulary.targetLanguage}
            </Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Ditambahkan:</Text>
            <Text style={styles.infoValue}>
              {new Date(vocabulary.createdAt).toLocaleDateString('id-ID')}
            </Text>
          </View>
        </View>

        {/* Synonyms Section */}
        {vocabulary.synonyms && vocabulary.synonyms.length > 0 && (
          <View style={styles.infoCard}>
            <TouchableOpacity 
              style={styles.synonymsHeader}
              onPress={() => setShowSynonyms(!showSynonyms)}
            >
              <Text style={styles.sectionTitle}>Sinonim</Text>
              <Ionicons 
                name={showSynonyms ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#3B82F6" 
              />
            </TouchableOpacity>
            
            {showSynonyms && (
              <View style={styles.synonymsContainer}>
                {vocabulary.synonyms.map((synonym, index) => (
                  <View key={index} style={styles.synonymItem}>
                    <Ionicons name="arrow-forward" size={16} color="#3B82F6" />
                    <Text style={styles.synonymText}>{synonym}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Notes Section */}
        {vocabulary.notes && (
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>Catatan</Text>
            <Text style={styles.notesText}>{vocabulary.notes}</Text>
          </View>
        )}

        {/* Study Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Tips Belajar</Text>
          <Text style={styles.tipsText}>
            • Gunakan flashcard secara rutin{'\n'}
            • Buat kalimat dengan kata ini{'\n'}
            • Praktikkan dalam percakapan{'\n'}
            • Review sinonim untuk memperkaya kosakata
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 20,
  },
  flashcardSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  flashcard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 30,
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    width: '100%',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  front: {
    alignItems: 'center',
  },
  back: {
    alignItems: 'center',
  },
  word: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 15,
  },
  meaning: {
    fontSize: 24,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
  },
  languageBadge: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 15,
  },
  languageText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  exampleContainer: {
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  exampleLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 4,
  },
  example: {
    fontSize: 14,
    color: '#4b5563',
    fontStyle: 'italic',
  },
  hint: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 10,
  },
  flipIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    gap: 8,
  },
  flipText: {
    fontSize: 14,
    color: '#6b7280',
  },
  infoSection: {
    gap: 15,
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 5,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  synonymsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  synonymsContainer: {
    marginTop: 10,
    gap: 8,
  },
  synonymItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  synonymText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  notesText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  tipsCard: {
    backgroundColor: '#dbeafe',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 10,
  },
  tipsText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useVocabulary } from '../hooks/useVocabulary';
import { Vocabulary, Language, Category } from '../types/vocabulary';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Colors } from '../constants/Colors';

export default function VocabularyListScreen() {
  const {
    vocabularies,
    searchQuery,
    setSearchQuery,
    deleteVocabulary,
  } = useVocabulary();

  const [filterLanguage, setFilterLanguage] = useState<Language | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<Category | 'all'>('all');

  const filteredVocabularies = vocabularies.filter(vocab => {
    const languageMatch = filterLanguage === 'all' || vocab.sourceLanguage === filterLanguage;
    const categoryMatch = filterCategory === 'all' || vocab.category === filterCategory;
    return languageMatch && categoryMatch;
  });

  const renderVocabularyItem = ({ item }: { item: Vocabulary }) => (
    <View style={styles.vocabCard}>
      <View style={styles.vocabHeader}>
        <Text style={styles.word}>{item.word}</Text>
        <View style={styles.actions}>
          <Link href={`/flashcard/${item.id}`} asChild>
            <TouchableOpacity style={styles.flashcardButton}>
              <Ionicons name="card" size={16} color="#fff" />
              <Text style={styles.flashcardButtonText}>Card</Text>
            </TouchableOpacity>
          </Link>
          
          <Link href={`/edit-vocabulary?id=${item.id}`} asChild>
            <TouchableOpacity style={styles.editButton}>
              <Ionicons name="create" size={16} color="#fff" />
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </Link>
          
          {/* ✅ TOMBOL DELETE ORIGINAL - LANGSUNG HAPUS TANPA POPUP */}
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteVocabulary(item.id)}>
            <Ionicons name="trash" size={16} color="#fff" />
            <Text style={styles.deleteButtonText}>Hapus</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <Text style={styles.meaning}>{item.meaning}</Text>
      {item.example && (
        <Text style={styles.example}>Contoh: {item.example}</Text>
      )}
      
      <View style={styles.tags}>
        <Text style={[styles.tag, styles.languageTag]}>
          {item.sourceLanguage} → {item.targetLanguage}
        </Text>
        <Text style={[styles.tag, styles.categoryTag]}>
          {item.category}
        </Text>
      </View>
      
      {item.notes && (
        <Text style={styles.notes}>Catatan: {item.notes}</Text>
      )}
      
      {item.synonyms && item.synonyms.length > 0 && (
        <View style={styles.synonyms}>
          <Text style={styles.synonymsLabel}>Sinonim: </Text>
          <Text style={styles.synonymsText}>{item.synonyms.join(', ')}</Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari kata atau arti..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.filterContainer}>
        <View style={styles.filterGroup}>
          <Text style={styles.filterLabel}>Bahasa:</Text>
          <Picker
            selectedValue={filterLanguage}
            onValueChange={setFilterLanguage}
            style={styles.filterPicker}>
            <Picker.Item label="Semua" value="all" />
            <Picker.Item label="English" value="english" />
            <Picker.Item label="Korean" value="korean" />
            <Picker.Item label="Indonesia" value="indonesia" />
          </Picker>
        </View>

        <View style={styles.filterGroup}>
          <Text style={styles.filterLabel}>Kategori:</Text>
          <Picker
            selectedValue={filterCategory}
            onValueChange={setFilterCategory}
            style={styles.filterPicker}>
            <Picker.Item label="Semua" value="all" />
            <Picker.Item label="Noun" value="noun" />
            <Picker.Item label="Verb" value="verb" />
            <Picker.Item label="Adjective" value="adjective" />
            <Picker.Item label="Adverb" value="adverb" />
            <Picker.Item label="Phrase" value="phrase" />
          </Picker>
        </View>
      </View>

      <FlatList
        data={filteredVocabularies}
        renderItem={renderVocabularyItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    margin: 20,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 10,
    gap: 10,
  },
  filterGroup: {
    flex: 1,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
    color: Colors.textSecondary,
  },
  filterPicker: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
  },
  vocabCard: {
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  vocabHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  word: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  flashcardButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  flashcardButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  editButton: {
    backgroundColor: Colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: Colors.error,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  meaning: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  example: {
    fontSize: 14,
    color: Colors.textMuted,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  tag: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  languageTag: {
    backgroundColor: '#E0F2FE',
    color: '#0369A1',
  },
  categoryTag: {
    backgroundColor: '#F3E8FF',
    color: '#7C3AED',
  },
  notes: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 8,
  },
  synonyms: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  synonymsLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  synonymsText: {
    fontSize: 12,
    color: Colors.textSecondary,
    flex: 1,
  },
});
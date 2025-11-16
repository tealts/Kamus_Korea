import { useState, useEffect } from 'react';
import { Vocabulary, Language, Category } from '../types/vocabulary';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'vocabulary_data';

export const useVocabulary = () => {
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Load data dari storage
  useEffect(() => {
    loadVocabularies();
  }, []);

  const loadVocabularies = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setVocabularies(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading vocabularies:', error);
    }
  };

  const saveVocabularies = async (newVocabularies: Vocabulary[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newVocabularies));
      setVocabularies(newVocabularies);
    } catch (error) {
      console.error('Error saving vocabularies:', error);
    }
  };

  const addVocabulary = (vocab: Omit<Vocabulary, 'id' | 'createdAt'>) => {
    const newVocabulary: Vocabulary = {
      ...vocab,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    
    const newVocabularies = [...vocabularies, newVocabulary];
    saveVocabularies(newVocabularies);
  };

  // ✅ TAMBAH FUNCTION EDIT
  const updateVocabulary = (id: string, updatedVocab: Omit<Vocabulary, 'id' | 'createdAt'>) => {
    const newVocabularies = vocabularies.map(vocab => 
      vocab.id === id 
        ? { ...updatedVocab, id, createdAt: vocab.createdAt } // Pertahankan ID dan createdAt
        : vocab
    );
    saveVocabularies(newVocabularies);
  };

  const deleteVocabulary = (id: string) => {
    const newVocabularies = vocabularies.filter(v => v.id !== id);
    saveVocabularies(newVocabularies);
  };

  const filteredVocabularies = vocabularies.filter(vocab =>
    vocab.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vocab.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vocab.example.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getVocabulariesByLanguage = (language: Language) => {
    return vocabularies.filter(v => v.sourceLanguage === language);
  };

  const getVocabulariesByCategory = (category: Category) => {
    return vocabularies.filter(v => v.category === category);
  };

  return {
    vocabularies: filteredVocabularies,
    allVocabularies: vocabularies,
    searchQuery,
    setSearchQuery,
    addVocabulary,
    updateVocabulary, // ✅ EXPORT FUNCTION EDIT
    deleteVocabulary,
    getVocabulariesByLanguage,
    getVocabulariesByCategory,
  };
};
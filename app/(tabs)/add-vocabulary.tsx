import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useVocabulary } from '../hooks/useVocabulary';
import { Language, Category } from '../types/vocabulary';
import { useRouter } from 'expo-router'; // ✅ TAMBAH IMPORT INI

export default function AddVocabularyScreen() {
  const { addVocabulary } = useVocabulary();
  const router = useRouter(); // ✅ TAMBAH INI
  
  const [form, setForm] = useState({
    word: '',
    meaning: '',
    example: '',
    category: 'noun' as Category,
    sourceLanguage: 'english' as Language,
    targetLanguage: 'indonesia' as Language,
    notes: '',
    synonyms: '',
  });

  const handleAdd = () => {
  if (!form.word.trim() || !form.meaning.trim()) {
    Alert.alert('Error', 'Kata dan arti harus diisi');
    return;
  }

  const synonymsArray = form.synonyms
    .split(',')
    .map(s => s.trim())
    .filter(s => s !== '');

  addVocabulary({
    word: form.word.trim(),
    meaning: form.meaning.trim(),
    example: form.example.trim(),
    category: form.category,
    sourceLanguage: form.sourceLanguage,
    targetLanguage: form.targetLanguage,
    notes: form.notes.trim() || undefined,
    synonyms: synonymsArray.length > 0 ? synonymsArray : undefined,
  });

  // ✅ POPUP BERHASIL TAMBAH
  Alert.alert(
    'Berhasil! 🎉',
    `Kosakata "${form.word.trim()}" berhasil ditambahkan`,
    [
      { 
        text: 'Tambah Lagi', 
        onPress: () => {
          // Tetap di form untuk tambah lagi
        }
      },
      { 
        text: 'Lihat Daftar', 
        onPress: () => router.push('/vocabulary-list')
      }
    ]
  );
  
  // Reset form
  setForm({
    word: '',
    meaning: '',
    example: '',
    category: 'noun',
    sourceLanguage: 'english',
    targetLanguage: 'indonesia',
    notes: '',
    synonyms: '',
  });
};

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Kata</Text>
        <TextInput
          style={styles.input}
          value={form.word}
          onChangeText={(text) => setForm({ ...form, word: text })}
          placeholder="Masukkan kata"
        />

        <Text style={styles.label}>Arti</Text>
        <TextInput
          style={styles.input}
          value={form.meaning}
          onChangeText={(text) => setForm({ ...form, meaning: text })}
          placeholder="Masukkan arti"
        />

        <Text style={styles.label}>Contoh Kalimat</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={form.example}
          onChangeText={(text) => setForm({ ...form, example: text })}
          placeholder="Masukkan contoh kalimat"
          multiline
          numberOfLines={3}
        />

        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.label}>Bahasa Asal</Text>
            <Picker
              selectedValue={form.sourceLanguage}
              onValueChange={(value) => setForm({ ...form, sourceLanguage: value })}
              style={styles.picker}>
              <Picker.Item label="English" value="english" />
              <Picker.Item label="Korean" value="korean" />
              <Picker.Item label="Indonesia" value="indonesia" />
            </Picker>
          </View>

          <View style={styles.column}>
            <Text style={styles.label}>Bahasa Target</Text>
            <Picker
              selectedValue={form.targetLanguage}
              onValueChange={(value) => setForm({ ...form, targetLanguage: value })}
              style={styles.picker}>
              <Picker.Item label="Indonesia" value="indonesia" />
              <Picker.Item label="English" value="english" />
              <Picker.Item label="Korean" value="korean" />
            </Picker>
          </View>
        </View>

        <Text style={styles.label}>Kategori</Text>
        <Picker
          selectedValue={form.category}
          onValueChange={(value) => setForm({ ...form, category: value })}
          style={styles.picker}>
          <Picker.Item label="Noun" value="noun" />
          <Picker.Item label="Verb" value="verb" />
          <Picker.Item label="Adjective" value="adjective" />
          <Picker.Item label="Adverb" value="adverb" />
          <Picker.Item label="Phrase" value="phrase" />
        </Picker>

        <Text style={styles.label}>Sinonim (pisahkan dengan koma)</Text>
        <TextInput
          style={styles.input}
          value={form.synonyms}
          onChangeText={(text) => setForm({ ...form, synonyms: text })}
          placeholder="happy, joyful, glad"
        />

        <Text style={styles.label}>Catatan</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={form.notes}
          onChangeText={(text) => setForm({ ...form, notes: text })}
          placeholder="Catatan tambahan"
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Tambah Kosakata</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  column: {
    flex: 1,
  },
  picker: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: '#3B82F6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
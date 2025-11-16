import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useVocabulary } from '../hooks/useVocabulary';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { allVocabularies } = useVocabulary();

  const stats = {
    total: allVocabularies.length,
    english: allVocabularies.filter(v => v.sourceLanguage === 'english').length,
    korean: allVocabularies.filter(v => v.sourceLanguage === 'korean').length,
    indonesia: allVocabularies.filter(v => v.sourceLanguage === 'indonesia').length,
  };

  const getLanguageColor = (language: string) => {
    switch (language) {
      case 'english': return Colors.english;
      case 'korean': return Colors.korean;
      case 'indonesia': return Colors.indonesia;
      default: return Colors.primary;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header dengan Gradient */}
      <LinearGradient
        colors={Colors.gradientPurple}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.title}>Vocabulary Master</Text>
          <Text style={styles.subtitle}>Tingkatkan kosakata bahasa asing Anda</Text>
          <View style={styles.totalBadge}>
            <Text style={styles.totalBadgeText}>{stats.total} Kosakata</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <LinearGradient
            colors={Colors.gradientPurple}
            style={[styles.statCard, styles.statCardMain]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="book" size={32} color="#fff" />
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total Kosakata</Text>
          </LinearGradient>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: getLanguageColor('english') }]}>
            <Ionicons name="language" size={24} color="#fff" />
            <Text style={styles.statNumber}>{stats.english}</Text>
            <Text style={styles.statLabel}>English</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: getLanguageColor('korean') }]}>
            <Ionicons name="flag" size={24} color="#fff" />
            <Text style={styles.statNumber}>{stats.korean}</Text>
            <Text style={styles.statLabel}>Korean</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: getLanguageColor('indonesia') }]}>
            <Ionicons name="earth" size={24} color="#fff" />
            <Text style={styles.statNumber}>{stats.indonesia}</Text>
            <Text style={styles.statLabel}>Indonesia</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <Link href="/add-vocabulary" asChild>
            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={Colors.gradientSuccess}
                style={styles.actionIcon}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name="add" size={28} color="#fff" />
              </LinearGradient>
              <Text style={styles.actionText}>Tambah Kosakata</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/vocabulary-list" asChild>
            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={Colors.gradientSecondary}
                style={styles.actionIcon}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name="list" size={28} color="#fff" />
              </LinearGradient>
              <Text style={styles.actionText}>Lihat Daftar</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/quiz" asChild>
            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={Colors.gradientWarning}
                style={styles.actionIcon}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Ionicons name="school" size={28} color="#fff" />
              </LinearGradient>
              <Text style={styles.actionText}>Mulai Quiz</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/edit-vocabulary" asChild>
          <TouchableOpacity style={styles.actionCard}>
            <LinearGradient
              colors={['#8B5CF6', '#A78BFA'] as const}
              style={styles.actionIcon}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="create" size={28} color="#fff" />
            </LinearGradient>
            <Text style={styles.actionText}>Edit</Text>
          </TouchableOpacity>
          </Link>
        </View>
      </View>

      {/* Recent Vocabulary */}
      {allVocabularies.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kosakata Terbaru</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.recentScroll}>
            {allVocabularies.slice(-6).map((vocab, index) => (
              <Link key={vocab.id} href={`/flashcard/${vocab.id}`} asChild>
                <TouchableOpacity style={styles.recentCard}>
                  <LinearGradient
                    colors={Colors.gradientCard}
                    style={styles.recentGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <View style={styles.recentHeader}>
                      <Text style={styles.recentWord}>{vocab.word}</Text>
                      <View style={[styles.langBadge, { backgroundColor: getLanguageColor(vocab.sourceLanguage) }]}>
                        <Text style={styles.langBadgeText}>{vocab.sourceLanguage}</Text>
                      </View>
                    </View>
                    <Text style={styles.recentMeaning}>{vocab.meaning}</Text>
                    <Text style={styles.recentCategory}>{vocab.category}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Link>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Study Progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress Belajar</Text>
        <LinearGradient
          colors={Colors.gradientCard}
          style={styles.progressCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Kosakata Dikuasai</Text>
            <Text style={styles.progressPercent}>{(stats.total > 0 ? Math.min(stats.total / 50 * 100, 100) : 0).toFixed(0)}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${Math.min(stats.total / 50 * 100, 100)}%` }
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {stats.total} dari 50 kosakata
          </Text>
        </LinearGradient>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 24,
    paddingTop: 60,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 16,
  },
  totalBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  totalBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    padding: 20,
    marginTop: -40,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  statCardMain: {
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: (width - 64) / 2,
    backgroundColor: Colors.card,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 12,
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  recentScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  recentCard: {
    width: 160,
    marginRight: 12,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  recentGradient: {
    padding: 16,
    borderRadius: 16,
    height: 120,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  recentWord: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    flex: 1,
  },
  langBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  langBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  recentMeaning: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  recentCategory: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  progressCard: {
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  progressPercent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native';
import { useVocabulary } from '../hooks/useVocabulary';

type QuizType = 'multiple-choice' | 'typing';
type QuizState = 'menu' | 'active' | 'feedback' | 'results';

export default function QuizScreen() {
  const { allVocabularies } = useVocabulary();
  const [quizType, setQuizType] = useState<QuizType>('multiple-choice');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [userInput, setUserInput] = useState('');
  const [quizState, setQuizState] = useState<QuizState>('menu');
  const [questions, setQuestions] = useState<any[]>([]);
  const [correctAnswers, setCorrectAnswers] = useState<string[]>([]);
  const [wrongAnswers, setWrongAnswers] = useState<string[]>([]);
  const [currentFeedback, setCurrentFeedback] = useState({ isCorrect: false, word: '', correctAnswer: '' });

  const startQuiz = (type: QuizType) => {
    if (allVocabularies.length < 4) {
      Alert.alert('Error', 'Minimal butuh 4 kosakata untuk memulai quiz');
      return;
    }

    setQuizType(type);
    setQuizState('active');
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setUserInput('');
    setCorrectAnswers([]);
    setWrongAnswers([]);

    // Generate questions
    const shuffled = [...allVocabularies].sort(() => 0.5 - Math.random()).slice(0, 10);
    const generatedQuestions = shuffled.map((vocab, index) => ({
      id: index,
      question: `Apa arti dari "${vocab.word}"?`,
      correctAnswer: vocab.meaning.trim(),
      options: type === 'multiple-choice' ? generateOptions(vocab) : [],
      vocabulary: vocab,
    }));

    setQuestions(generatedQuestions);
  };

  const generateOptions = (correctVocab: any) => {
    // Ambil semua vocab kecuali yang sedang diuji
    const otherVocabularies = allVocabularies.filter(v => v.id !== correctVocab.id);
    
    // Ambil arti dari vocab lain yang UNIK (tidak duplicate)
    const wrongOptions: string[] = [];
    
    otherVocabularies.forEach(vocab => {
      const cleanMeaning = vocab.meaning.trim();
      if (wrongOptions.length < 3 && 
          cleanMeaning !== correctVocab.meaning && 
          !wrongOptions.includes(cleanMeaning)) {
        wrongOptions.push(cleanMeaning);
      }
    });
    
    // Gabungkan dengan jawaban benar
    let options = [...wrongOptions, correctVocab.meaning];
    
    // Hapus duplikat (jika ada)
    options = options.filter((value, index, self) => 
      self.indexOf(value) === index
    );
    
    // Jika opsi masih kurang dari 4, tambahkan opsi default yang UNIK
    if (options.length < 4) {
      const defaultOptions = [
        'Tidak Tahu',
        'Bingung', 
        'Lupa',
        'Masih Belajar',
        'Butuh Review'
      ];
      
      // Tambahkan opsi default yang unik sampai dapat 4 opsi
      for (let defaultOpt of defaultOptions) {
        if (options.length >= 4) break;
        if (!options.includes(defaultOpt)) {
          options.push(defaultOpt);
        }
      }
    }
    
    // Pastikan selalu ada 4 opsi unik
    return options.sort(() => 0.5 - Math.random()).slice(0, 4);
  };

  const handleAnswer = () => {
    const currentQ = questions[currentQuestion];
    let isCorrect = false;

    if (quizType === 'multiple-choice') {
      isCorrect = selectedAnswer === currentQ.correctAnswer;
    } else {
      isCorrect = userInput.trim().toLowerCase() === currentQ.correctAnswer.toLowerCase();
    }

    // Set feedback state
    setCurrentFeedback({
      isCorrect,
      word: currentQ.vocabulary.word,
      correctAnswer: currentQ.correctAnswer
    });

    // Update score and lists
    if (isCorrect) {
      setScore(score + 1);
      setCorrectAnswers(prev => [...prev, currentQ.vocabulary.word]);
    } else {
      setWrongAnswers(prev => [...prev, currentQ.vocabulary.word]);
    }

    // Show feedback
    setQuizState('feedback');
  };

  const goToNextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
      setUserInput('');
      setQuizState('active');
    } else {
      // Pindah ke screen results
      setQuizState('results');
    }
  };

  const showResults = () => {
    const totalQuestions = questions.length;
    const correctCount = score;
    const wrongCount = totalQuestions - score;
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    let resultEmoji = '';
    if (percentage >= 80) resultEmoji = '🏆';
    else if (percentage >= 60) resultEmoji = '⭐';
    else resultEmoji = '💪';

    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.resultsContainer}>
        <View style={styles.resultsCard}>
          <Text style={styles.resultsTitle}>Quiz Selesai! {resultEmoji}</Text>
          
          <View style={styles.scoreCircle}>
            <Text style={styles.scorePercentage}>{percentage}%</Text>
            <Text style={styles.scoreText}>{score}/{totalQuestions}</Text>
          </View>

          <View style={styles.resultsGrid}>
            <View style={[styles.resultItem, styles.correctItem]}>
              <Text style={styles.resultCount}>{correctCount}</Text>
              <Text style={styles.resultLabel}>Benar</Text>
            </View>
            <View style={[styles.resultItem, styles.wrongItem]}>
              <Text style={styles.resultCount}>{wrongCount}</Text>
              <Text style={styles.resultLabel}>Salah</Text>
            </View>
          </View>

          {/* Daftar Kata yang Benar */}
          {correctAnswers.length > 0 && (
            <View style={styles.wordsSection}>
              <Text style={styles.sectionTitle}>✅ Kata yang Benar:</Text>
              {correctAnswers.map((word, index) => (
                <View key={index} style={styles.wordItem}>
                  <Text style={styles.wordText}>• {word}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Daftar Kata yang Salah */}
          {wrongAnswers.length > 0 && (
            <View style={styles.wordsSection}>
              <Text style={styles.sectionTitle}>❌ Kata yang Salah:</Text>
              {wrongAnswers.map((word, index) => (
                <View key={index} style={styles.wordItem}>
                  <Text style={styles.wordText}>• {word}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.resultsActions}>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => startQuiz(quizType)}>
              <Text style={styles.retryButtonText}>Ulangi Quiz</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => setQuizState('menu')}>
              <Text style={styles.menuButtonText}>Kembali ke Menu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  };

  // Render berdasarkan state
  if (quizState === 'menu') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Vocabulary Quiz</Text>
        <Text style={styles.subtitle}>
          Pilih jenis quiz untuk menguji pengetahuan kosakata Anda
        </Text>

        <View style={styles.quizOptions}>
          <TouchableOpacity
            style={styles.quizOption}
            onPress={() => startQuiz('multiple-choice')}>
            <Text style={styles.quizOptionTitle}>Pilihan Ganda</Text>
            <Text style={styles.quizOptionDesc}>
              Pilih jawaban yang benar dari beberapa opsi
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quizOption}
            onPress={() => startQuiz('typing')}>
            <Text style={styles.quizOptionTitle}>Tulis Jawaban</Text>
            <Text style={styles.quizOptionDesc}>
              Ketik arti dari kata yang diberikan
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stats}>
          <Text style={styles.statsText}>
            Total Kosakata: {allVocabularies.length}
          </Text>
          <Text style={styles.statsHint}>
            {allVocabularies.length < 4 
              ? 'Tambahkan minimal 4 kosakata untuk memulai quiz'
              : 'Siap untuk menguji pengetahuan Anda!'}
          </Text>
        </View>
      </View>
    );
  }

  if (quizState === 'results') {
    return showResults();
  }

  if (quizState === 'feedback') {
    return (
      <View style={styles.container}>
        <View style={[
          styles.feedbackCard,
          currentFeedback.isCorrect ? styles.correctFeedback : styles.wrongFeedback
        ]}>
          <Text style={styles.feedbackEmoji}>
            {currentFeedback.isCorrect ? '🎉' : '❌'}
          </Text>
          <Text style={styles.feedbackTitle}>
            {currentFeedback.isCorrect ? 'Benar!' : 'Salah!'}
          </Text>
          <Text style={styles.feedbackText}>
            {currentFeedback.word} = {currentFeedback.correctAnswer}
          </Text>
          
          <TouchableOpacity
            style={styles.nextButton}
            onPress={goToNextQuestion}>
            <Text style={styles.nextButtonText}>
              {currentQuestion + 1 === questions.length ? 'Lihat Hasil' : 'Lanjut ke Soal Berikutnya'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Tampilan soal aktif
  const currentQ = questions[currentQuestion];
  return (
    <View style={styles.container}>
      <View style={styles.quizHeader}>
        <Text style={styles.progress}>
          Soal {currentQuestion + 1}/{questions.length}
        </Text>
        <Text style={styles.score}>Skor: {score}</Text>
      </View>

      <View style={styles.questionCard}>
        <Text style={styles.question}>{currentQ?.question}</Text>
        
        {quizType === 'multiple-choice' ? (
          <View style={styles.options}>
            {currentQ?.options.map((option: string, index: number) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  selectedAnswer === option && styles.selectedOption,
                ]}
                onPress={() => setSelectedAnswer(option)}>
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.typingContainer}>
            <TextInput
              style={styles.typingInput}
              value={userInput}
              onChangeText={setUserInput}
              placeholder="Ketik arti di sini..."
              onSubmitEditing={handleAnswer}
              autoFocus={true}
            />
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.submitButton,
            ((quizType === 'multiple-choice' && !selectedAnswer) ||
             (quizType === 'typing' && !userInput.trim())) && 
            styles.submitButtonDisabled,
          ]}
          onPress={handleAnswer}
          disabled={
            (quizType === 'multiple-choice' && !selectedAnswer) ||
            (quizType === 'typing' && !userInput.trim())
          }>
          <Text style={styles.submitButtonText}>
            Jawab
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  resultsContainer: {
    flexGrow: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  quizOptions: {
    gap: 15,
    paddingHorizontal: 20,
  },
  quizOption: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quizOptionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  quizOptionDesc: {
    fontSize: 14,
    color: '#666',
  },
  stats: {
    marginTop: 30,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statsText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  statsHint: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
    textAlign: 'center',
  },
  quizHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  progress: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  score: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3B82F6',
  },
  questionCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  question: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  options: {
    gap: 10,
    marginBottom: 20,
  },
  option: {
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  selectedOption: {
    backgroundColor: '#E0F2FE',
    borderColor: '#3B82F6',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  typingContainer: {
    marginBottom: 20,
  },
  typingInput: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: '#3B82F6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  feedbackCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    marginTop: 50,
  },
  correctFeedback: {
    borderLeftWidth: 6,
    borderLeftColor: '#10B981',
  },
  wrongFeedback: {
    borderLeftWidth: 6,
    borderLeftColor: '#EF4444',
  },
  feedbackEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  feedbackTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1F2937',
  },
  feedbackText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 30,
    lineHeight: 24,
  },
  nextButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsCard: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 20,
  },
  scoreCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3B82F6',
    alignSelf: 'center',
    marginBottom: 20,
  },
  scorePercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  scoreText: {
    fontSize: 16,
    color: '#fff',
    marginTop: 4,
  },
  resultsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  resultItem: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    minWidth: 100,
  },
  correctItem: {
    backgroundColor: '#D1FAE5',
  },
  wrongItem: {
    backgroundColor: '#FEE2E2',
  },
  resultCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  wordsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  wordItem: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  wordText: {
    fontSize: 16,
    color: '#666',
  },
  resultsActions: {
    gap: 12,
  },
  retryButton: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  menuButton: {
    backgroundColor: '#6B7280',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
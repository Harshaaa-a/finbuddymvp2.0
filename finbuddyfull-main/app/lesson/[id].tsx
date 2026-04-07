import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, CheckCircle2, Circle, Trophy, ArrowRight, MessageSquareQuote } from 'lucide-react-native';
import Animated, { FadeIn, FadeInDown, FadeInRight } from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import { supabase, Lesson } from '@/lib/supabase';
import LoadingSpinner from '@/components/LoadingSpinner';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function LessonDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    loadLesson();
  }, [id]);

  const loadLesson = async () => {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setLesson(data);
    } catch (error) {
      console.error('Error loading lesson:', error);
      Alert.alert('Error', 'Failed to load lesson content');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (questionIndex: number, optionLetter: string) => {
    if (showResults) return;
    setQuizAnswers(prev => ({ ...prev, [questionIndex]: optionLetter }));
  };

  const calculateScore = () => {
    if (!lesson?.content?.quiz?.mcqs) return;
    
    let correctCount = 0;
    lesson.content.quiz.mcqs.forEach((q: any, index: number) => {
      if (quizAnswers[index] === q.correctAnswer) {
        correctCount++;
      }
    });
    
    setScore(correctCount);
    setShowResults(true);
    markLessonComplete();
  };

  const markLessonComplete = async () => {
    if (!user || !lesson) return;

    try {
      const { error } = await supabase
        .from('user_lesson_progress')
        .upsert({
          user_id: user.id,
          lesson_id: lesson.id,
          completed: true,
          progress_percentage: 100,
          completed_at: new Date().toISOString(),
        }, {
          onConflict: 'user_id,lesson_id'
        });

      if (error) throw error;
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  if (loading) return <LoadingSpinner message="Opening lesson..." />;
  if (!lesson) return null;

  const content = lesson.content;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={28} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{lesson.title}</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hook Section */}
        <Animated.View entering={FadeInDown.duration(600)}>
          <Card style={styles.hookCard}>
            <MessageSquareQuote size={32} color={Colors.primary} style={{ marginBottom: 12 }} />
            <Text style={styles.hookText}>{content.hook}</Text>
          </Card>
        </Animated.View>

        {/* Core Concept */}
        <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.section}>
          <Text style={styles.sectionTitle}>📖 Core Concept</Text>
          <Card style={styles.contentCard}>
            <Text style={styles.bodyText}>{content.coreConcept}</Text>
          </Card>
        </Animated.View>

        {/* Real Life Example */}
        <Animated.View entering={FadeInDown.duration(600).delay(400)} style={styles.section}>
          <Text style={styles.sectionTitle}>🇮🇳 Real-Life Example</Text>
          <Card style={[styles.contentCard, { backgroundColor: '#F0FDFA' }]}>
            <Text style={styles.bodyText}>{content.example}</Text>
          </Card>
        </Animated.View>

        {/* Key Takeaways */}
        <Animated.View entering={FadeInDown.duration(600).delay(600)} style={styles.section}>
          <Text style={styles.sectionTitle}>✅ Key Takeaways</Text>
          <View style={styles.takeawaysList}>
            {content.takeaways?.map((item: string, index: number) => (
              <View key={index} style={styles.takeawayItem}>
                <CheckCircle2 size={20} color={Colors.primary} style={{ marginTop: 2 }} />
                <Text style={styles.takeawayText}>{item}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Quick Action */}
        <Animated.View entering={FadeInDown.duration(600).delay(800)} style={styles.section}>
          <Card style={styles.actionCard}>
            <Text style={styles.actionTitle}>⚡ Quick Action Step</Text>
            <Text style={styles.actionText}>{content.actionStep}</Text>
          </Card>
        </Animated.View>

        {/* Quiz Section */}
        <View style={[styles.section, { marginTop: 40 }]}>
          <View style={styles.quizHeader}>
            <Text style={styles.quizHeaderTitle}>🧪 Knowledge Check</Text>
            <Text style={styles.quizSubtitle}>Test what you've learned!</Text>
          </View>

          {content.quiz?.mcqs?.map((q: any, qIndex: number) => (
            <Card key={qIndex} style={styles.quizCard}>
              <Text style={styles.questionText}>{qIndex + 1}. {q.question}</Text>
              <View style={styles.optionsContainer}>
                {q.options.map((option: any) => {
                  const isSelected = quizAnswers[qIndex] === option.letter;
                  const isCorrect = option.letter === q.correctAnswer;
                  
                  let optionStyle = styles.option;
                  let textStyle = styles.optionText;
                  
                  if (showResults) {
                    if (isCorrect) {
                      optionStyle = [styles.option, styles.correctOption];
                      textStyle = [styles.optionText, styles.correctOptionText];
                    } else if (isSelected && !isCorrect) {
                      optionStyle = [styles.option, styles.wrongOption];
                      textStyle = [styles.optionText, styles.wrongOptionText];
                    }
                  } else if (isSelected) {
                    optionStyle = [styles.option, styles.selectedOption];
                    textStyle = [styles.optionText, styles.selectedOptionText];
                  }

                  return (
                    <TouchableOpacity
                      key={option.letter}
                      style={optionStyle}
                      onPress={() => handleOptionSelect(qIndex, option.letter)}
                      disabled={showResults}
                    >
                      <View style={styles.optionContent}>
                        {isSelected ? (
                          <CheckCircle2 size={20} color={isCorrect && showResults ? Colors.success : Colors.primary} />
                        ) : (
                          <Circle size={20} color="#D1D5DB" />
                        )}
                        <Text style={textStyle}>{option.text}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
              
              {showResults && (
                <Animated.View entering={FadeIn.duration(400)} style={styles.explanationContainer}>
                  <Text style={styles.explanationTitle}>Why?</Text>
                  <Text style={styles.explanationText}>{q.explanation}</Text>
                </Animated.View>
              )}
            </Card>
          ))}

          {!showResults ? (
            <Button
              title="Submit Quiz"
              onPress={calculateScore}
              disabled={Object.keys(quizAnswers).length < (content.quiz?.mcqs?.length || 0)}
              style={styles.submitButton}
            />
          ) : (
            <Animated.View entering={FadeInDown.duration(600)} style={styles.resultsCard}>
              <Trophy size={48} color="#FBBF24" style={{ marginBottom: 12 }} />
              <Text style={styles.resultsTitle}>Lesson Complete!</Text>
              <Text style={styles.resultsScore}>You scored {score} out of {content.quiz?.mcqs?.length}</Text>
              <Button
                title="Back to Lessons"
                onPress={() => router.back()}
                variant="outline"
                style={{ width: '100%', marginTop: 20 }}
              />
            </Animated.View>
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 18,
    color: Colors.text,
    flex: 1,
    textAlign: 'center',
    marginHorizontal: Spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  hookCard: {
    backgroundColor: '#F0F9FF',
    borderColor: '#BAE6FD',
    borderWidth: 1,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  hookText: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 18,
    color: '#0369A1',
    lineHeight: 28,
    fontStyle: 'italic',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 20,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  contentCard: {
    padding: Spacing.lg,
  },
  bodyText: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 16,
    color: Colors.text,
    lineHeight: 26,
  },
  takeawaysList: {
    gap: Spacing.md,
  },
  takeawayItem: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  takeawayText: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 16,
    color: Colors.text,
    flex: 1,
    lineHeight: 24,
  },
  actionCard: {
    backgroundColor: Colors.primary,
    padding: Spacing.xl,
  },
  actionTitle: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 18,
    color: Colors.white,
    marginBottom: Spacing.sm,
  },
  actionText: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 15,
    color: Colors.white,
    lineHeight: 22,
    opacity: 0.9,
  },
  quizHeader: {
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  quizHeaderTitle: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 24,
    color: Colors.text,
    marginBottom: 4,
  },
  quizSubtitle: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 16,
    color: Colors.textSecondary,
  },
  quizCard: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
  },
  questionText: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 17,
    color: Colors.text,
    marginBottom: Spacing.lg,
    lineHeight: 24,
  },
  optionsContainer: {
    gap: Spacing.sm,
  },
  option: {
    padding: 16,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionText: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 15,
    color: Colors.text,
    flex: 1,
  },
  selectedOption: {
    borderColor: Colors.primary,
    backgroundColor: '#F0FDFA',
  },
  selectedOptionText: {
    color: Colors.primary,
  },
  correctOption: {
    borderColor: Colors.success,
    backgroundColor: '#F0FDF4',
  },
  correctOptionText: {
    color: Colors.success,
  },
  wrongOption: {
    borderColor: Colors.error,
    backgroundColor: '#FEF2F2',
  },
  wrongOptionText: {
    color: Colors.error,
  },
  explanationContainer: {
    marginTop: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  explanationTitle: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 14,
    color: Colors.text,
    marginBottom: 4,
  },
  explanationText: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  submitButton: {
    marginTop: Spacing.md,
  },
  resultsCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FBBF24',
    marginTop: Spacing.lg,
  },
  resultsTitle: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 24,
    color: Colors.text,
    marginBottom: 4,
  },
  resultsScore: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 18,
    color: Colors.textSecondary,
  },
});

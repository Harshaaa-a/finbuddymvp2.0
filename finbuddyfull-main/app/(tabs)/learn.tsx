import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  RefreshControl,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Lock, X, Clock } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import Card from '@/components/Card';
import Button from '@/components/Button';
import LoadingSpinner from '@/components/LoadingSpinner';
import { supabase, Lesson } from '@/lib/supabase';

export default function LearnScreen() {
  const [showModal, setShowModal] = useState(false);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      if (data) setLessons(data);
    } catch (error) {
      console.error('Error loading lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadLessons();
    setRefreshing(false);
  };

  const handleLessonPress = (lesson: Lesson) => {
    if (lesson.is_locked) {
      setShowModal(true);
    } else {
      router.push(`/lesson/${lesson.id}`);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading lessons..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Learn to Invest</Text>
        <Text style={styles.subtitle}>Step by Step 📘</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.grid}>
          {lessons.map((lesson, index) => (
            <Animated.View
              key={lesson.id}
              entering={FadeInDown.duration(500).delay(index * 80)}
              style={styles.gridItem}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handleLessonPress(lesson)}
              >
                <Card style={styles.lessonCard}>
                  <View style={styles.iconWrapper}>
                    <Text style={styles.lessonIcon}>{lesson.icon || '📚'}</Text>
                    {lesson.is_locked && (
                      <View style={styles.lockBadge}>
                        <Lock size={12} color={Colors.white} />
                      </View>
                    )}
                  </View>
                  <Text
                    style={[
                      styles.lessonTitle,
                      lesson.is_locked && styles.lessonTitleLocked,
                    ]}
                    numberOfLines={2}
                  >
                    {lesson.title}
                  </Text>
                  {lesson.duration_minutes && (
                    <View style={styles.durationBadge}>
                      <Clock size={12} color={Colors.textSecondary} />
                      <Text style={styles.durationText}>
                        {lesson.duration_minutes} min
                      </Text>
                    </View>
                  )}
                  {lesson.is_locked && (
                    <View style={styles.comingSoonBadge}>
                      <Text style={styles.comingSoonText}>Locked 🔒</Text>
                    </View>
                  )}
                </Card>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View
            entering={FadeInDown.duration(300)}
            style={styles.modalContent}
          >
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowModal(false)}
            >
              <X size={24} color={Colors.text} />
            </TouchableOpacity>

            <Text style={styles.modalIcon}>🚀</Text>
            <Text style={styles.modalTitle}>Courses Launching Soon!</Text>
            <Text style={styles.modalText}>
              We're working hard to bring you comprehensive investing courses.
              Stay tuned for updates!
            </Text>

            <Button
              title="Get Notified"
              onPress={() => setShowModal(false)}
              style={styles.notifyButton}
            />
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.white,
  },
  title: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 28,
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 16,
    color: Colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: Spacing.md,
  },
  lessonCard: {
    alignItems: 'center',
    minHeight: 160,
    position: 'relative',
  },
  iconWrapper: {
    position: 'relative',
    marginBottom: Spacing.sm,
  },
  lessonIcon: {
    fontSize: 48,
  },
  lockBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lessonTitle: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 14,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  lessonTitleLocked: {
    opacity: 0.6,
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.xs,
  },
  durationText: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 11,
    color: Colors.textSecondary,
  },
  comingSoonBadge: {
    backgroundColor: Colors.textSecondary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  comingSoonText: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 11,
    color: Colors.white,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    padding: Spacing.xs,
  },
  modalIcon: {
    fontSize: 64,
    marginBottom: Spacing.md,
  },
  modalTitle: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 24,
    color: Colors.text,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  modalText: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.lg,
  },
  notifyButton: {
    width: '100%',
  },
});

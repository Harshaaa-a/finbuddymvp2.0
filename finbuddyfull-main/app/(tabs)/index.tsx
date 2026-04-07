import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MessageCircle, BookOpen, TrendingUp, ChevronDown, Sparkles } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import Card from '@/components/Card';
import GradientCard from '@/components/GradientCard';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, Insight } from '@/lib/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const { profile } = useAuth();
  const [showTips, setShowTips] = useState(false);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [totalLessons, setTotalLessons] = useState(0);

  useEffect(() => {
    loadInsights();
    loadProgress();
  }, [profile]);

  const loadProgress = async () => {
    if (!profile?.id) return;
    try {
      // Get total lessons
      const { count: total } = await supabase
        .from('lessons')
        .select('*', { count: 'exact', head: true });
      
      // Get completed lessons
      const { count: completed } = await supabase
        .from('user_lesson_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', profile.id)
        .eq('completed', true);

      setTotalLessons(total || 6);
      setCompletedCount(completed || 0);
    } catch (error) {
      console.error('Error loading progress:', error);
    }
  };

  const progressPercentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const loadInsights = async () => {
    try {
      const { data, error } = await supabase
        .from('insights')
        .select('*')
        .eq('is_active', true)
        .order('priority', { ascending: false })
        .limit(5);

      if (error) throw error;
      if (data) setInsights(data);
    } catch (error) {
      console.error('Error loading insights:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadInsights();
    setRefreshing(false);
  };

  const features = [
    {
      id: 1,
      title: 'Chat with FinBuddy',
      icon: MessageCircle,
      route: '/chat',
      gradient: ['#1F7A8C', '#2E9FAF'],
    },
    {
      id: 2,
      title: 'Learn Finance',
      icon: BookOpen,
      route: '/learn',
      gradient: ['#BFDB38', '#A8C830'],
    },
    {
      id: 3,
      title: 'Track Progress',
      icon: TrendingUp,
      route: '/insights',
      gradient: ['#10B981', '#059669'],
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hey {profile?.name || 'there'} 👋</Text>
        <Text style={styles.subtitle}>Ready to grow your money?</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <Animated.View
              key={feature.id}
              entering={FadeInDown.duration(600).delay(index * 100)}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push(feature.route as any)}
              >
                <Card style={styles.featureCard}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: feature.gradient[0] },
                    ]}
                  >
                    <feature.icon size={32} color={Colors.white} />
                  </View>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                </Card>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        <Animated.View
          entering={FadeInDown.duration(600).delay(300)}
          style={styles.progressSection}
        >
          <Card>
            <Text style={styles.progressTitle}>Your Learning Progress</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
            </View>
            <Text style={styles.progressText}>
              You've completed {progressPercentage}% of your learning ({completedCount}/{totalLessons} lessons)
            </Text>
          </Card>
        </Animated.View>

        <TouchableOpacity
          style={styles.tipsToggle}
          onPress={() => setShowTips(!showTips)}
          activeOpacity={0.7}
        >
          <Text style={styles.tipsToggleText}>Quick Tips</Text>
          <ChevronDown
            size={20}
            color={Colors.text}
            style={{
              transform: [{ rotate: showTips ? '180deg' : '0deg' }],
            }}
          />
        </TouchableOpacity>

        {showTips && (
          <Animated.View
            entering={FadeInDown.duration(400)}
            style={styles.tipsContainer}
          >
            {insights.length > 0 ? (
              insights.map((insight, index) => (
                <Animated.View
                  key={insight.id}
                  entering={FadeInDown.duration(400).delay(index * 100)}
                >
                  <Card style={styles.tipCard}>
                    <Text style={styles.tipIcon}>{insight.icon || '💡'}</Text>
                    <View style={styles.tipContent}>
                      <Text style={styles.tipTitle}>{insight.title}</Text>
                      <Text style={styles.tipDescription}>{insight.description}</Text>
                    </View>
                  </Card>
                </Animated.View>
              ))
            ) : (
              <Card style={styles.tipCard}>
                <Sparkles size={24} color={Colors.primary} />
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>Loading insights...</Text>
                  <Text style={styles.tipDescription}>
                    Pull down to refresh and get personalized tips!
                  </Text>
                </View>
              </Card>
            )}
          </Animated.View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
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
  greeting: {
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
  featuresGrid: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    minHeight: 80,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  featureTitle: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 18,
    color: Colors.text,
    flex: 1,
  },
  progressSection: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.md,
  },
  progressTitle: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  tipsToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    marginTop: Spacing.lg,
  },
  tipsToggleText: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 18,
    color: Colors.text,
  },
  tipsContainer: {
    paddingHorizontal: Spacing.lg,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  tipIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: 4,
  },
  tipDescription: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, RefreshControl } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { progressChartData } from '@/data/mockData';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

const { width } = Dimensions.get('window');

export default function InsightsScreen() {
  const { profile } = useAuth();
  const [completedCount, setCompletedCount] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, [profile]);

  const loadStats = async () => {
    if (!profile?.id) return;
    try {
      const { count } = await supabase
        .from('user_lesson_progress')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', profile.id)
        .eq('completed', true);

      setCompletedCount(count || 0);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  const getLearningLevel = (count: number) => {
    if (count === 0) return 'Beginner';
    if (count <= 2) return 'Novice';
    if (count <= 4) return 'Intermediate';
    return 'Pro';
  };

  const stats = [
    {
      id: 1,
      label: 'Courses Completed',
      value: completedCount,
      icon: '📚',
    },
    {
      id: 2,
      label: 'Learning Level',
      value: getLearningLevel(completedCount),
      icon: '🎯',
    },
    {
      id: 3,
      label: 'Time Spent',
      value: `${completedCount * 15} mins`,
      icon: '⏱️',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Growth Dashboard</Text>
        <Text style={styles.subtitle}>Track your progress 📊</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <Animated.View
              key={stat.id}
              entering={FadeInDown.duration(500).delay(index * 100)}
              style={styles.statCard}
            >
              <Card>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </Card>
            </Animated.View>
          ))}
        </View>

        <Animated.View entering={FadeInDown.duration(500).delay(300)}>
          <Card style={styles.chartCard}>
            <Text style={styles.chartTitle}>Learning Progress</Text>
            <View style={styles.chart}>
              <View style={styles.chartGrid}>
                {progressChartData.map((data, index) => (
                  <View key={index} style={styles.chartBar}>
                    <View style={styles.chartBarContainer}>
                      <View
                        style={[
                          styles.chartBarFill,
                          { height: `${data.progress * 3}%` },
                        ]}
                      />
                    </View>
                    <Text style={styles.chartLabel}>{data.week}</Text>
                  </View>
                ))}
              </View>
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500).delay(400)}>
          <Card style={styles.milestoneCard}>
            <Text style={styles.milestoneIcon}>🏆</Text>
            <Text style={styles.milestoneTitle}>Next Milestone</Text>
            <Text style={styles.milestoneText}>
              Complete your first lesson to unlock the Beginner badge!
            </Text>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500).delay(500)}>
          <Button
            title="Track Your Investments (Coming Soon)"
            onPress={() => {}}
            variant="outline"
            disabled
          />
        </Animated.View>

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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  statCard: {
    width: '48%',
    marginBottom: Spacing.md,
  },
  statIcon: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  statValue: {
    fontFamily: 'ProximaNova-Bold',
    fontSize: 24,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  chartCard: {
    marginBottom: Spacing.lg,
  },
  chartTitle: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 18,
    color: Colors.text,
    marginBottom: Spacing.lg,
  },
  chart: {
    height: 200,
  },
  chartGrid: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
    paddingBottom: 24,
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  chartBarContainer: {
    width: '100%',
    height: 150,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.sm,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  chartBarFill: {
    width: '100%',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
  },
  chartLabel: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  milestoneCard: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  milestoneIcon: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  milestoneTitle: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 18,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  milestoneText: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});

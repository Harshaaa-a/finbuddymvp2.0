import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import { onboardingData } from '@/data/mockData';
import Button from '@/components/Button';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const QUIZ_STEPS = [
  {
    id: 'goal',
    title: "What's your main financial goal?",
    description: 'This helps us personalize your learning path.',
    options: ['Saving for a house', 'Retirement', 'Building wealth', 'Emergency fund'],
  },
  {
    id: 'risk',
    title: 'How do you feel about risk?',
    description: 'Investments can go up and down. How much risk can you take?',
    options: [
      { label: 'Low (Safe & steady)', value: 'low' },
      { label: 'Medium (Balanced)', value: 'medium' },
      { label: 'High (Aggressive growth)', value: 'high' },
    ],
  },
  {
    id: 'budget',
    title: 'Monthly investment budget?',
    description: 'How much are you planning to invest each month (in ₹)?',
    type: 'input',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<any>({});
  const scrollViewRef = useRef<ScrollView>(null);

  const totalSteps = onboardingData.length + QUIZ_STEPS.length;

  const handleNext = async () => {
    if (currentIndex < totalSteps - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
    } else {
      // Save quiz results to AsyncStorage
      await AsyncStorage.setItem('onboarding_quiz', JSON.stringify(quizAnswers));
      router.replace('/auth');
    }
  };

  const handleSkip = () => {
    router.replace('/auth');
  };

  const selectOption = (stepId: string, value: any) => {
    setQuizAnswers((prev: any) => ({ ...prev, [stepId]: value }));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        style={styles.scrollView}
      >
        {onboardingData.map((item, index) => (
          <View key={item.id} style={styles.slide}>
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        ))}

        {QUIZ_STEPS.map((step, index) => (
          <View key={step.id} style={styles.slide}>
            <Text style={styles.quizStepCount}>Step {index + 1} of {QUIZ_STEPS.length}</Text>
            <Text style={styles.title}>{step.title}</Text>
            <Text style={styles.description}>{step.description}</Text>

            <View style={styles.quizContent}>
              {step.type === 'input' ? (
                <TextInput
                  style={styles.input}
                  placeholder="Enter amount (e.g. 5000)"
                  keyboardType="numeric"
                  placeholderTextColor="#9CA3AF"
                  onChangeText={(text) => selectOption(step.id, text)}
                  value={quizAnswers[step.id]}
                />
              ) : (
                step.options?.map((option: any) => {
                  const label = typeof option === 'string' ? option : option.label;
                  const value = typeof option === 'string' ? option : option.value;
                  const isSelected = quizAnswers[step.id] === value;

                  return (
                    <TouchableOpacity
                      key={value}
                      style={[
                        styles.optionButton,
                        isSelected && styles.selectedOption,
                      ]}
                      onPress={() => selectOption(step.id, value)}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          isSelected && styles.selectedOptionText,
                        ]}
                      >
                        {label}
                      </Text>
                    </TouchableOpacity>
                  );
                })
              )}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        {Array.from({ length: totalSteps }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title={
            currentIndex === totalSteps - 1
              ? 'Finish & Join'
              : currentIndex >= onboardingData.length - 1
              ? 'Continue'
              : 'Next'
          }
          onPress={handleNext}
          disabled={
            currentIndex >= onboardingData.length &&
            !quizAnswers[QUIZ_STEPS[currentIndex - onboardingData.length].id]
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  skipText: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 16,
    color: Colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  icon: {
    fontSize: 100,
    marginBottom: Spacing.xl,
  },
  quizStepCount: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 14,
    color: Colors.primary,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 28,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  description: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  quizContent: {
    width: '100%',
    marginTop: Spacing.lg,
  },
  optionButton: {
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: BorderRadius.md,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    width: '100%',
  },
  selectedOption: {
    borderColor: Colors.primary,
    backgroundColor: '#F0FDFA',
  },
  optionText: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
  },
  selectedOptionText: {
    color: Colors.primary,
  },
  input: {
    backgroundColor: Colors.white,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontFamily: 'ProximaNova-Medium',
    fontSize: 18,
    color: Colors.text,
    textAlign: 'center',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 3,
  },
  activeDot: {
    width: 20,
    backgroundColor: Colors.primary,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});

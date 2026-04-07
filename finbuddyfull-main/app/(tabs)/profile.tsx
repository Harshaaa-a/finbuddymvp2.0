import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ChevronRight, LogOut } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from '@/constants/Colors';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, user, signOut, updateProfile } = useAuth();
  const [name, setName] = useState(profile?.name || '');
  const [goal, setGoal] = useState(profile?.financial_goal || '');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setGoal(profile.financial_goal || '');
    }
  }, [profile]);

  const handleUpdateProfile = async () => {
    setUpdating(true);
    try {
      await updateProfile({
        name,
        financial_goal: goal,
      });
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      router.replace('/auth');
    } catch (error: any) {
      Alert.alert('Error', 'Failed to log out');
    }
  };

  const menuItems = [
    { id: 1, label: 'Account Settings', icon: '⚙️' },
    { id: 2, label: 'Privacy Policy', icon: '🔒' },
    { id: 3, label: 'Help & Support', icon: '❓' },
    { id: 4, label: 'About FinBuddy', icon: 'ℹ️' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.duration(500)}>
          <Card style={styles.avatarCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>👤</Text>
            </View>
            <Text style={styles.userName}>{profile?.name || 'User'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'No email provided'}</Text>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500).delay(100)}>
          <Card style={styles.formCard}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <Input
              label="Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
            />
            <Input
              label="Financial Goal"
              value={goal}
              onChangeText={setGoal}
              placeholder="What's your goal?"
            />
            <Button
              title="Save Changes"
              onPress={handleUpdateProfile}
              loading={updating}
              style={{ marginTop: Spacing.sm }}
            />
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500).delay(200)}>
          <Card style={styles.settingsCard}>
            <Text style={styles.sectionTitle}>Preferences</Text>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Text style={styles.settingDescription}>
                  Switch to dark theme
                </Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{
                  false: '#D1D5DB',
                  true: Colors.primary,
                }}
                thumbColor={Colors.white}
              />
            </View>

            <View style={[styles.settingItem, styles.settingItemLast]}>
              <View style={styles.settingInfo}>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Text style={styles.settingDescription}>
                  Get updates and tips
                </Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{
                  false: '#D1D5DB',
                  true: Colors.primary,
                }}
                thumbColor={Colors.white}
              />
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500).delay(300)}>
          <Card style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  index === menuItems.length - 1 && styles.menuItemLast,
                ]}
                activeOpacity={0.7}
              >
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuLabel}>{item.label}</Text>
                <ChevronRight size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500).delay(400)}>
          <Button
            title="Log Out"
            onPress={handleLogout}
            variant="outline"
            style={styles.logoutButton}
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
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  avatarCard: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 40,
  },
  userName: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 24,
    color: Colors.text,
    marginBottom: 4,
  },
  userEmail: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  formCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontFamily: 'ProximaNova-Semibold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  settingsCard: {
    marginBottom: Spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontFamily: 'ProximaNova-Medium',
    fontSize: 16,
    color: Colors.text,
    marginBottom: 2,
  },
  settingDescription: {
    fontFamily: 'ProximaNova-Regular',
    fontSize: 13,
    color: Colors.textSecondary,
  },
  menuCard: {
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.xs,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontFamily: 'ProximaNova-Medium',
    fontSize: 16,
    color: Colors.text,
  },
  logoutButton: {
    borderColor: Colors.error,
  },
});

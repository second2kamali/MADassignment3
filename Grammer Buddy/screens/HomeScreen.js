import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Header from '../components/common/Header';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export default function HomeScreen({ navigation }) {
  const features = [
    { 
      title: 'Grammar Checker', 
      screen: 'GrammarChecker', 
      icon: '✏️', 
      description: 'AI-powered grammar analysis', 
      color: '#10B981' 
    },
    { 
      title: 'Interactive Games', 
      screen: 'Games', 
      icon: '🎮', 
      description: 'Gamified learning experience', 
      color: '#3B82F6' 
    },
    { 
      title: 'Learning Path', 
      screen: 'LearningPath', 
      icon: '📚', 
      description: 'Structured curriculum', 
      color: '#F59E0B' 
    },
    
    { 
      title: 'Writing Assistant', 
      screen: 'WritingAssistant', 
      icon: '📝', 
      description: 'Advanced composition tools', 
      color: '#EF4444' 
    },
    { 
      title: 'Social Learning', 
      screen: 'SocialLearning', 
      icon: '👥', 
      description: 'Collaborative education', 
      color: '#6366F1' 
    },
    
    { 
      title: 'Resources', 
      screen: 'Resources', 
      icon: '📖', 
      description: 'Study materials library', 
      color: '#EC4899' 
    },
  ];

  const FeatureCard = ({ feature }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: feature.color }]}
      onPress={() => navigation.navigate(feature.screen)}
      activeOpacity={0.8}
    >
      <View style={styles.cardContent}>
        <Text style={styles.cardIcon}>{feature.icon}</Text>
        <Text style={styles.cardTitle}>{feature.title}</Text>
        <Text style={styles.cardDescription}>{feature.description}</Text>
      </View>
      <View style={styles.cardArrow}>
        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>Welcome, Awais 👋</Text>
          <Text style={styles.subtitle}>Continue your English mastery journey</Text>
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickAction} activeOpacity={0.7}>
              <View style={styles.quickActionIconContainer}>
                <Text style={styles.quickActionIcon}>🚀</Text>
              </View>
              <Text style={styles.quickActionText}>Quick Check</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} activeOpacity={0.7}>
              <View style={styles.quickActionIconContainer}>
                <Text style={styles.quickActionIcon}>📊</Text>
              </View>
              <Text style={styles.quickActionText}>Analytics</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction} activeOpacity={0.7}>
              <View style={styles.quickActionIconContainer}>
                <Text style={styles.quickActionIcon}>⭐</Text>
              </View>
              <Text style={styles.quickActionText}>Daily Goal</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Features Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Learning Tools</Text>
          <View style={styles.grid}>
            {features.map((feature, index) => (
              <FeatureCard key={index} feature={feature} />
            ))}
          </View>
        </View>

        {/* Daily Tip */}
        <View style={styles.tipContainer}>
          <View style={styles.tipHeader}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipTitle}>Daily Grammar Tip</Text>
          </View>
          <Text style={styles.tipText}>
            Use "fewer" for countable items (fewer books) and "less" for uncountable quantities (less water).
          </Text>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  welcomeSection: {
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 28,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 10,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.95,
    marginBottom: 24,
    fontWeight: '400',
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 12,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  quickAction: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  quickActionIconContainer: {
    marginBottom: 10,
  },
  quickActionIcon: {
    fontSize: 28,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    minHeight: 140,
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 6,
    justifyContent: 'space-between',
  },
  cardContent: {
    flex: 1,
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  cardDescription: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.92,
    lineHeight: 16,
    fontWeight: '400',
  },
  cardArrow: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  arrow: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  tipContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 24,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  tipTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
    letterSpacing: 0.2,
  },
  tipText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 22,
    fontWeight: '400',
  },
  bottomSpacer: {
    height: 16,
  },
});
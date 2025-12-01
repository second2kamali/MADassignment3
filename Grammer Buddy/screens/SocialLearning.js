import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [matchedUser, setMatchedUser] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Enhanced mock data
  const mockUsers = [
    { 
      id: '1', 
      name: 'Alex Johnson', 
      avatar: '👨‍💼', 
      isOnline: true,
      level: 'Advanced',
      interests: ['Grammar', 'Business English']
    },
    { 
      id: '2', 
      name: 'Sarah Miller', 
      avatar: '👩‍🏫', 
      isOnline: true,
      level: 'Intermediate',
      interests: ['Conversation', 'Vocabulary']
    },
    { 
      id: '3', 
      name: 'Mike Chen', 
      avatar: '👨‍🔬', 
      isOnline: false,
      level: 'Beginner',
      interests: ['Basic Grammar', 'Pronunciation']
    },
  ];

  const mockMessages = [
    { id: '1', text: 'Hello! Ready to practice some grammar today?', sender: 'them', timestamp: new Date(Date.now() - 300000) },
    { id: '2', text: 'Hi there! Yes, I\'m excited to learn together!', sender: 'me', timestamp: new Date(Date.now() - 240000) },
    { id: '3', text: 'Great! What specific grammar topic would you like to focus on?', sender: 'them', timestamp: new Date(Date.now() - 180000) },
  ];

  useEffect(() => {
    if (isConnected) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [isConnected]);

  const findMatch = () => {
    setIsLoading(true);
    setTimeout(() => {
      const randomUser = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      setMatchedUser(randomUser);
      setIsConnected(true);
      setIsLoading(false);
      
      Alert.alert(
        '🎉 Match Found!', 
        `You're now connected with ${randomUser.name} (${randomUser.level})`,
        [{ text: 'Start Chatting', style: 'default' }]
      );
    }, 2500);
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'me',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
    simulateResponse();
  };

  const simulateResponse = () => {
    setIsTyping(true);
    setTimeout(() => {
      const grammarResponses = [
        "That's an excellent example! The sentence structure is perfect.",
        "I notice you used the correct tense there. Great job!",
        "That reminds me of a common grammar rule about subject-verb agreement.",
        "Your sentence demonstrates proper use of articles. Well done!",
        "I can help you with preposition usage if you'd like to practice that."
      ];
      const response = grammarResponses[Math.floor(Math.random() * grammarResponses.length)];
      
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'them',
        timestamp: new Date(),
      }]);
      setIsTyping(false);
    }, 2000);
  };

  const endChat = () => {
    Alert.alert(
      'End Conversation',
      'Are you sure you want to end this chat session?',
      [
        { text: 'Continue Chat', style: 'cancel' },
        { 
          text: 'End Session', 
          style: 'destructive',
          onPress: () => {
            setIsConnected(false);
            setMatchedUser(null);
            setMessages([]);
            fadeAnim.setValue(0);
          }
        }
      ]
    );
  };

  const renderMessage = ({ item, index }) => (
    <Animated.View 
      style={[
        styles.messageContainer,
        item.sender === 'me' ? styles.myMessage : styles.theirMessage,
        {
          opacity: fadeAnim,
          transform: [{
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [50, 0],
            })
          }]
        }
      ]}
    >
      <View style={[
        styles.messageBubble,
        item.sender === 'me' ? styles.myBubble : styles.theirBubble
      ]}>
        <Text style={[
          styles.messageText,
          item.sender === 'me' ? styles.myMessageText : styles.theirMessageText
        ]}>
          {item.text}
        </Text>
      </View>
      <Text style={styles.timestamp}>
        {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </Text>
    </Animated.View>
  );

  const renderHeader = () => (
    <View style={styles.welcomeSection}>
      <Text style={styles.greeting}>Grammar Chat 💬</Text>
      <Text style={styles.subtitle}>
        Connect with language partners worldwide
      </Text>
      
      <View style={styles.quickStats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>1.2K</Text>
          <Text style={styles.statLabel}>Active Users</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>98%</Text>
          <Text style={styles.statLabel}>Success Rate</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>24/7</Text>
          <Text style={styles.statLabel}>Available</Text>
        </View>
      </View>
    </View>
  );

  if (!isConnected) {
    return (
      <View style={styles.container}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {renderHeader()}
          
          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Start Learning</Text>
            
            <View style={styles.quickActions}>
              <TouchableOpacity 
                style={[styles.quickAction, styles.primaryAction]}
                onPress={findMatch}
                disabled={isLoading}
              >
                <View style={styles.quickActionIconContainer}>
                  <Text style={styles.quickActionIcon}>🎯</Text>
                </View>
                <Text style={styles.quickActionTitle}>
                  {isLoading ? 'Finding Partner...' : 'Quick Match'}
                </Text>
                <Text style={styles.quickActionDescription}>
                  Connect instantly with a language partner
                </Text>
                {isLoading && (
                  <ActivityIndicator size="small" color="#FFFFFF" style={styles.loadingIndicator} />
                )}
              </TouchableOpacity>

              <View style={styles.actionRow}>
                <TouchableOpacity style={[styles.quickAction, styles.secondaryAction]}>
                  <View style={styles.quickActionIconContainer}>
                    <Text style={styles.quickActionIcon}>👥</Text>
                  </View>
                  <Text style={styles.quickActionTitle}>My Partners</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.quickAction, styles.secondaryAction]}>
                  <View style={styles.quickActionIconContainer}>
                    <Text style={styles.quickActionIcon}>⚡</Text>
                  </View>
                  <Text style={styles.quickActionTitle}>Quick Practice</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Available Partners */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Available Partners</Text>
              <Text style={styles.seeAllText}>See All</Text>
            </View>
            
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.partnersScroll}
            >
              {mockUsers.map((user) => (
                <View key={user.id} style={styles.partnerCard}>
                  <View style={[
                    styles.partnerAvatar,
                    { backgroundColor: user.isOnline ? '#E8F5E8' : '#F3F4F6' }
                  ]}>
                    <Text style={styles.partnerAvatarText}>{user.avatar}</Text>
                    <View style={[
                      styles.onlineIndicator,
                      { backgroundColor: user.isOnline ? '#10B981' : '#6B7280' }
                    ]} />
                  </View>
                  <Text style={styles.partnerName}>{user.name}</Text>
                  <Text style={styles.partnerLevel}>{user.level}</Text>
                  <View style={styles.interestsContainer}>
                    {user.interests.slice(0, 2).map((interest, index) => (
                      <View key={index} style={styles.interestTag}>
                        <Text style={styles.interestText}>{interest}</Text>
                      </View>
                    ))}
                  </View>
                  <TouchableOpacity style={styles.chatButton}>
                    <Text style={styles.chatButtonText}>Chat</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Learning Stats */}
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statCardIcon}>💬</Text>
              <Text style={styles.statCardNumber}>247</Text>
              <Text style={styles.statCardLabel}>Messages Sent</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statCardIcon}>👥</Text>
              <Text style={styles.statCardNumber}>18</Text>
              <Text style={styles.statCardLabel}>Partners</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statCardIcon}>📈</Text>
              <Text style={styles.statCardNumber}>85%</Text>
              <Text style={styles.statCardLabel}>Progress</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statCardIcon}>🔥</Text>
              <Text style={styles.statCardNumber}>7</Text>
              <Text style={styles.statCardLabel}>Day Streak</Text>
            </View>
          </View>

          {/* Tips Section */}
          <View style={styles.tipContainer}>
            <View style={styles.tipHeader}>
              <View style={styles.tipIconContainer}>
                <Text style={styles.tipIcon}>💡</Text>
              </View>
              <View>
                <Text style={styles.tipTitle}>Pro Tips</Text>
                <Text style={styles.tipSubtitle}>Maximize your learning</Text>
              </View>
            </View>
            <View style={styles.tipsGrid}>
              <View style={styles.tipItem}>
                <Text style={styles.tipItemIcon}>🎯</Text>
                <Text style={styles.tipItemText}>Set clear goals for each session</Text>
              </View>
              <View style={styles.tipItem}>
                <Text style={styles.tipItemIcon}>📝</Text>
                <Text style={styles.tipItemText}>Take notes on new vocabulary</Text>
              </View>
              <View style={styles.tipItem}>
                <Text style={styles.tipItemIcon}>🔄</Text>
                <Text style={styles.tipItemText}>Practice consistently daily</Text>
              </View>
              <View style={styles.tipItem}>
                <Text style={styles.tipItemIcon}>🤝</Text>
                <Text style={styles.tipItemText}>Give and receive feedback</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Enhanced Chat Header */}
      <View style={styles.chatHeader}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={endChat} style={styles.backButton}>
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{matchedUser?.avatar}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                { backgroundColor: matchedUser?.isOnline ? '#10B981' : '#6B7280' }
              ]} />
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{matchedUser?.name}</Text>
              <View style={styles.userMeta}>
                <Text style={styles.userLevel}>{matchedUser?.level}</Text>
                <Text style={styles.userStatus}>
                  {isTyping ? 'Typing...' : (matchedUser?.isOnline ? 'Online' : 'Offline')}
                </Text>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonText}>ℹ️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonText}>⭐</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContainer}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>💬</Text>
            <Text style={styles.emptyStateTitle}>Start the Conversation!</Text>
            <Text style={styles.emptyStateText}>
              Send a message to begin your grammar practice session with {matchedUser?.name}
            </Text>
          </View>
        }
      />

      {/* Typing Indicator */}
      {isTyping && (
        <View style={styles.typingContainer}>
          <View style={styles.typingAvatar}>
            <Text style={styles.typingAvatarText}>{matchedUser?.avatar}</Text>
          </View>
          <View style={styles.typingContent}>
            <Text style={styles.typingName}>{matchedUser?.name}</Text>
            <View style={styles.typingIndicator}>
              <View style={styles.typingDot} />
              <View style={styles.typingDot} />
              <View style={styles.typingDot} />
            </View>
          </View>
        </View>
      )}

      {/* Enhanced Input Area */}
      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type your message... (Focus on grammar practice)"
            placeholderTextColor="#9CA3AF"
            multiline
            maxLength={500}
          />
          <View style={styles.inputActions}>
            <TouchableOpacity style={styles.attachmentButton}>
              <Text style={styles.attachmentButtonText}>📎</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              onPress={sendMessage}
              disabled={!inputText.trim()}
            >
              <Text style={styles.sendButtonText}>↑</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.charCount}>
          {inputText.length}/500
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  welcomeSection: {
    backgroundColor: '#10B981',
    paddingHorizontal: 24,
    paddingTop: 44,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 12,
  },
  greeting: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 24,
    fontWeight: '500',
  },
  quickStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 16,
    backdropFilter: 'blur(10px)',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
    letterSpacing: 0.3,
  },
  seeAllText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  quickActions: {
    gap: 16,
  },
  primaryAction: {
    backgroundColor: '#10B981',
    padding: 24,
    borderRadius: 20,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  secondaryAction: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionIconContainer: {
    marginBottom: 12,
  },
  quickActionIcon: {
    fontSize: 32,
  },
  quickActionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  quickActionDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
  },
  loadingIndicator: {
    position: 'absolute',
    right: 20,
    top: 20,
  },
  partnersScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  partnerCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginRight: 12,
    width: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  partnerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    position: 'relative',
  },
  partnerAvatarText: {
    fontSize: 24,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  partnerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  partnerLevel: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 8,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 12,
  },
  interestTag: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  interestText: {
    fontSize: 10,
    color: '#065F46',
    fontWeight: '500',
  },
  chatButton: {
    backgroundColor: '#10B981',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  chatButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    gap: 12,
  },
  statCard: {
    width: (width - 52) / 2,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statCardIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statCardNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 4,
  },
  statCardLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
    textAlign: 'center',
  },
  tipContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 8,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  tipIconContainer: {
    backgroundColor: '#FFFBEB',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tipIcon: {
    fontSize: 20,
  },
  tipTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  tipSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  tipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    minWidth: '47%',
  },
  tipItemIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  tipItemText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
    flex: 1,
  },

  // Enhanced Chat Screen Styles
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    marginRight: 16,
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    color: '#1F2937',
    fontWeight: '300',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  avatarText: {
    fontSize: 20,
  },
  statusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 2,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  userLevel: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  userStatus: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    padding: 8,
  },
  headerButtonText: {
    fontSize: 20,
  },
  messagesList: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  messagesContainer: {
    padding: 20,
    paddingBottom: 8,
  },
  messageContainer: {
    marginBottom: 16,
    maxWidth: '85%',
  },
  myMessage: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  theirMessage: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  messageBubble: {
    padding: 16,
    borderRadius: 20,
    marginBottom: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  myBubble: {
    backgroundColor: '#10B981',
    borderBottomRightRadius: 6,
  },
  theirBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 6,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '400',
  },
  myMessageText: {
    color: '#FFFFFF',
  },
  theirMessageText: {
    color: '#1F2937',
  },
  timestamp: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
    marginTop: 4,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  typingAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  typingAvatarText: {
    fontSize: 14,
  },
  typingContent: {
    flex: 1,
  },
  typingName: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  typingIndicator: {
    flexDirection: 'row',
    gap: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  inputContainer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    padding: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F8FAFC',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    lineHeight: 20,
    maxHeight: 100,
    color: '#1F2937',
  },
  inputActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  attachmentButton: {
    padding: 8,
  },
  attachmentButtonText: {
    fontSize: 18,
    color: '#6B7280',
  },
  sendButton: {
    backgroundColor: '#10B981',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  sendButtonDisabled: {
    backgroundColor: '#CBD5E1',
    shadowColor: '#CBD5E1',
  },
  sendButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  charCount: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'right',
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyStateIcon: {
    fontSize: 72,
    marginBottom: 20,
  },
  emptyStateTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 280,
  },
});
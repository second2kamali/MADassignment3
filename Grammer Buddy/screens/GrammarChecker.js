import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function GrammarChecker() {
  const [text, setText] = useState('');
  const [checkedText, setCheckedText] = useState('');
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState(null);

  const handleCheckGrammar = async () => {
    if (!text.trim()) {
      Alert.alert('Empty Text', 'Please enter some text to check.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `text=${encodeURIComponent(text)}&language=en-US`
      });

      const data = await response.json();

      const apiErrors = data.matches.map((m, i) => ({
        id: i,
        original: text.substr(m.offset, m.length),
        suggestion: m.replacements[0]?.value || "",
        reason: m.message,
        type: m.rule.issueType || m.rule.id,
        offset: m.offset,
        length: m.length
      }));

      setErrors(apiErrors);
      setCheckedText(text);

      const words = text.trim().split(/\s+/).length;
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
      const avgWordLength = (text.replace(/[^a-zA-Z]/g, '').length / words).toFixed(1);
      const score = Math.max(0, 100 - (apiErrors.length * 10));

      setStats({
        words,
        sentences,
        avgWordLength,
        score,
        errors: apiErrors.length
      });

      if (apiErrors.length > 0) {
        Alert.alert('Analysis Complete', `Found ${apiErrors.length} issue${apiErrors.length !== 1 ? 's' : ''}.`);
      } else {
        Alert.alert('Excellent Work!', 'No grammar issues found! 🎉');
      }

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong while checking grammar.');
    }

    setIsLoading(false);
  };

  const handleApplySuggestion = (errorId) => {
    const error = errors.find(e => e.id === errorId);
    if (!error) return;

    const newText = checkedText.substring(0, error.offset) + 
                   error.suggestion + 
                   checkedText.substring(error.offset + error.length);
    
    setText(newText);
    setCheckedText(newText);
    
    const newErrors = errors.filter(e => e.id !== errorId).map(e => {
      if (e.offset > error.offset) {
        return {
          ...e,
          offset: e.offset + (error.suggestion.length - error.length)
        };
      }
      return e;
    });
    
    setErrors(newErrors);
    
    if (stats) {
      setStats({
        ...stats,
        score: Math.min(100, stats.score + 10),
        errors: newErrors.length
      });
    }
  };

  const handleClearText = () => {
    setText('');
    setCheckedText('');
    setErrors([]);
    setStats(null);
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#10B981';
    if (score >= 70) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Section */}
          <View style={styles.welcomeSection}>
            <Text style={styles.greeting}>Grammar Checker ✏️</Text>
            <Text style={styles.subtitle}>
              Professional AI-powered writing assistant
            </Text>
            
            {stats && (
              <View style={styles.statsContainer}>
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>{stats.score}</Text>
                  <Text style={styles.statLabel}>Score</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>{stats.words}</Text>
                  <Text style={styles.statLabel}>Words</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statNumber}>{stats.errors}</Text>
                  <Text style={styles.statLabel}>Issues</Text>
                </View>
              </View>
            )}
          </View>

          {/* Input Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Text</Text>
            
            <View style={styles.inputCard}>
              <TextInput
                style={styles.textInput}
                value={text}
                onChangeText={setText}
                placeholder="Type or paste your text here to check for grammar, spelling, and punctuation errors..."
                placeholderTextColor="#9CA3AF"
                multiline
                textAlignVertical="top"
              />
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={[styles.primaryButton, (!text.trim() || isLoading) && styles.buttonDisabled]}
                onPress={handleCheckGrammar}
                disabled={!text.trim() || isLoading}
                activeOpacity={0.8}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.primaryButtonText}>✓ Check Grammar</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.secondaryButton}
                onPress={handleClearText}
                activeOpacity={0.7}
              >
                <Text style={styles.secondaryButtonText}>🗑️ Clear</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Results Section */}
          {checkedText && (
            <>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Analysis Results</Text>
                
                <View style={styles.resultsCard}>
                  <Text style={styles.resultsText}>{checkedText}</Text>
                </View>
              </View>

              {/* Errors Section */}
              {errors.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>
                    Issues Found ({errors.length})
                  </Text>
                  
                  {errors.map((error) => (
                    <View key={error.id} style={styles.errorCard}>
                      <View style={styles.errorHeader}>
                        <Text style={styles.errorType}>{error.type}</Text>
                        <Text style={styles.errorIcon}>⚠️</Text>
                      </View>

                      <View style={styles.errorContent}>
                        <View style={styles.errorRow}>
                          <Text style={styles.errorLabel}>Original:</Text>
                          <View style={styles.errorBadge}>
                            <Text style={styles.errorOriginalText}>{error.original}</Text>
                          </View>
                        </View>

                        <View style={styles.errorRow}>
                          <Text style={styles.errorLabel}>Suggestion:</Text>
                          <View style={styles.successBadge}>
                            <Text style={styles.errorSuggestionText}>{error.suggestion}</Text>
                          </View>
                        </View>

                        <View style={styles.reasonContainer}>
                          <Text style={styles.reasonIcon}>💡</Text>
                          <Text style={styles.reasonText}>{error.reason}</Text>
                        </View>
                      </View>

                      <TouchableOpacity 
                        style={styles.fixButton}
                        onPress={() => handleApplySuggestion(error.id)}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.fixButtonText}>Apply Fix</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </>
          )}

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

// Styles remain unchanged
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { flexGrow: 1, paddingBottom: 24 },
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
  greeting: { fontSize: 32, fontWeight: '700', color: '#FFFFFF', marginBottom: 6, letterSpacing: 0.3 },
  subtitle: { fontSize: 16, color: '#FFFFFF', opacity: 0.95, marginBottom: 24, fontWeight: '400' },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 12,
  },
  stat: { alignItems: 'center', flex: 1 },
  statDivider: { width: 1, height: 36, backgroundColor: 'rgba(255, 255, 255, 0.3)' },
  statNumber: { fontSize: 24, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#FFFFFF', opacity: 0.9, fontWeight: '500' },
  section: { paddingHorizontal: 20, paddingTop: 24 },
  sectionTitle: { fontSize: 22, fontWeight: '700', color: '#1F2937', marginBottom: 16, letterSpacing: 0.2 },
  inputCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16 },
  textInput: { fontSize: 16, color: '#1F2937', minHeight: 180, textAlignVertical: 'top', lineHeight: 24 },
  buttonRow: { flexDirection: 'row', marginTop: 16, gap: 12 },
  primaryButton: { flex: 1, backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  buttonDisabled: { opacity: 0.5 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
  secondaryButton: { backgroundColor: '#FFFFFF', paddingVertical: 16, paddingHorizontal: 24, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#E5E7EB' },
  secondaryButtonText: { color: '#374151', fontSize: 14, fontWeight: '600' },
  resultsCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, borderLeftWidth: 4, borderLeftColor: '#3B82F6' },
  resultsText: { fontSize: 16, color: '#1F2937', lineHeight: 26 },
  errorCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 14, borderLeftWidth: 4, borderLeftColor: '#EF4444' },
  errorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  errorType: { fontSize: 12, fontWeight: '700', color: '#3B82F6', backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, letterSpacing: 0.3 },
  errorIcon: { fontSize: 20 },
  errorContent: { marginBottom: 16 },
  errorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap' },
  errorLabel: { fontSize: 14, fontWeight: '600', color: '#6B7280', marginRight: 8, minWidth: 80 },
  errorBadge: { backgroundColor: '#FEE2E2', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  errorOriginalText: { fontSize: 14, fontWeight: '600', color: '#DC2626' },
  successBadge: { backgroundColor: '#D1FAE5', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  errorSuggestionText: { fontSize: 14, fontWeight: '600', color: '#059669' },
  reasonContainer: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#FFFBEB', padding: 12, borderRadius: 10, marginTop: 4 },
  reasonIcon: { fontSize: 16, marginRight: 8 },
  reasonText: { flex: 1, fontSize: 13, color: '#92400E', lineHeight: 20 },
  fixButton: { backgroundColor: '#10B981', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  fixButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', letterSpacing: 0.3 },
  bottomSpacer: { height: 16 },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from 'react-native';

// IMPORT THE POWERFUL GRAMMAR RULES FROM SEPARATE FILE
import grammarRules from './data/grammarRules';

export default function GrammarChecker() {
  const [text, setText] = useState('');
  const [checkedText, setCheckedText] = useState('');
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState(null);

  // PROFESSIONAL GRAMMAR CHECKER (USING EXTERNAL RULES)
  const checkGrammar = (inputText) => {
    const foundErrors = [];
    let id = 0;

    grammarRules.forEach(rule => {
      let match;
      const regex = new RegExp(rule.pattern, 'g');

      while ((match = regex.exec(inputText)) !== null) {
        if (match[0].length === 0) {
          regex.lastIndex++;
          continue;
        }

        const result = rule.check(match, inputText, match.index);

        if (result.error) {
          foundErrors.push({
            id: id++,
            original: match[0],
            suggestion: result.suggestion || match[0],
            reason: result.reason,
            type: rule.type,
            offset: match.index,
            length: match[0].length
          });
        }

        if (regex.lastIndex === match.index) regex.lastIndex++;
      }
    });

    return foundErrors
      .sort((a, b) => a.offset - b.offset)
      .filter((err, i, arr) => 
        i === 0 || err.offset + err.length > arr[i-1].offset
      );
  };

  const handleCheckGrammar = () => {
    if (!text.trim()) {
      Alert.alert('Empty Text', 'Please enter some text to check.');
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      const detectedErrors = checkGrammar(text);
      setErrors(detectedErrors);
      setCheckedText(text);
      
      const words = text.trim().split(/\s+/).length;
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
      const avgWordLength = text.replace(/[^a-zA-Z]/g, '').length / words || 0;
      const score = Math.max(0, 100 - (detectedErrors.length * 8));

      setStats({
        words,
        sentences,
        avgWordLength: avgWordLength.toFixed(1),
        score,
        errors: detectedErrors.length
      });
      
      setIsLoading(false);
      
      if (detectedErrors.length > 0) {
        Alert.alert('Analysis Complete', `Found ${detectedErrors.length} issue${detectedErrors.length > 1 ? 's' : ''}!`);
      } else {
        Alert.alert('Perfect! 🎉', 'No grammar or spelling issues found!');
      }
    }, 1200);
  };

  const handleApplySuggestion = (errorId) => {
    const error = errors.find(e => e.id === errorId);
    if (!error) return;

    const newText = checkedText.substring(0, error.offset) + 
                   error.suggestion + 
                   checkedText.substring(error.offset + error.length);
    
    setText(newText);
    setCheckedText(newText);
    
    const newErrors = errors
      .filter(e => e.id !== errorId)
      .map(e => {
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
        score: Math.min(100, stats.score + 8),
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
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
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
              placeholder="Type or paste your text here..."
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
            >
              <Text style={styles.secondaryButtonText}>🗑️ Clear</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Results */}
        {checkedText && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Corrected Text</Text>
              <View style={styles.resultsCard}>
                <Text style={styles.resultsText}>{checkedText}</Text>
              </View>
            </View>

            {stats && (
              <View style={styles.statsCard}>
                <View style={styles.statsCardHeader}>
                  <Text style={styles.statsCardIcon}>📊</Text>
                  <Text style={styles.statsCardTitle}>Writing Statistics</Text>
                </View>
                
                <View style={styles.scoreCircle}>
                  <Text style={[styles.scoreNumber, { color: getScoreColor(stats.score) }]}>
                    {stats.score}
                  </Text>
                  <Text style={styles.scoreLabel}>Quality Score</Text>
                </View>

                <View style={styles.statsGrid}>
                  <View style={styles.statsItem}>
                    <Text style={styles.statsItemValue}>{stats.words}</Text>
                    <Text style={styles.statsItemLabel}>Words</Text>
                  </View>
                  <View style={styles.statsItem}>
                    <Text style={styles.statsItemValue}>{stats.sentences}</Text>
                    <Text style={styles.statsItemLabel}>Sentences</Text>
                  </View>
                  <View style={styles.statsItem}>
                    <Text style={styles.statsItemValue}>{stats.avgWordLength}</Text>
                    <Text style={styles.statsItemLabel}>Avg Length</Text>
                  </View>
                  <View style={styles.statsItem}>
                    <Text style={styles.statsItemValue}>{stats.errors}</Text>
                    <Text style={styles.statsItemLabel}>Issues Fixed</Text>
                  </View>
                </View>
              </View>
            )}

            {errors.length > 0 ? (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Issues Found ({errors.length})</Text>
                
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
                        <Text style={styles.errorLabel}>Fix:</Text>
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
                    >
                      <Text style={styles.fixButtonText}>Apply Fix</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.noErrorsCard}>
                <Text style={styles.noErrorsIcon}>🎉</Text>
                <Text style={styles.noErrorsTitle}>Perfect!</Text>
                <Text style={styles.noErrorsText}>
                  Your writing is flawless! Excellent work!
                </Text>
              </View>
            )}
          </>
        )}

        <View style={styles.tipContainer}>
          <View style={styles.tipHeader}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipTitle}>Pro Writing Tips</Text>
          </View>
          <Text style={styles.tipText}>
            • Use active voice{'\n'}
            • Keep sentences under 20 words{'\n'}
            • Vary sentence length{'\n'}
            • Read aloud to catch errors
          </Text>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

// Your beautiful styles remain 100% unchanged
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { flexGrow: 1, paddingBottom: 24 },
  welcomeSection: { backgroundColor: '#10B981', paddingHorizontal: 24, paddingTop: 32, paddingBottom: 28, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 16, elevation: 10 },
  greeting: { fontSize: 32, fontWeight: '700', color: '#FFFFFF', marginBottom: 6 },
  subtitle: { fontSize: 16, color: '#FFFFFF', opacity: 0.95, marginBottom: 24 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, paddingVertical: 18 },
  stat: { alignItems: 'center', flex: 1 },
  statDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.3)' },
  statNumber: { fontSize: 24, fontWeight: '700', color: '#FFFFFF' },
  statLabel: { fontSize: 12, color: '#FFFFFF', opacity: 0.9 },
  section: { paddingHorizontal: 20, paddingTop: 24 },
  sectionTitle: { fontSize: 22, fontWeight: '700', color: '#1F2937', marginBottom: 16 },
  inputCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  textInput: { fontSize: 16, color: '#1F2937', minHeight: 180, lineHeight: 24 },
  buttonRow: { flexDirection: 'row', marginTop: 16, gap: 12 },
  primaryButton: { flex: 1, backgroundColor: '#10B981', paddingVertical: 16, borderRadius: 14, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 4 },
  buttonDisabled: { opacity: 0.5 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondaryButton: { backgroundColor: '#FFFFFF', paddingVertical: 16, paddingHorizontal: 24, borderRadius: 14, borderWidth: 2, borderColor: '#E5E7EB', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  secondaryButtonText: { color: '#374151', fontSize: 14, fontWeight: '600' },
  resultsCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, borderLeftWidth: 4, borderLeftColor: '#3B82F6' },
  resultsText: { fontSize: 16, color: '#1F2937', lineHeight: 26 },
  statsCard: { backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 24, padding: 20, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, borderLeftWidth: 4, borderLeftColor: '#8B5CF6' },
  statsCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  statsCardIcon: { fontSize: 24, marginRight: 10 },
  statsCardTitle: { fontSize: 18, fontWeight: '700', color: '#1F2937' },
  scoreCircle: { alignItems: 'center', marginBottom: 24, paddingVertical: 20, backgroundColor: '#F9FAFB', borderRadius: 16 },
  scoreNumber: { fontSize: 48, fontWeight: '700', marginBottom: 4 },
  scoreLabel: { fontSize: 14, color: '#6B7280', fontWeight: '600' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  statsItem: { width: '48%', backgroundColor: '#F9FAFB', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
  statsItemValue: { fontSize: 24, fontWeight: '700', color: '#1F2937' },
  statsItemLabel: { fontSize: 12, color: '#6B7280' },
  errorCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, borderLeftWidth: 4, borderLeftColor: '#EF4444' },
  errorHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  errorType: { fontSize: 12, fontWeight: '700', color: '#3B82F6', backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  errorIcon: { fontSize: 20 },
  errorContent: { marginBottom: 16 },
  errorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  errorLabel: { fontSize: 14, fontWeight: '600', color: '#6B7280', marginRight: 8, minWidth: 80 },
  errorBadge: { backgroundColor: '#FEE2E2', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  errorOriginalText: { fontSize: 14, fontWeight: '600', color: '#DC2626' },
  successBadge: { backgroundColor: '#D1FAE5', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  errorSuggestionText: { fontSize: 14, fontWeight: '600', color: '#059669' },
  reasonContainer: { flexDirection: 'row', backgroundColor: '#FFFBEB', padding: 12, borderRadius: 10, marginTop: 4 },
  reasonIcon: { fontSize: 16, marginRight: 8 },
  reasonText: { flex: 1, fontSize: 13, color: '#92400E', lineHeight: 20 },
  fixButton: { backgroundColor: '#10B981', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  fixButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  noErrorsCard: { backgroundColor: '#D1FAE5', marginHorizontal: 20, marginTop: 24, padding: 32, borderRadius: 16, alignItems: 'center', borderWidth: 2, borderColor: '#10B981' },
  noErrorsIcon: { fontSize: 48, marginBottom: 12 },
  noErrorsTitle: { fontSize: 20, fontWeight: '700', color: '#065F46' },
  noErrorsText: { fontSize: 14, color: '#047857', textAlign: 'center' },
  tipContainer: { backgroundColor: '#FFFFFF', marginHorizontal: 20, marginTop: 24, padding: 20, borderRadius: 16, borderLeftWidth: 4, borderLeftColor: '#F59E0B' },
  tipHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  tipIcon: { fontSize: 20, marginRight: 8 },
  tipTitle: { fontSize: 17, fontWeight: '700', color: '#1F2937' },
  tipText: { fontSize: 14, color: '#4B5563', lineHeight: 22 },
  bottomSpacer: { height: 50 },
});
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Header from '../components/common/Header';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export default function GamesScreen({ navigation }) {
  const games = [
    
    { title: 'Multiple Choice Quiz', description: 'Choose the right grammar answer.', color: '#6B5B95' },
    { title: 'Spot the Error', description: 'Find errors in given sentences.', color: '#88B04B' },
    { title: 'Word Ordering', description: 'Arrange words to form correct sentences.', color: '#FFA500' },
    { title: 'Fill in the Blanks', description: 'Complete the sentence correctly.', color: '#009688' },
    { title: 'Timed Challenge', description: 'Answer questions under time pressure.', color: '#FF4081' },
    { title: 'Synonym/Antonym', description: 'Improve vocabulary with choices.', color: '#3F51B5' },
    
  ];

  const GameCard = ({ game }) => (
    <TouchableOpacity style={[styles.card, { backgroundColor: game.color }]}>
      <Text style={styles.cardTitle}>{game.title}</Text>
      <Text style={styles.cardDescription}>{game.description}</Text>
      <View style={styles.cardArrow}>
        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header title="Games" subtitle="Play and learn grammar" />
      <ScrollView style={styles.scrollView}>
        <View style={styles.grid}>
          {games.map((game, index) => (
            <GameCard key={index} game={game} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  scrollView: { flex: 1, padding: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: CARD_WIDTH,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  cardDescription: { fontSize: 12, color: '#fff', opacity: 0.9 },
  cardArrow: { alignSelf: 'flex-end', marginTop: 8 },
  arrow: { fontSize: 16, color: '#fff', fontWeight: 'bold' },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatScore } from '../utils/helpers';

interface ScoreBoardProps {
  score: number;
  bestScore: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, bestScore }) => {
  return (
    <View style={styles.container}>
      <View style={styles.scoreBox}>
        <Text style={styles.label}>Skor</Text>
        <Text style={styles.value}>{formatScore(score)}</Text>
      </View>
      <View style={styles.scoreBox}>
        <Text style={styles.label}>En İyi</Text>
        <Text style={styles.value}>{formatScore(bestScore)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#f5f5f5',
  },
  scoreBox: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
    marginBottom: 3,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default ScoreBoard;


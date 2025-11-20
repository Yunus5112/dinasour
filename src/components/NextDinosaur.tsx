import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getDinosaurData } from '../utils/helpers';

interface NextDinosaurProps {
  level: number;
}

const NextDinosaur: React.FC<NextDinosaurProps> = ({ level }) => {
  const dinoData = getDinosaurData(level);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Sonraki</Text>
      <View
        style={[
          styles.preview,
          {
            backgroundColor: dinoData.color,
          },
        ]}
      >
        <Text style={styles.emoji}>{dinoData.emoji}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  preview: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  emoji: {
    fontSize: 35,
  },
});

export default NextDinosaur;


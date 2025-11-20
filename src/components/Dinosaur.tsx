import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Dinosaur as DinosaurType } from '../types';
import { getDinosaurData } from '../utils/helpers';

interface DinosaurProps {
  dinosaur: DinosaurType;
}

const DinosaurComponent: React.FC<DinosaurProps> = ({ dinosaur }) => {
  const { body, level } = dinosaur;
  const dinoData = getDinosaurData(level);
  
  const x = body.position.x;
  const y = body.position.y;
  const radius = dinoData.radius;

  return (
    <View
      style={[
        styles.dinosaur,
        {
          left: x - radius,
          top: y - radius,
          width: radius * 2,
          height: radius * 2,
          borderRadius: radius,
          backgroundColor: dinoData.color,
        },
      ]}
    >
      <Text style={[styles.emoji, { fontSize: radius * 1.2 }]}>
        {dinoData.emoji}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  dinosaur: {
    position: 'absolute',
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
    textAlign: 'center',
  },
});

export default DinosaurComponent;


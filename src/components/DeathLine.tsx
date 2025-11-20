import React from 'react';
import { View, StyleSheet } from 'react-native';
import { DEATH_LINE, GAME_WIDTH } from '../utils/constants';

const DeathLine: React.FC = () => {
  return (
    <View style={[styles.line, { top: DEATH_LINE }]} />
  );
};

const styles = StyleSheet.create({
  line: {
    position: 'absolute',
    width: GAME_WIDTH,
    height: 2,
    backgroundColor: '#ff0000',
    opacity: 0.6,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#ff0000',
  },
});

export default DeathLine;


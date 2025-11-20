import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
import NextDinosaur from '../components/NextDinosaur';
import { GameState } from '../utils/constants';
import { getRandomDinosaurLevel } from '../utils/helpers';

const BEST_SCORE_KEY = '@best_score';

const GameScreen: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.PLAYING);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [nextDinoLevel, setNextDinoLevel] = useState(getRandomDinosaurLevel());

  // Load best score
  useEffect(() => {
    loadBestScore();
  }, []);

  // Save best score
  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      saveBestScore(score);
    }
  }, [score]);

  const loadBestScore = async () => {
    try {
      const saved = await AsyncStorage.getItem(BEST_SCORE_KEY);
      if (saved) {
        setBestScore(parseInt(saved, 10));
      }
    } catch (error) {
      console.error('Error loading best score:', error);
    }
  };

  const saveBestScore = async (newScore: number) => {
    try {
      await AsyncStorage.setItem(BEST_SCORE_KEY, newScore.toString());
    } catch (error) {
      console.error('Error saving best score:', error);
    }
  };

  const handleScoreChange = (additionalScore: number) => {
    setScore((prev) => prev + additionalScore);
  };

  const handleGameOver = () => {
    setGameState(GameState.GAME_OVER);
  };

  const handleRestart = () => {
    setScore(0);
    setNextDinoLevel(getRandomDinosaurLevel());
    setGameState(GameState.PLAYING);
  };

  const handlePause = () => {
    if (gameState === GameState.PLAYING) {
      setGameState(GameState.PAUSED);
    } else if (gameState === GameState.PAUSED) {
      setGameState(GameState.PLAYING);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ScoreBoard score={score} bestScore={bestScore} />
        
        <View style={styles.topControls}>
          <NextDinosaur level={nextDinoLevel} />
          
          <TouchableOpacity style={styles.pauseButton} onPress={handlePause}>
            <Text style={styles.pauseButtonText}>
              {gameState === GameState.PAUSED ? '▶️' : '⏸️'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {gameState === GameState.PLAYING && (
        <GameBoard
          onScoreChange={handleScoreChange}
          onGameOver={handleGameOver}
          nextDinoLevel={nextDinoLevel}
          onNextDinoChange={setNextDinoLevel}
        />
      )}

      {/* Game Over Modal */}
      <Modal
        visible={gameState === GameState.GAME_OVER}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Oyun Bitti!</Text>
            <Text style={styles.modalScore}>Skor: {score}</Text>
            {score === bestScore && score > 0 && (
              <Text style={styles.modalBest}>🎉 Yeni Rekor!</Text>
            )}
            <TouchableOpacity style={styles.restartButton} onPress={handleRestart}>
              <Text style={styles.restartButtonText}>Yeniden Başla</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Pause Modal */}
      <Modal
        visible={gameState === GameState.PAUSED}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Duraklatıldı</Text>
            <TouchableOpacity style={styles.restartButton} onPress={handlePause}>
              <Text style={styles.restartButtonText}>Devam Et</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={handleRestart}>
              <Text style={styles.secondaryButtonText}>Yeniden Başla</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#fff',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  pauseButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pauseButtonText: {
    fontSize: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    minWidth: 280,
  },
  modalTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  modalScore: {
    fontSize: 24,
    color: '#666',
    marginBottom: 10,
  },
  modalBest: {
    fontSize: 20,
    color: '#4CAF50',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  restartButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 10,
  },
  restartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 10,
  },
  secondaryButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GameScreen;


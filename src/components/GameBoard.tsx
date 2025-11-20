import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { PhysicsEngine } from '../engine/PhysicsEngine';
import { CollisionDetector } from '../engine/CollisionDetector';
import { MergeLogic } from '../engine/MergeLogic';
import { Dinosaur as DinosaurType } from '../types';
import DinosaurComponent from './Dinosaur';
import DeathLine from './DeathLine';
import { 
  GAME_WIDTH, 
  GAME_HEIGHT, 
  SPAWN_Y, 
  DROP_COOLDOWN,
  DEATH_LINE,
  MERGE_DELAY 
} from '../utils/constants';
import { getRandomDinosaurLevel } from '../utils/helpers';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface GameBoardProps {
  onScoreChange: (score: number) => void;
  onGameOver: () => void;
  nextDinoLevel: number;
  onNextDinoChange: (level: number) => void;
}

const GameBoard: React.FC<GameBoardProps> = ({
  onScoreChange,
  onGameOver,
  nextDinoLevel,
  onNextDinoChange,
}) => {
  const [dinosaurs, setDinosaurs] = useState<Map<string, DinosaurType>>(new Map());
  const [canDrop, setCanDrop] = useState(true);
  const [dropX, setDropX] = useState<number | null>(null);

  const physicsEngineRef = useRef<PhysicsEngine | null>(null);
  const collisionDetectorRef = useRef<CollisionDetector | null>(null);
  const mergeLogicRef = useRef<MergeLogic | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(Date.now());

  // Initialize physics engine
  useEffect(() => {
    physicsEngineRef.current = new PhysicsEngine();
    collisionDetectorRef.current = new CollisionDetector();
    mergeLogicRef.current = new MergeLogic(physicsEngineRef.current);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Game loop
  useEffect(() => {
    const gameLoop = () => {
      const currentTime = Date.now();
      const delta = currentTime - lastTimeRef.current;
      lastTimeRef.current = currentTime;

      if (physicsEngineRef.current && collisionDetectorRef.current) {
        // Update physics
        physicsEngineRef.current.update(delta);

        // Update dinosaur positions
        setDinosaurs((prev) => {
          const updated = new Map(prev);
          updated.forEach((dino) => {
            // Check death line
            if (dino.body.position.y < DEATH_LINE && dino.body.velocity.y === 0) {
              // Dinozor ölüm çizgisinin üstünde ve hareket etmiyor - Game Over
              setTimeout(() => {
                onGameOver();
              }, 500);
            }
          });
          return updated;
        });

        // Check for merges
        const pairs = physicsEngineRef.current.getCollisions();
        const mergeCandidates = collisionDetectorRef.current.detectMerges(
          dinosaurs,
          pairs
        );

        // Process merges
        if (mergeCandidates.length > 0 && mergeLogicRef.current) {
          setTimeout(() => {
            processMerges(mergeCandidates);
          }, MERGE_DELAY);
        }
      }

      animationFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animationFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [dinosaurs]);

  const processMerges = useCallback(
    (mergeCandidates: any[]) => {
      if (!mergeLogicRef.current) return;

      setDinosaurs((prev) => {
        const updated = new Map(prev);
        let totalScore = 0;

        for (const { dino1, dino2 } of mergeCandidates) {
          // Check if still exists
          if (!updated.has(dino1.id) || !updated.has(dino2.id)) continue;

          const result = mergeLogicRef.current!.merge(dino1, dino2);

          if (result) {
            // Remove old dinosaurs
            updated.delete(dino1.id);
            updated.delete(dino2.id);

            // Add new dinosaur
            updated.set(result.newDinosaur.id, result.newDinosaur);

            totalScore += result.scoreGained;
          }
        }

        if (totalScore > 0) {
          onScoreChange(totalScore);
        }

        return updated;
      });
    },
    [onScoreChange]
  );

  const handlePress = useCallback(
    (event: any) => {
      if (!canDrop || !physicsEngineRef.current) return;

      const { locationX } = event.nativeEvent;
      const x = locationX;

      // Create dinosaur
      const dinoData = require('../utils/constants').DINOSAUR_LEVELS[nextDinoLevel - 1];
      const body = physicsEngineRef.current.createDinosaurBody(
        x,
        SPAWN_Y,
        dinoData.radius,
        nextDinoLevel
      );

      physicsEngineRef.current.addBody(body);

      const newDino: DinosaurType = {
        id: `dino_${Date.now()}_${Math.random()}`,
        level: nextDinoLevel,
        body,
        merged: false,
      };

      setDinosaurs((prev) => {
        const updated = new Map(prev);
        updated.set(newDino.id, newDino);
        return updated;
      });

      // Next dinosaur
      onNextDinoChange(getRandomDinosaurLevel());

      // Cooldown
      setCanDrop(false);
      setTimeout(() => {
        setCanDrop(true);
      }, DROP_COOLDOWN);
    },
    [canDrop, nextDinoLevel, onNextDinoChange]
  );

  const handleTouchMove = useCallback((event: any) => {
    const { locationX } = event.nativeEvent;
    setDropX(locationX);
  }, []);

  const handleTouchEnd = useCallback(() => {
    setDropX(null);
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.gameArea}
        activeOpacity={1}
        onPress={handlePress}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <DeathLine />
        
        {/* Drop indicator */}
        {dropX !== null && canDrop && (
          <View
            style={[
              styles.dropIndicator,
              {
                left: dropX - 2,
              },
            ]}
          />
        )}

        {/* Render dinosaurs */}
        {Array.from(dinosaurs.values()).map((dino) => (
          <DinosaurComponent key={dino.id} dinosaur={dino} />
        ))}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: '#e8f5e9',
  },
  gameArea: {
    flex: 1,
    position: 'relative',
  },
  dropIndicator: {
    position: 'absolute',
    top: 0,
    width: 4,
    height: DEATH_LINE,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
});

export default GameBoard;


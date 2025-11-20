import Matter from 'matter-js';
import { Dinosaur } from '../types';
import { DINOSAUR_LEVELS, MAX_LEVEL } from '../utils/constants';
import { PhysicsEngine } from './PhysicsEngine';

export interface MergeResult {
  newDinosaur: Dinosaur;
  scoreGained: number;
}

export class MergeLogic {
  private physicsEngine: PhysicsEngine;

  constructor(physicsEngine: PhysicsEngine) {
    this.physicsEngine = physicsEngine;
  }

  merge(dino1: Dinosaur, dino2: Dinosaur): MergeResult | null {
    // Aynı seviye mi kontrol et
    if (dino1.level !== dino2.level) {
      return null;
    }

    // Max seviyeye ulaşmış mı?
    if (dino1.level >= MAX_LEVEL) {
      return null;
    }

    // Yeni seviye
    const newLevel = dino1.level + 1;
    const levelData = DINOSAUR_LEVELS[newLevel - 1];

    // İki dinozorun ortası
    const centerX = (dino1.body.position.x + dino2.body.position.x) / 2;
    const centerY = (dino1.body.position.y + dino2.body.position.y) / 2;

    // Eski dinozorları temizle
    dino1.merged = true;
    dino2.merged = true;
    this.physicsEngine.removeBody(dino1.body);
    this.physicsEngine.removeBody(dino2.body);

    // Yeni dinozor oluştur
    const newBody = this.physicsEngine.createDinosaurBody(
      centerX,
      centerY,
      levelData.radius,
      newLevel
    );

    // Momentum transferi (isteğe bağlı)
    const avgVelocity = {
      x: (dino1.body.velocity.x + dino2.body.velocity.x) / 2,
      y: (dino1.body.velocity.y + dino2.body.velocity.y) / 2,
    };
    
    Matter.Body.setVelocity(newBody, avgVelocity);

    this.physicsEngine.addBody(newBody);

    const newDinosaur: Dinosaur = {
      id: `dino_${Date.now()}_${Math.random()}`,
      level: newLevel,
      body: newBody,
      merged: false,
    };

    // Skor hesaplama
    const scoreGained = levelData.score;

    return {
      newDinosaur,
      scoreGained,
    };
  }
}


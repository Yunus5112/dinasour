import Matter from 'matter-js';
import { Dinosaur } from '../types';

export interface MergeCandidate {
  dino1: Dinosaur;
  dino2: Dinosaur;
}

export class CollisionDetector {
  private pendingMerges: Set<string> = new Set();

  detectMerges(dinosaurs: Map<string, Dinosaur>, pairs: Matter.Pair[]): MergeCandidate[] {
    const mergeCandidates: MergeCandidate[] = [];

    for (const pair of pairs) {
      if (!pair.isActive) continue;

      const bodyA = pair.bodyA;
      const bodyB = pair.bodyB;

      // Dinozor çarpışmalarını kontrol et
      if (bodyA.label.startsWith('dinosaur_') && bodyB.label.startsWith('dinosaur_')) {
        const levelA = parseInt(bodyA.label.split('_')[1]);
        const levelB = parseInt(bodyB.label.split('_')[1]);

        // Aynı seviye mi?
        if (levelA === levelB) {
          const dino1 = this.findDinosaurByBody(dinosaurs, bodyA);
          const dino2 = this.findDinosaurByBody(dinosaurs, bodyB);

          if (dino1 && dino2 && !dino1.merged && !dino2.merged) {
            const mergeKey = this.getMergeKey(dino1.id, dino2.id);
            
            // Aynı çift için tekrar merge yapma
            if (!this.pendingMerges.has(mergeKey)) {
              mergeCandidates.push({ dino1, dino2 });
              this.pendingMerges.add(mergeKey);
            }
          }
        }
      }
    }

    return mergeCandidates;
  }

  private findDinosaurByBody(dinosaurs: Map<string, Dinosaur>, body: Matter.Body): Dinosaur | undefined {
    for (const [_, dino] of dinosaurs) {
      if (dino.body.id === body.id) {
        return dino;
      }
    }
    return undefined;
  }

  private getMergeKey(id1: string, id2: string): string {
    return [id1, id2].sort().join('_');
  }

  clearPendingMerge(id1: string, id2: string) {
    const mergeKey = this.getMergeKey(id1, id2);
    this.pendingMerges.delete(mergeKey);
  }

  reset() {
    this.pendingMerges.clear();
  }
}


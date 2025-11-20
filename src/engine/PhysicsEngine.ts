import Matter from 'matter-js';
import { GAME_WIDTH, GAME_HEIGHT, GRAVITY, BOUNCE, FRICTION, FRICTION_AIR } from '../utils/constants';

export class PhysicsEngine {
  engine: Matter.Engine;
  world: Matter.World;

  constructor() {
    this.engine = Matter.Engine.create({
      enableSleeping: false,
      gravity: { x: 0, y: GRAVITY },
    });
    this.world = this.engine.world;
    this.setupBoundaries();
  }

  private setupBoundaries() {
    // Sol duvar
    const leftWall = Matter.Bodies.rectangle(0, GAME_HEIGHT / 2, 10, GAME_HEIGHT, {
      isStatic: true,
      label: 'wall',
    });

    // Sağ duvar
    const rightWall = Matter.Bodies.rectangle(GAME_WIDTH, GAME_HEIGHT / 2, 10, GAME_HEIGHT, {
      isStatic: true,
      label: 'wall',
    });

    // Alt zemin
    const ground = Matter.Bodies.rectangle(GAME_WIDTH / 2, GAME_HEIGHT + 30, GAME_WIDTH, 60, {
      isStatic: true,
      label: 'ground',
    });

    Matter.World.add(this.world, [leftWall, rightWall, ground]);
  }

  createDinosaurBody(x: number, y: number, radius: number, level: number): Matter.Body {
    const body = Matter.Bodies.circle(x, y, radius, {
      restitution: BOUNCE,
      friction: FRICTION,
      frictionAir: FRICTION_AIR,
      density: 0.001,
      label: `dinosaur_${level}`,
      isStatic: false,
    });

    return body;
  }

  addBody(body: Matter.Body) {
    Matter.World.add(this.world, body);
  }

  removeBody(body: Matter.Body) {
    Matter.World.remove(this.world, body);
  }

  update(delta: number) {
    // Delta'yı saniyeye çevir (60 FPS hedefi)
    const timeStep = Math.min(delta, 16.67);
    Matter.Engine.update(this.engine, timeStep);
  }

  getCollisions(): Matter.Pair[] {
    return this.engine.pairs.list;
  }

  clear() {
    Matter.World.clear(this.world, false);
    Matter.Engine.clear(this.engine);
    this.setupBoundaries();
  }
}


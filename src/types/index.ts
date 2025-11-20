import Matter from 'matter-js';

export interface Dinosaur {
  id: string;
  level: number;
  body: Matter.Body;
  merged: boolean; // Birleşme işlemi için flag
}

export interface GameEntity {
  id: string;
  body: Matter.Body;
  size: { width: number; height: number };
  renderer: React.ComponentType<any>;
}

export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  x: number;
  y: number;
}

export interface GameEngineEntities {
  [key: string]: GameEntity | any;
}


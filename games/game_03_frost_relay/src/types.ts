import * as THREE from 'three';

// ---------------------------------------------------------------------------
// World constants
// ---------------------------------------------------------------------------
export const WORLD = {
  size: 220,               // playable square extent (x/z in [-size/2, size/2])
  waterLevel: -0.6,
  dockZ: -92,              // pier / boat line at far -Z
  fogDensity: 0.0105,
  gravity: 22,
} as const;

export const PLAYER = {
  radius: 0.55,
  walkSpeed: 6.2,
  sprintSpeed: 10.4,
  crouchSpeed: 3.1,
  accel: 34,
  eyeHeight: 1.55,
  crouchEyeHeight: 0.95,
} as const;

export const EMP = {
  radius: 13,
  disableTime: 6.0,
  cooldown: 12,
  startCharges: 2,
  maxCharges: 4,
} as const;

export const HACK = {
  range: 4.3,
  holdTime: 3.0,
} as const;

export const DETECT = {
  max: 100,
  suspiciousAt: 60,
  decayPerSec: 14,
  decayPerSecHunt: 9,
  huntLoseSightTime: 4.0,   // seconds without LOS while hunting -> back to suspicious
  captureRange: 2.3,
} as const;

// ---------------------------------------------------------------------------
// Shared types
// ---------------------------------------------------------------------------
export type GamePhase = 0 | 1 | 2 | 3;

export type GameState =
  | 'title'
  | 'playing'
  | 'paused'
  | 'departing'
  | 'victory'
  | 'defeat';

export type AlertLevel = 'calm' | 'suspicious' | 'hunt';

export interface AABB {
  minX: number; maxX: number;
  minZ: number; maxZ: number;
  height: number;
}

export interface RunStats {
  timeSec: number;
  towersDown: number;
  empsUsed: number;
  timesSpotted: number;
  alertPeak: AlertLevel;
}

export interface TowerInfo {
  id: number;
  pos: THREE.Vector3;
  disabled: boolean;
  hackProgress: number; // 0..1
}

export interface PhaseDef {
  name: string;
  nameEn: string;
  droneSpeedMul: number;
  searchSpeedMul: number;
  snowRate: number;      // 0..1 particle intensity
  fogDensity: number;
}

export const PHASES: PhaseDef[] = [
  { name: '渗透', nameEn: 'INFILTRATION', droneSpeedMul: 1.0, searchSpeedMul: 1.0, snowRate: 0.45, fogDensity: 0.0095 },
  { name: '警觉', nameEn: 'FIRST BLOOD',   droneSpeedMul: 1.12, searchSpeedMul: 1.5, snowRate: 0.7,  fogDensity: 0.0108 },
  { name: '封锁', nameEn: 'LOCKDOWN',      droneSpeedMul: 1.3,  searchSpeedMul: 1.75, snowRate: 0.95, fogDensity: 0.0125 },
  { name: '撤离', nameEn: 'EXTRACTION',    droneSpeedMul: 1.35, searchSpeedMul: 1.9, snowRate: 1.0,  fogDensity: 0.0115 },
];
